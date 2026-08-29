import "dotenv/config";
import express from "express";
import cors from "cors";
import { createServer } from "http";
import path from "path";
import { initSocket } from "./services/socket-service";

import { 
  getContributions, 
  createContribution, 
  initDatabase 
} from "./controllers/contributions";

import { 
  getRecipients, 
  updateRecipients, 
  getLogs, 
  retryLog 
} from "./controllers/notifications";

import { handleWebhook } from "./controllers/webhooks";
import { getFeedback, submitFeedback } from "./controllers/feedback";
import { login, googleAuth, signup } from "./controllers/auth";

const app = express();
const httpServer = createServer(app);

const allowedOrigins = [
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  process.env.FRONTEND_URL,
].filter((origin): origin is string => Boolean(origin));

// Initialize Socket.io WS Server
initSocket(httpServer);

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (mobile apps, Postman, curl)
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    callback(new Error("Not allowed by CORS"));
  },
  credentials: true
}));

app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// Serving PDF receipt files from disk for printing/download downloads
app.use("/receipts", express.static(pathJoinDist()));

// Auth routing
app.post("/api/auth/login", login);
app.post("/api/auth/google", googleAuth);
app.post("/api/auth/signup", signup);

// Database Initializations
app.post("/api/database/init", initDatabase);

// Contributions routing
app.get("/api/contributions", getContributions);
app.post("/api/contributions", createContribution);

// Webhook events receiver routing
app.post("/api/webhooks/:gateway", handleWebhook);

// Notification Settings & CRUD recipients
app.get("/api/notifications/settings", getRecipients);
app.post("/api/notifications/settings", updateRecipients);
app.get("/api/notifications/logs", getLogs);
app.post("/api/notifications/logs", retryLog);

// Feedback rating reviews routing
app.get("/api/feedback", getFeedback);
app.post("/api/feedback", submitFeedback);

const PORT = process.env.PORT || 5000;

httpServer.listen(PORT, () => {
  console.log(`[Server] Express socket service online on port ${PORT}`);
});

function pathJoinDist() {
  return path.join(__dirname, "..");
}
