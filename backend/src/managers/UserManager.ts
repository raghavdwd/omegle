import { Socket } from "socket.io";
import { RoomManager } from "./RoomManager";

export interface User {
  name: string;
  socket: Socket;
}

export class UserManager {
  private GLOBAL_ROOM_ID = 1;

  private users: User[];
  private queue: string[];
  private roomManager: RoomManager;

  constructor() {
    this.users = [];
    this.queue = [];
    this.roomManager = new RoomManager();
  }

  addUser(name: string, socket: Socket) {
    this.users.push({ name, socket });
    this.queue.push(socket.id);
    this.clearQueue();
    this.initHandlers(socket);
  }

  removeUser(socketId: string) {
    this.users = this.users.filter((user) => user.socket.id !== socketId);
    this.queue = this.queue.filter((id) => id !== socketId);
  }

  /**
   * This method checks if there are at least two users in the queue. If there are, it removes the first two socket IDs from the queue, finds the corresponding users
   */
  clearQueue() {
    console.log("Clearing queue. Current queue length:", this.queue.length);
    while (this.queue.length >= 2) {
      const socketId1 = this.queue.shift();
      const socketId2 = this.queue.shift();

      const user1 = this.users.find((user) => user.socket.id === socketId1);
      const user2 = this.users.find((user) => user.socket.id === socketId2);

      if (!user1 || !user2) {
        return;
      }

      this.roomManager.createRoom(user1, user2);
    }
  }

  initHandlers(socket: Socket) {
    socket.on("offer", (data) => {
      const { roomId, sdp } = data;
      this.roomManager.onOffer(roomId, sdp);
    });

    socket.on("answer", (data) => {
      const { roomId, sdp } = data;
      this.roomManager.onAnswer(roomId, sdp);
    });
  }
}
