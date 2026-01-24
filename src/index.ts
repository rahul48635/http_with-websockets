import express from "express";
import http from "http";
import { WebSocketServer } from "ws";
import httpHandler from "./handlers/httpHandler.js";
import wsHandler from "./handlers/wsHandler.js";

const PORT = 8080;
const app = express();
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

new httpHandler(app);

new wsHandler(wss);

server.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
