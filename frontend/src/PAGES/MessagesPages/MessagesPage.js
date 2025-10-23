import React, { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./MessagesPage.css";

const API_BASE = "http://localhost:5000";

const MessagesPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { friendName, friendEmail } = location.state || {};
  const userEmail = localStorage.getItem("email");
  const token = localStorage.getItem("token");

  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    fetchMessages(); // Load chat on first load or friend change
  }, [friendEmail]);

  // Fetch Messages from DB
  const fetchMessages = async () => {
    if (!userEmail || !friendEmail) return;
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE}/getMessages`, {
        params: { user1: userEmail, user2: friendEmail },
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data && res.data.success) {
        setChat(res.data.data || []);
        setTimeout(() => scrollToBottom(), 50);
      }
    } catch (err) {
      console.error("fetchMessages error:", err.response?.data || err);
    } finally {
      setLoading(false);
    }
  };

  // Send Message
  const sendMessage = async () => {
    if (!message.trim()) return;

    const payload = {
      sender: userEmail,
      receiver: friendEmail,
      message: message.trim(),
    };

    try {
      const res = await axios.post(`${API_BASE}/sendMessage`, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log("Send response:", res.data);

      setChat((prev) => [
        ...prev,
        {
          id: Date.now(), 
          sender_email: userEmail,
          message: message.trim(),
          timestamp: new Date().toISOString(),
        },
      ]);
      setMessage("");
      setTimeout(() => scrollToBottom(), 50);

      fetchMessages();
    } catch (err) {
      console.error("sendMessage error:", err.response?.data || err);
    }
  };

  // On Delete Message
  const deleteMessage = async (id) => {
    if (!window.confirm("Delete this message permanently?")) return;
    try {
      const res = await axios.delete(`${API_BASE}/deleteMessage/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data && res.data.success) {
        setChat((prev) => prev.filter((m) => m.id !== id));
      }
    } catch (err) {
      console.error("deleteMessage error:", err.response?.data || err);
    }
  };

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h3>{friendName || friendEmail || "Chat"}</h3>
        <small>{friendEmail}</small>
      </div>

      <div className="chat-body" ref={scrollRef}>
        {loading && <div className="loading">Loading...</div>}
        {chat.length === 0 && !loading && (
          <div className="no-messages">No messages yet</div>
        )}
        {chat.map((msg) => {
          const isMine = msg.sender_email === userEmail;
          return (
            <div
              key={msg.id}
              className={`chat-message ${isMine ? "my-message" : "their-message"}`}
            >
              <div className="message-text">{msg.message}</div>
              <div className="message-meta">
                <span className="message-time">
                  {new Date(msg.timestamp).toLocaleString()}
                </span>
                {isMine && msg.id && (
                  <button className="delete-btn" onClick={() => deleteMessage(msg.id)}>
                    Delete
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="chat-input">
        <input
          type="text"
          value={message}
          placeholder="Type a message..."
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
};

export default MessagesPage;
