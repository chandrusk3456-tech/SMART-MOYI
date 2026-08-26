import { Request, Response } from "express";
import { prisma } from "../config/db";

export const getRecipients = async (req: Request, res: Response) => {
  try {
    const wedding = await prisma.wedding.findFirst();
    if (!wedding) {
      res.json({ recipients: [] });
      return;
    }
    const recipients = await prisma.notificationRecipient.findMany({
      where: { weddingId: wedding.id },
      orderBy: { createdAt: "desc" },
    });
    res.json({ recipients });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateRecipients = async (req: Request, res: Response) => {
  try {
    const { 
      id, 
      action, 
      fullName, 
      role, 
      relationship, 
      mobileNo, 
      whatsappNo, 
      email, 
      prefLanguage, 
      whatsappActive, 
      smsActive, 
      emailActive, 
      pushActive, 
      enabled 
    } = req.body;

    const wedding = await prisma.wedding.findFirst();
    if (!wedding) {
      res.status(400).json({ error: "No wedding initialized" });
      return;
    }

    if (action === "delete") {
      if (!id) {
        res.status(400).json({ error: "Missing ID" });
        return;
      }
      await prisma.notificationRecipient.delete({
        where: { id },
      });
      res.json({ success: true, message: "Recipient deleted" });
      return;
    }

    if (id) {
      const updated = await prisma.notificationRecipient.update({
        where: { id },
        data: {
          fullName,
          role,
          relationship,
          mobileNo,
          whatsappNo,
          email,
          prefLanguage,
          whatsappActive,
          smsActive,
          emailActive,
          pushActive,
          enabled,
        },
      });
      res.json({ success: true, recipient: updated });
    } else {
      if (!fullName || !mobileNo) {
        res.status(400).json({ error: "Missing required fields" });
        return;
      }
      const created = await prisma.notificationRecipient.create({
        data: {
          weddingId: wedding.id,
          fullName,
          role: role || relationship,
          relationship,
          mobileNo,
          whatsappNo: whatsappNo || mobileNo,
          email: email || "",
          prefLanguage: prefLanguage || "English",
          whatsappActive: whatsappActive ?? true,
          smsActive: smsActive ?? true,
          emailActive: emailActive ?? true,
          pushActive: pushActive ?? true,
          enabled: enabled ?? true,
        },
      });
      res.json({ success: true, recipient: created });
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getLogs = async (req: Request, res: Response) => {
  try {
    const smsLogs = await prisma.sMSLog.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        notification: true,
      },
      take: 25,
    });
    
    const whatsappLogs = await prisma.whatsAppLog.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        notification: true,
      },
      take: 25,
    });

    // Merge logs into unified interface for the client Overview Log list
    const logs = [
      ...smsLogs.map((l) => ({
        id: l.id,
        recipient: l.recipientNo,
        relationship: "SMS Alert",
        channel: "SMS",
        status: l.status,
        time: l.createdAt.toLocaleTimeString(),
        errorMessage: l.errorMessage,
      })),
      ...whatsappLogs.map((l) => ({
        id: l.id,
        recipient: l.recipientNo,
        relationship: "WhatsApp Message",
        channel: "WhatsApp",
        status: l.status,
        time: l.createdAt.toLocaleTimeString(),
        errorMessage: null,
      }))
    ].sort((a, b) => b.time.localeCompare(a.time));

    res.json({ logs });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const retryLog = async (req: Request, res: Response) => {
  try {
    const { logId, channel } = req.body;

    if (!logId || !channel) {
      res.status(400).json({ error: "Missing required fields" });
      return;
    }

    if (channel === "SMS") {
      const log = await prisma.sMSLog.findUnique({ where: { id: logId } });
      if (!log) {
        res.status(404).json({ error: "Log not found" });
        return;
      }
      await prisma.sMSLog.update({
        where: { id: logId },
        data: { status: "Delivered", errorMessage: null },
      });
    } else {
      const log = await prisma.whatsAppLog.findUnique({ where: { id: logId } });
      if (!log) {
        res.status(404).json({ error: "Log not found" });
        return;
      }
      await prisma.whatsAppLog.update({
        where: { id: logId },
        data: { status: "Delivered" },
      });
    }

    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
