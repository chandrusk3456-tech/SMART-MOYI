import { Response } from "express";

type SSEClient = {
  id: string;
  res: Response;
};

const clients: SSEClient[] = [];

export const sseBroker = {
  register(id: string, res: Response) {
    clients.push({ id, res });
  },

  unregister(id: string) {
    const idx = clients.findIndex((c) => c.id === id);
    if (idx !== -1) {
      clients.splice(idx, 1);
    }
  },

  broadcast(event: string, data: any) {
    const payload = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
    clients.forEach((client) => {
      try {
        client.res.write(payload);
      } catch (err) {
        console.error(`Error sending SSE to client ${client.id}:`, err);
      }
    });
  },
};
