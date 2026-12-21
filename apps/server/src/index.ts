import { WebSocketServer } from "ws";
import { PORT } from "./config.ts";

const wss = new WebSocketServer({ port: PORT });

wss.on("connection", (ws) => {
  ws.on("message", (data) => {
    console.log(data);
  });

  setInterval(() => {
    ws.send("Hello from the server!");
  }, 1000);
});
