import React, { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { io, Socket } from "socket.io-client";

const URL = "http://localhost:3000";

const Room = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [lobby, setLobby] = React.useState(true);
  const name = searchParams.get("name");
  const [socket, setSocket] = React.useState<Socket | null>(null);

  useEffect(() => {
    // Initialize socket connection
    const socket = io(URL);

    socket.on("connect", () => {
      console.log("Connected to server", name);
      socket.emit("join", { name });
      setLobby(false);
    });

    socket.on("new-room", (data) => {
      alert("Received new room event: " + data.type);
      console.log("Received new room event:", data);
      alert(
        `We found a partner! Room ID: ${data.roomId}, Partner Name: ${data.partnerName}`,
      );
    });

    socket.on("send-offer", (data) => {
      setLobby(false);
      alert("Received offer from " + data.partnerName);
      console.log("Received offer:", data);
      socket.emit("offer", {
        sdp: "This is a dummy SDP offer",
        roomId: data.roomId,
      });
    });

    socket.on("offer", (data) => {
      setLobby(false);
      socket.emit("answer", {
        sdp: "This is a dummy SDP answer",
        roomId: data.roomId,
      });
    });

    socket.on("answer", (data) => {
      console.log("Received answer:", data);
      setLobby(false);
    });

    socket.on("lobby", () => {
      setLobby(true);
    });

    socket.connect();
    setSocket(socket);

    return () => {
      socket.disconnect();
    };
  }, [name]);

  return (
    <div>
      Hii, {name}!<p>{lobby ? "Looking for a partner..." : "Connected!"}</p>
      <video autoPlay playsInline width={400} height={400}></video>
      <br />
      <video autoPlay playsInline width={400} height={400}></video>
    </div>
  );
};

export default Room;
