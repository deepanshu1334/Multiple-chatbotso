import React, { useState, useEffect, useRef } from "react";
import Message from "./Message";
import { motion } from "framer-motion";

const ChatWindow = ({ selectedModel, activeChat }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const getStorageKey = (model) => `conversations_${model}`;

  // Load messages from active chat
  useEffect(() => {
    if (activeChat) setMessages(activeChat.messages || []);
  }, [activeChat]);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Save messages in localStorage under the correct chat
  const saveMessages = (updatedMessages) => {
    const stored = localStorage.getItem(getStorageKey(selectedModel));
    if (!stored) return;
    const allChats = JSON.parse(stored);
    const updated = allChats.map((chat) =>
      chat.id === activeChat.id ? { ...chat, messages: updatedMessages } : chat
    );
    localStorage.setItem(getStorageKey(selectedModel), JSON.stringify(updated));
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim() || !activeChat) return;

    const newMessage = { role: "user", text: input };
    const updated = [...messages, newMessage];
    setMessages(updated);
    saveMessages(updated);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const botReply = {
        role: "assistant",
        text: `🤖 ${selectedModel.toUpperCase()} says: Here's a simulated response.`,
      };
      const newMsgs = [...updated, botReply];
      setMessages(newMsgs);
      saveMessages(newMsgs);
      setIsTyping(false);
    }, 800);
  };

  if (!activeChat)
    return (
      <div className="chat-window empty">
        <h3>Select or start a chat</h3>
      </div>
    );

  return (
    <div className="chat-window">
      <div className="chat-header">
        <h4>{activeChat.title}</h4>
      </div>

      <div className="chat-messages">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Message role={msg.role} text={msg.text} />
          </motion.div>
        ))}

        {isTyping && (
          <div className="message assistant">
            <div className="message-content typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSend} className="chat-input-area">
        <input
          type="text"
          placeholder={`Message ${selectedModel.toUpperCase()}...`}
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default ChatWindow;








