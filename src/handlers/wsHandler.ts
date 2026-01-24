import type { WebSocketServer } from "ws";
import type WebSocket from "ws";
class wsHandler {
  wss;
  constructor(WebSocket: WebSocketServer) {
    this.wss = WebSocket;
    this.wss.on("connection", (ws: WebSocket, req) => {
      console.log(`ws connected`);
      ws.send("hello from ws server");
      ws.on("message", (msg: Buffer) => {
        const data = JSON.parse(msg.toString());
        console.log(data);
      });
    });
  }
}

export default wsHandler;
