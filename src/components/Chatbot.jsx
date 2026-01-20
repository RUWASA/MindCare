import "./Chatbot.css";
import React, { useState } from "react";

function Chatbot() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    // show user message
    setMessages(prev => [...prev, { from: "user", text: input }]);

    try {
      const res = await fetch("http://127.0.0.1:5000/chat/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input })
      });

      const data = await res.json();

      // show bot reply
      setMessages(prev => [...prev, { from: "bot", text: data.reply }]);
    } catch (err) {
      setMessages(prev => [...prev, { from: "bot", text: "Server error ❌" }]);
    }

    setInput("");
  };

  return (
    <div className="chat-container">
      <h2>🧠 MindCare Assistant</h2>

      <div className="chat-box">
        {messages.map((msg, i) => (
          <div key={i} className={msg.from}>
            {msg.text}
          </div>
        ))}
      </div>

      <div className="input-box">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type how you feel..."
          onKeyDown={e => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default Chatbot;
