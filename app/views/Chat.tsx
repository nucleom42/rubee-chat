import React, { useEffect, useState, useRef } from "react";

export default function Chat() {
  const [messages, setMessages] = useState<
    { sender: string; message: string; userId?: string }[]
  >([]);
  const [input, setInput] = useState("");
  const wsRef = useRef<WebSocket | null>(null);

  const [userId, setUserId] = useState("");
  const [userName, setUserName] = useState("");

  const subscriber = "User";
  const channel = "ok";

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    setUserId(urlParams.get("id") || "");
    setUserName(urlParams.get("name") || "");
  }, []);

  useEffect(() => {
    if (!userId) return;

    const ws = new WebSocket("ws://localhost:2000/ws");
    wsRef.current = ws;

    ws.onopen = () => {
      const subscribePayload = {
        action: "subscribe",
        channel,
        user: userId,
        subscriber,
      };
      ws.send(JSON.stringify(subscribePayload));
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        if (data.message && data.type !== "system") {
          setMessages((prev) => [
            ...prev,
            {
              sender: data.sender_name,
              message: data.message,
              userId: data.sender_id,
            },
          ]);
        }
      } catch (err) {
        console.error("Invalid message:", event.data);
      }
    };

    return () => ws.close();
  }, [userId]);

  const handleSend = () => {
    if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return;

    const publishPayload = {
      action: "publish",
      channel,
      message: input,
      id: userId,
    };

    wsRef.current.send(JSON.stringify(publishPayload));
    setInput("");
  };

  return (
    <div className="chat-container">
      <h1 className="chat-title">Chat — {userName}</h1>

      <div className="chat-input-row">
        <input
          className="chat-input"
          type="text"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="chat-send-btn" onClick={handleSend}>
          Send
        </button>
      </div>

      <div className="chat-messages">
        {messages.map((msg, i) => {
          const isMine = msg.sender === userName;

          return (
            <div key={i} className={`chat-message ${isMine ? "mine" : "other"}`}>
              <div className="sender-label">{isMine ? "me" : msg.sender}</div>
              {msg.message}
            </div>
          );
        })}
      </div>
    </div>
  );
}
