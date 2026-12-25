import { SERVER_URL } from "./config";
import Game from "./game";

const canvas = document.getElementById("main-canvas");
if (canvas == null || !(canvas instanceof HTMLCanvasElement)) {
  throw new TypeError("Could not find main canvas");
}

canvas.width = 800;
canvas.height = 500;

new Game(canvas).run();

const ws = new WebSocket(SERVER_URL);
let receivedServerHello = false;
let initialState: string | null = null;
ws.addEventListener("message", (event) => {
  console.log(event.data);

  if (typeof event.data !== "string") {
    console.error("Unexpected binary data received from server", event.data);
    ws.close();
    return;
  }

  const colonIndex = event.data.indexOf(":");
  const eventName = event.data.slice(0, colonIndex);
  const eventBody = event.data.slice(colonIndex + 1);
  if (!receivedServerHello) {
    if (eventName === "server-hello") {
      console.log("server hello received");
      receivedServerHello = true;
      initialState = eventBody;
      console.log(JSON.parse(initialState));
    } else {
      console.error(`Unexpected event that is not server-hello: ${eventName}`);
      ws.close();
    }
  } else {
    console.log(`${eventName}: ${eventBody}`);
  }
});
ws.addEventListener("open", () => {
  ws.send("client-hello:Testing");
});
ws.addEventListener("error", (errorEvent) => {
  console.error(errorEvent);
});
