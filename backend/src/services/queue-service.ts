import { Queue, Worker, Job } from "bullmq";
import IORedis from "ioredis";
import { prisma } from "../config/db";

const REDIS_URL = process.env.REDIS_URL || "redis://127.0.0.1:6379";

let connection: IORedis | null = null;
let notificationQueue: Queue | null = null;
let queueWorker: Worker | null = null;
let isRedisAvailable = false;

const initQueue = async () => {
  try {
    // Single-attempt probe to verify if Redis is online
    const probeClient = new IORedis(REDIS_URL, {
      maxRetriesPerRequest: null,
      connectTimeout: 1000,
      retryStrategy: () => null, // Stop reconnect loops
    });

    await new Promise<void>((resolve, reject) => {
      probeClient.once("connect", () => {
        probeClient.disconnect();
        resolve();
      });
      probeClient.once("error", (err) => {
        reject(err);
      });
    });

    // Redis is online, initialize BullMQ queue worker
    console.log("[Redis] Database server detected online. Initializing BullMQ queues...");
    isRedisAvailable = true;
    connection = new IORedis(REDIS_URL, { maxRetriesPerRequest: null });
    notificationQueue = new Queue("notifications", { connection });
    queueWorker = new Worker(
      "notifications",
      async (job: Job) => {
        console.log(`[Queue Worker] Processing job ${job.id} of type ${job.name}`);
        await processNotificationJob(job.name, job.data);
      },
      { connection }
    );
  } catch (err) {
    console.warn("[Redis] Server offline. Background queues disabled (Running in Synchronous Mock Mode).");
    isRedisAvailable = false;
  }
};

initQueue();

async function processNotificationJob(type: string, data: any) {
  const { notificationId, recipientId, channel, recipientNo, text } = data;

  try {
    if (channel === "SMS") {
      console.log(`[Twilio SMS] Sending SMS to ${recipientNo}: "${text}"`);
      await prisma.sMSLog.create({
        data: {
          notificationId,
          recipientNo,
          text,
          status: "Delivered",
        },
      });
    } else if (channel === "WhatsApp") {
      console.log(`[WhatsApp API] Sending WhatsApp to ${recipientNo}`);
      await prisma.whatsAppLog.create({
        data: {
          notificationId,
          recipientNo,
          messageSid: "WAMD_" + Math.random().toString(36).substring(2, 10).toUpperCase(),
          status: "Delivered",
        },
      });
    }
  } catch (err: any) {
    console.error(`[Queue Worker] Failed processing job:`, err.message);
    if (channel === "SMS") {
      await prisma.sMSLog.create({
        data: {
          notificationId,
          recipientNo,
          text,
          status: "Failed",
          errorMessage: err.message,
        },
      });
    }
  }
}

export const queueService = {
  async addNotificationJob(data: {
    notificationId: string;
    recipientId: string;
    channel: "SMS" | "WhatsApp" | "Email" | "Push";
    recipientNo: string;
    text: string;
  }) {
    if (isRedisAvailable && notificationQueue && connection) {
      try {
        await notificationQueue.add("send_" + data.channel.toLowerCase(), data);
        console.log(`[Queue] Pushed ${data.channel} job to BullMQ queue`);
        return;
      } catch (err) {
        console.warn("[Queue] Failed pushing to BullMQ, falling back to sync execution.");
      }
    }
    
    // Fallback sync processing
    console.log(`[Queue Sync Mode] Direct dispatching ${data.channel} alert`);
    await processNotificationJob(data.channel, data);
  },
};
