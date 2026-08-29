import { Server as HttpServer } from "http";
import { Server as SocketServer } from "socket.io";

let io: SocketServer | null = null;

export const initSocket = (server: HttpServer) => {
  const allowedOrigins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    process.env.FRONTEND_URL,
  ].filter((origin): origin is string => Boolean(origin));

  io = new SocketServer(server, {
    cors: {
      origin: allowedOrigins,
      credentials: true
    },
  });

  io.on("connection", (socket) => {
    console.log(`[Socket.io] Client connected: ${socket.id}`);
    
    socket.on("disconnect", () => {
      console.log(`[Socket.io] Client disconnected: ${socket.id}`);
    });
  });

  return io;
};

export const socketService = {
  broadcast(event: string, data: any) {
    if (io) {
      io.emit(event, data);
      console.log(`[Socket.io] Broadcasted event "${event}"`);
    } else {
      console.log("[Socket.io] Socket.io server not initialized yet.");
    }
  },
};
