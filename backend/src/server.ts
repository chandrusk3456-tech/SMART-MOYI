import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createServer } from "http";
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

dotenv.config();

const app = express();
const httpServer = createServer(app);

// Initialize Socket.io WS Server
initSocket(httpServer);

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (mobile apps, Postman, curl)
    if (!origin) return callback(null, true);
    const allowedOrigins = [
      "http://localhost:3000",
      "http://127.0.0.1:3000",
      process.env.FRONTEND_URL || "",
    ].filter(Boolean);
    if (allowedOrigins.some(o => origin.startsWith(o)) || process.env.NODE_ENV === "production") {
      return callback(null, true);
    }
    callback(new Error("Not allowed by CORS"));
  },
  credentials: true
}));

app.use(express.json());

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
  console.log(`[Server] Express socket service online on http://localhost:${PORT}`);
});

function pathJoinDist() {
  const path = require("path");
  return path.join(__dirname, "..");
}
