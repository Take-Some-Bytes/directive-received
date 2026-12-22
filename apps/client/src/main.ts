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
ws.addEventListener("message", (event) => {
  console.log(event.data);
});
ws.addEventListener("open", () => {
  setInterval(() => {
    ws.send("Hello from the client!");
  }, 1000);
});
