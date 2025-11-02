import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";

const SOCKET_URL = "https://freelancer-marketplace-j90r.onrender.com"; // Match your backend

function ChatBox({ roomId, username }) {
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const sock = io(SOCKET_URL, { transports: ['websocket'] });
    setSocket(sock);
    sock.emit("joinRoom", { roomId });
    sock.on("chatHistory", msgs => setMessages(msgs));
    sock.on("newMessage", m => setMessages(msgs => [...msgs, m]));
    return () => sock.disconnect();
  }, [roomId]);

  const sendMsg = () => {
    if (socket && msg.trim()) {
      socket.emit("sendMessage", { roomId, sender: username, message: msg });
      setMsg("");
    }
  }

  return (
    <div style={{border:"1px solid #ddd",padding:10,marginTop:10}}>
      <h5>Project Chat</h5>
      <div style={{maxHeight:150,overflowY:'scroll',marginBottom:5}}>
        {messages.map((m,i) => <div key={i}><b>{m.sender}:</b> {m.message}</div>)}
      </div>
      <input value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Message..." />
      <button onClick={sendMsg}>Send</button>
    </div>
  );
}
export default ChatBox;
