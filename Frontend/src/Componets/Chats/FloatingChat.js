import React, { useState } from "react";
import "./FloatingChat.css";

const FloatingChat = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi 👋 How can I help you?" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;
  
    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
  
    // Add typing indicator
    setMessages((prev) => [
      ...prev,
      { sender: "bot", text: "Typing...", typing: true },
    ]);
  
    try {
      const res = await fetch("http://localhost:3001/api/chat/gemini", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: userMsg.text }),
      });
  
      const data = await res.json();
  
      // Remove typing message & add actual reply
      setMessages((prev) => {
        const withoutTyping = prev.filter((msg) => !msg.typing);
        return [
          ...withoutTyping,
          {
            sender: "bot",
            text: data.reply || "hey vishal how can i assist you to today with studyflix",
          },
        ];
      });
    } catch (err) {
      // Remove typing message & show error
      setMessages((prev) => {
        const withoutTyping = prev.filter((msg) => !msg.typing);
        return [
          ...withoutTyping,
          {
            sender: "bot",
            text: "⚠️ Something went wrong",
          },
        ];
      });
    }
  };
  

  return (
    <>
      {/* Chat Icon */}
      <div className="chat-icon" onClick={() => setOpen(!open)}>
        💬
      </div>

      {/* Chat Box */}
      {open && (
        <div className="chat-box">
          <div className="chat-header">
            <span>Chat Support</span>
            <button onClick={() => setOpen(false)}>✖</button>
          </div>

          <div className="chat-body">
            {messages.map((msg, i) => (
              <div key={i} className={`msg ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
          </div>

          <div className="chat-footer">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </>
  );
};

export default FloatingChat;
