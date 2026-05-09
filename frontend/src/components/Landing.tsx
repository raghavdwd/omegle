import React from "react";

const Landing = () => {
  return (
    <div className="container">
      <h1 className="title">Welcome to Omegle Clone</h1>
      <p>Enter your name to start chatting!</p>
      <input className="input" type="text" placeholder="Enter your name" />
      <button className="button">Start Chatting</button>
    </div>
  );
};

export default Landing;
