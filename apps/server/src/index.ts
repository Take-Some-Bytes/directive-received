import { WebSocketServer } from "ws";
import { PORT } from "./config.ts";

const wss = new WebSocketServer({ port: PORT });
const initialState = {
  entities: [
    { position: [2, 3] }
  ]
};

wss.on("connection", (ws) => {
  let receivedClientHello = false;
  let playerName = "";

  ws.on("message", (rawData, isBinary) => {
    if (isBinary) {
      console.error("Unexpected binary data received from client: ", rawData);
      ws.close();
      return;
    }

    const data = (rawData as Buffer).toString("utf8");
    const colonIndex = data.indexOf(":");
    const eventName = data.slice(0, colonIndex);
    const eventBody = data.slice(colonIndex + 1);

    if (!receivedClientHello) {
      if (eventName === "client-hello") {
        console.log("client hello received");
        receivedClientHello = true;
        playerName = eventBody;

        console.log(`new player: ${playerName}`);

        ws.send(`server-hello:${JSON.stringify(initialState)}`)
      } else {
        console.error(
          `Unexpected event that is not client-hello: ${eventName}`,
        );
        ws.close();
      }
    } else {
      console.log(`${eventName}: ${eventBody}`);
    }
  });
});
