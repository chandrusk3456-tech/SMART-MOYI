import { Request, Response } from "express";
import { prisma } from "../config/db";
import { socketService } from "../services/socket-service";
import { aiService } from "../services/ai-service";
import { queueService } from "../services/queue-service";
import { generatePdfReceipt } from "../utils/pdf-generator";
import path from "path";
import fs from "fs";

export const getContributions = async (req: Request, res: Response) => {
  try {
    const search = (req.query.search as string) || "";
    const paymentMethod = (req.query.paymentMethod as string) || "all";
    const entryMode = (req.query.entryMode as string) || "all";

    const whereClause: any = {};

    if (search) {
      whereClause.OR = [
        { fullName: { contains: search, mode: "insensitive" } },
        { village: { contains: search, mode: "insensitive" } },
      ];
    }

    const guests = await prisma.guest.findMany({
      where: whereClause,
      include: {
        voiceRecords: true,
        photos: true,
        entries: {
          where: {
            AND: [
              paymentMethod !== "all" ? { paymentMethod } : {},
              entryMode !== "all" ? { entryMode } : {},
            ],
          },
          include: {
            transactions: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    // Flatten to contributions output
    const contributions = guests.flatMap((g) => 
      g.entries.map((e) => ({
        id: e.id,
        guestId: g.id,
        guestName: g.fullName,
        village: g.village,
        amount: e.amount,
        paymentMethod: e.paymentMethod,
        entryMode: e.entryMode,
        notes: e.notes || "",
        receiptNumber: e.receiptNumber,
        createdAt: e.createdAt,
        voiceUrl: g.voiceRecords[0]?.voiceUrl || "",
        tamilTranscription: g.voiceRecords[0]?.tamilVersion || "",
      }))
    ).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const summary = await prisma.analytics.findFirst();

    res.json({ contributions, summary });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createContribution = async (req: Request, res: Response) => {
  try {
    const { guestName, village, amount, paymentMethod, entryMode, notes, isVoiceSimulated } = req.body;

    if (!guestName || !amount) {
      res.status(400).json({ error: "Missing required fields" });
      return;
    }

    const wedding = await prisma.wedding.findFirst();
    if (!wedding) {
      res.status(400).json({ error: "No wedding initialized" });
      return;
    }

    const parsedAmount = parseFloat(amount);
    const count = await prisma.guestEntry.count();
    const receiptNo = `SM-${1001 + count}`;

    // Module 1 & 2: Language translation to Tamil storage
    let tamilName = guestName;
    let tamilVillage = village || "Unknown";
    let transcriptText = "";
    let detectedLanguage = "English";

    if (entryMode === "AI_Voice" || isVoiceSimulated) {
      // Simulate Whisper transcription & translation into Tamil storage
      const mockAudioBuffer = Buffer.from("audio-mock-payload");
      const transcriptionResult = await aiService.transcribeAudio(mockAudioBuffer);
      detectedLanguage = transcriptionResult.language;
      transcriptText = transcriptionResult.text;
      
      const translatedName = await aiService.translateToTamil(guestName, detectedLanguage);
      const translatedVillage = await aiService.translateToTamil(village || "Unknown", detectedLanguage);
      
      tamilName = translatedName;
      tamilVillage = translatedVillage;
    }

    // Save Guest and Contribution records inside transaction
    const { guest, entry } = await prisma.$transaction(async (tx) => {
      const guestObj = await tx.guest.create({
        data: {
          weddingId: wedding.id,
          fullName: tamilName,
          village: tamilVillage,
        },
      });

      const entryObj = await tx.guestEntry.create({
        data: {
          guestId: guestObj.id,
          amount: parsedAmount,
          paymentMethod,
          entryMode,
          notes: notes || "",
          receiptNumber: receiptNo,
        },
      });

      if (entryMode === "AI_Voice" || isVoiceSimulated) {
        await tx.guestVoice.create({
          data: {
            guestId: guestObj.id,
            voiceUrl: "https://cloudinary.com/moyi/voice/sample.mp3",
            transcription: transcriptText || guestName,
            detectedLang: detectedLanguage,
            tamilVersion: tamilName,
          },
        });
      }

      if (paymentMethod !== "Cash") {
        await tx.paymentTransaction.create({
          data: {
            entryId: entryObj.id,
            gateway: paymentMethod === "QR" ? "Razorpay" : "Stripe",
            transactionId: "TXN_" + Math.random().toString(36).substring(2, 10).toUpperCase(),
            referenceNo: "UPI_" + Math.floor(Math.random() * 900000000000 + 100000000000),
            amount: parsedAmount,
            status: "Success",
          },
        });
      }

      // Reconcile Analytics table
      const analytics = await tx.analytics.findFirst({
        where: { weddingId: wedding.id },
      });

      if (analytics) {
        const nextTotal = analytics.totalCollection + parsedAmount;
        const nextGuests = analytics.guestCount + 1;
        const nextAvg = nextTotal / nextGuests;
        const nextMax = Math.max(analytics.highestContr, parsedAmount);
        const nextMin = analytics.lowestContr === 0 ? parsedAmount : Math.min(analytics.lowestContr, parsedAmount);

        let nextCash = analytics.cashTotal;
        let nextOnline = analytics.onlineTotal;
        let nextQr = analytics.qrTotal;

        if (paymentMethod === "Cash") {
          nextCash += parsedAmount;
        } else {
          nextOnline += parsedAmount;
          if (paymentMethod === "QR" || paymentMethod === "UPI") {
            nextQr += parsedAmount;
          }
        }

        await tx.analytics.update({
          where: { id: analytics.id },
          data: {
            totalCollection: nextTotal,
            guestCount: nextGuests,
            averageContr: nextAvg,
            highestContr: nextMax,
            lowestContr: nextMin,
            cashTotal: nextCash,
            onlineTotal: nextOnline,
            qrTotal: nextQr,
          },
        });
      }

      return { guest: guestObj, entry: entryObj };
    });

    // Module 4: PDF Receipt compilation on disk
    const receiptFileName = `receipt_${receiptNo}.pdf`;
    const receiptPath = path.join(__dirname, "../..", receiptFileName);
    try {
      await generatePdfReceipt({
        receiptNumber: receiptNo,
        guestName: guest.fullName,
        village: guest.village,
        amount: parsedAmount,
        paymentMethod,
        date: new Date().toLocaleDateString(),
        bride: wedding.brideName,
        groom: wedding.groomName,
        venue: wedding.venue
      }, receiptPath);
      
      await prisma.receipt.create({
        data: {
          entryId: entry.id,
          receiptType: "PDF",
          fileUrl: `/receipts/${receiptFileName}`,
          language: "Tamil",
        },
      });
    } catch (pdfErr) {
      console.error("PDF Receipt generation failed:", pdfErr);
    }

    const updatedAnalytics = await prisma.analytics.findFirst({
      where: { weddingId: wedding.id },
    });

    // Modules 5 & 6: Dispatch notifications using asynchronous BullMQ
    const notification = await prisma.notification.create({
      data: {
        weddingId: wedding.id,
        title: "New Guest Contribution Received",
        content: `Guest: ${guest.fullName}, Amount: ₹${parsedAmount}, Village: ${guest.village}`,
        status: "Pending",
      },
    });

    const recipients = await prisma.notificationRecipient.findMany({
      where: { weddingId: wedding.id, enabled: true },
    });

    for (const r of recipients) {
      const smsText = `SMART MOYI: Contribution received. Guest: ${guest.fullName}, Amount: ₹${parsedAmount}, Txn ID: SUCCESS`;
      
      if (r.smsActive) {
        await queueService.addNotificationJob({
          notificationId: notification.id,
          recipientId: r.id,
          channel: "SMS",
          recipientNo: r.mobileNo,
          text: smsText,
        });
      }
      if (r.whatsappActive) {
        await queueService.addNotificationJob({
          notificationId: notification.id,
          recipientId: r.id,
          channel: "WhatsApp",
          recipientNo: r.whatsappNo || r.mobileNo,
          text: smsText,
        });
      }
    }

    // Module 7: Broadcast updates to Live venue board via Socket.io
    const eventPayload = {
      contribution: {
        id: entry.id,
        guestName: guest.fullName,
        village: guest.village,
        amount: parsedAmount,
        paymentMethod,
        receiptNumber: receiptNo,
        createdAt: entry.createdAt,
      },
      summary: updatedAnalytics,
    };

    socketService.broadcast("contribution_new", eventPayload);

    res.json({ success: true, contribution: eventPayload.contribution });
  } catch (error: any) {
    console.error("Create contribution error:", error);
    res.status(500).json({ error: error.message });
  }
};

export const initDatabase = async (req: Request, res: Response) => {
  try {
    const userCount = await prisma.user.count();
    if (userCount > 0) {
      const wedding = await prisma.wedding.findFirst();
      res.json({
        message: "Database already initialized",
        weddingId: wedding?.id,
      });
      return;
    }

    // Create role
    const role = await prisma.role.create({
      data: {
        name: "Admin",
        permissions: JSON.stringify(["READ", "WRITE"]),
      },
    });

    const owner = await prisma.user.create({
      data: {
        email: "admin@smartmoyi.com",
        name: "Anand Kumar",
        password: "adminpassword",
        roleId: role.id,
      },
    });

    const wedding = await prisma.wedding.create({
      data: {
        brideName: "Priya",
        groomName: "Chandru",
        date: new Date("2026-07-25T10:00:00Z"),
        venue: "Royal Mahal, Madurai",
        ownerId: owner.id,
      },
    });

    // Set settings
    await prisma.setting.create({
      data: {
        weddingId: wedding.id,
        whatsappEnabled: true,
        smsEnabled: true,
      },
    });

    // Create notification recipients under the correct model name
    const recipients = [
      {
        fullName: "Ramanathan",
        role: "Bride Father",
        relationship: "Bride Father",
        mobileNo: "+91 98456 12301",
        whatsappNo: "+91 98456 12301",
        email: "ramanathan@example.com",
        prefLanguage: "Tamil",
        whatsappActive: true,
        smsActive: true,
        emailActive: true,
        enabled: true,
        weddingId: wedding.id,
      }
    ];

    for (const r of recipients) {
      await prisma.notificationRecipient.create({
        data: r,
      });
    }

    const guests = [
      { fullName: "சண்முகம் பிள்ளை", village: "மதுரை", amount: 5000 },
      { fullName: "இராமநாதன்", village: "மதுரை", amount: 2000 },
      { fullName: "Dr. Meenakshi", village: "சென்னை", amount: 10000 },
    ];

    let total = 0;
    let cash = 0;
    let online = 0;
    let max = 0;
    let min = Infinity;

    for (const g of guests) {
      const createdGuest = await prisma.guest.create({
        data: {
          weddingId: wedding.id,
          fullName: g.fullName,
          village: g.village,
        },
      });

      const receiptNo = `SM-${1001 + total}`;
      await prisma.guestEntry.create({
        data: {
          guestId: createdGuest.id,
          amount: g.amount,
          paymentMethod: "Cash",
          entryMode: "Manual",
          receiptNumber: receiptNo,
        },
      });

      total += g.amount;
      cash += g.amount;
      max = Math.max(max, g.amount);
      min = Math.min(min, g.amount);
    }

    await prisma.analytics.create({
      data: {
        weddingId: wedding.id,
        totalCollection: total,
        guestCount: guests.length,
        averageContr: total / guests.length,
        highestContr: max,
        lowestContr: min,
        cashTotal: cash,
        onlineTotal: online,
        qrTotal: 0,
      },
    });

    res.json({
      message: "Database initialized successfully",
      weddingId: wedding.id,
    });
  } catch (error: any) {
    console.error("Init database error:", error);
    res.status(500).json({ error: "Failed to initialize database", details: error.message });
  }
};
