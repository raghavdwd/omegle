import { Socket } from "socket.io";

import express from "express";
import http from "http";
import { Server } from "socket.io";
import { UserManager } from "./src/managers/UserManager";

const app = express();
const server = http.createServer(app);
// Create a new Socket.IO server and attach it to the HTTP server
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

const userManager = new UserManager();

io.on("connection", (socket: Socket) => {
  console.log("a user connected:", socket.id);
  socket.on("join", (data) => {
    console.log("User joined with name:", data.name);
    userManager.addUser(data.name, socket);
  });
  socket.on("disconnect", () => {
    console.log("user disconnected:", socket.id);
    userManager.removeUser(socket.id);
  });
});

server.listen(3000, () => {
  console.log("listening on *:3000");
});
