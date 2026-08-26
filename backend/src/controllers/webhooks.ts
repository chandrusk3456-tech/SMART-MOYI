import { Request, Response } from "express";
import { prisma } from "../config/db";
import { socketService } from "../services/socket-service";
import { queueService } from "../services/queue-service";

export const handleWebhook = async (req: Request, res: Response) => {
  try {
    const { gateway } = req.params;
    const rawPayload = JSON.stringify(req.body);

    console.log(`[Webhook] Received request from gateway: ${gateway}`);

    let transactionId = "";
    let amount = 0;
    let guestName = "Anonymous Guest";
    let village = "Online Contribution";
    let notes = "Digital Contribution";
    let refNo = "";

    if (gateway === "stripe") {
      transactionId = req.body.id || "ch_" + Math.random().toString(36).substring(2, 10).toUpperCase();
      amount = (req.body.amount || 50000) / 100;
      guestName = req.body.metadata?.guestName || "Stripe Donor";
      village = req.body.metadata?.village || "Stripe Gateway";
      notes = req.body.description || "Stripe checkout successful";
    } else if (gateway === "razorpay") {
      transactionId = req.body.payload?.payment?.entity?.id || "pay_" + Math.random().toString(36).substring(2, 10).toUpperCase();
      amount = (req.body.payload?.payment?.entity?.amount || 250000) / 100;
      guestName = req.body.payload?.payment?.entity?.notes?.guestName || "Razorpay Donor";
      village = req.body.payload?.payment?.entity?.notes?.village || "Razorpay Gateway";
      refNo = req.body.payload?.payment?.entity?.acquirer_data?.rrn || "";
    } else {
      transactionId = req.body.transactionId || "TXN_" + Date.now();
      amount = parseFloat(req.body.amount || "1000");
      guestName = req.body.guestName || "UPI Guest";
      village = req.body.village || "UPI Gateway";
      refNo = req.body.referenceNo || "";
    }

    const existingTx = await prisma.paymentTransaction.findUnique({
      where: { transactionId },
    });

    if (existingTx) {
      console.log(`[Webhook] Duplicate transaction detected: ${transactionId}. Skipping.`);
      res.json({ success: true, duplicate: true, message: "Transaction already processed" });
      return;
    }

    await prisma.webhookEvent.create({
      data: {
        gateway,
        eventId: transactionId,
        payload: rawPayload,
        processed: true,
      },
    });

    const wedding = await prisma.wedding.findFirst();
    if (!wedding) {
      res.status(400).json({ error: "No wedding initialized" });
      return;
    }

    const count = await prisma.guestEntry.count();
    const receiptNo = `SM-${1001 + count}`;

    const { guest, entry } = await prisma.$transaction(async (tx) => {
      const guestObj = await tx.guest.create({
        data: {
          weddingId: wedding.id,
          fullName: guestName,
          village,
        },
      });

      const entryObj = await tx.guestEntry.create({
        data: {
          guestId: guestObj.id,
          amount,
          paymentMethod: gateway.toUpperCase() === "STRIPE" ? "Card" : "QR",
          entryMode: "QR_Payment",
          notes,
          receiptNumber: receiptNo,
        },
      });

      await tx.paymentTransaction.create({
        data: {
          entryId: entryObj.id,
          gateway,
          transactionId,
          referenceNo: refNo || "REF_" + Math.floor(Math.random() * 900000 + 100000),
          amount,
          status: "Success",
        },
      });

      const analytics = await tx.analytics.findFirst({
        where: { weddingId: wedding.id },
      });

      if (analytics) {
        const nextTotal = analytics.totalCollection + amount;
        const nextGuests = analytics.guestCount + 1;
        const nextAvg = nextTotal / nextGuests;
        const nextMax = Math.max(analytics.highestContr, amount);
        const nextMin = analytics.lowestContr === 0 ? amount : Math.min(analytics.lowestContr, amount);

        let nextCash = analytics.cashTotal;
        let nextOnline = analytics.onlineTotal;
        let nextQr = analytics.qrTotal;

        nextOnline += amount;
        nextQr += amount;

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

    const updatedAnalytics = await prisma.analytics.findFirst({
      where: { weddingId: wedding.id },
    });

    const notification = await prisma.notification.create({
      data: {
        weddingId: wedding.id,
        title: "New Digital Contribution Confirmed",
        content: `Guest: ${guestName}, Amount: ₹${amount}, Village: ${village}, Gateway: ${gateway}`,
        status: "Pending",
      },
    });

    const recipients = await prisma.notificationRecipient.findMany({
      where: { weddingId: wedding.id, enabled: true },
    });

    for (const r of recipients) {
      const text = `SMART MOYI: QR payment confirmed. Guest: ${guestName}, Amount: ₹${amount}, Txn: ${transactionId}`;
      if (r.smsActive) {
        await queueService.addNotificationJob({
          notificationId: notification.id,
          recipientId: r.id,
          channel: "SMS",
          recipientNo: r.mobileNo,
          text,
        });
      }
      if (r.whatsappActive) {
        await queueService.addNotificationJob({
          notificationId: notification.id,
          recipientId: r.id,
          channel: "WhatsApp",
          recipientNo: r.whatsappNo || r.mobileNo,
          text,
        });
      }
    }

    const eventPayload = {
      contribution: {
        id: entry.id,
        guestName: guest.fullName,
        village: guest.village,
        amount,
        paymentMethod: entry.paymentMethod,
        receiptNumber: receiptNo,
        createdAt: entry.createdAt,
      },
      summary: updatedAnalytics,
    };

    socketService.broadcast("contribution_new", eventPayload);

    res.json({ success: true, contributionId: entry.id });
  } catch (error: any) {
    console.error("Webhook processing error:", error);
    res.status(500).json({ error: error.message });
  }
};
