import React from "react";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const [name, setName] = React.useState("");
  const navigate = useNavigate();
  const handleUserRoom = () => {
    // Navigate to the room page with the user's name
    navigate(`/room?name=${name}`);
  };
  return (
    <div className="container">
      <h1 className="title">Welcome to valueOmegle Clone</h1>
      <p>Enter your name to start chatting!</p>
      <input
        className="input"
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button className="button" onClick={handleUserRoom}>
        Start Chatting
      </button>
    </div>
  );
};

export default Landing;
