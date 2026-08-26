import { Request, Response } from "express";
import { prisma } from "../config/db";

export const getFeedback = async (req: Request, res: Response) => {
  try {
    const wedding = await prisma.wedding.findFirst();
    if (!wedding) {
      res.json({ feedbacks: [], stats: { avg: 0, count: 0 } });
      return;
    }

    const feedbacks = await prisma.feedback.findMany({
      where: { weddingId: wedding.id },
      orderBy: { createdAt: "desc" },
    });

    const aggregate = await prisma.feedback.aggregate({
      where: { weddingId: wedding.id },
      _avg: {
        rating: true,
      },
      _count: {
        id: true,
      },
    });

    res.json({
      feedbacks,
      stats: {
        avg: aggregate._avg.rating || 0,
        count: aggregate._count.id || 0,
      },
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const submitFeedback = async (req: Request, res: Response) => {
  try {
    const { guestName, rating, comments } = req.body;

    if (!guestName || !rating) {
      res.status(400).json({ error: "Missing required fields" });
      return;
    }

    const wedding = await prisma.wedding.findFirst();
    if (!wedding) {
      res.status(400).json({ error: "No wedding initialized" });
      return;
    }

    const created = await prisma.feedback.create({
      data: {
        weddingId: wedding.id,
        guestName,
        rating: parseInt(rating),
        comments: comments || "",
        isApproved: true, // Auto approve in dev
      },
    });

    res.json({ success: true, feedback: created });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
