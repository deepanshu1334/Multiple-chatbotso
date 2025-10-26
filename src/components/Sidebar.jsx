import React, { useEffect, useState } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

// const Sidebar = ({ selectedModel, onSelectChat, onNewChat }) => {
const Sidebar = ({ selectedModel, selectedChat, onSelectChat, onNewChat }) => {
  const [conversations, setConversations] = useState([]);
  const [editingChatId, setEditingChatId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [chatToDelete, setChatToDelete] = useState(null); // 👈 for modal

  const getStorageKey = (model) => `conversations_${model}`;

  // Load chats for this model
  useEffect(() => {
    const saved = localStorage.getItem(getStorageKey(selectedModel));
    setConversations(saved ? JSON.parse(saved) : []);
  }, [selectedModel]);

  // Save chats when updated
  useEffect(() => {
    localStorage.setItem(getStorageKey(selectedModel), JSON.stringify(conversations));
  }, [conversations, selectedModel]);

  const handleNewChat = () => {
    const newChat = {
      id: Date.now(),
      title: `Conversation ${conversations.length + 1}`,
      messages: [],
    };
    const updated = [newChat, ...conversations];
    setConversations(updated);
    onNewChat(newChat);
  };

  const handleSelect = (chat) => onSelectChat(chat);

  const startEditing = (chat) => {
    setEditingChatId(chat.id);
    setEditTitle(chat.title);
  };

  const handleRename = (e, chat) => {
    e.preventDefault();
    const updated = conversations.map((c) =>
      c.id === chat.id ? { ...c, title: editTitle.trim() || c.title } : c
    );
    setConversations(updated);
    setEditingChatId(null);
    setEditTitle("");
  };

  const confirmDelete = (chat) => {
    setChatToDelete(chat); // 👈 open modal
  };

  const handleDeleteConfirmed = () => {
    const updated = conversations.filter((c) => c.id !== chatToDelete.id);
    setConversations(updated);
    setChatToDelete(null);
  };

  const handleCancelDelete = () => {
    setChatToDelete(null);
  };

  return (
    <>
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>{selectedModel.toUpperCase()}</h2>
          <button className="new-chat-btn" onClick={handleNewChat}>
            + New Chat
          </button>
        </div>

        <div className="chat-history">
          {conversations.length === 0 ? (
            <p style={{ color: "#aaa", marginTop: "1rem" }}>No conversations yet</p>
          ) : (
            conversations.map((chat) => (
              <div key={chat.id} className="history-item">
                {editingChatId === chat.id ? (
                  <form onSubmit={(e) => handleRename(e, chat)} className="edit-form">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      autoFocus
                      onBlur={(e) => handleRename(e, chat)}
                    />
                  </form>
                ) : (
                //   <div className="chat-row" onClick={() => handleSelect(chat)}>
                <div
  className={`chat-row ${selectedChat?.id === chat.id ? "active" : ""}`}
  onClick={() => handleSelect(chat)}>
                        <span className="chat-title">{chat.title}</span>
                    <div className="chat-actions">
                      <FiEdit2
                        className="icon-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          startEditing(chat);
                        }}
                      />
                      <FiTrash2
                        className="icon-btn delete"
                        onClick={(e) => {
                          e.stopPropagation();
                          confirmDelete(chat);
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* 🧾 Delete Confirmation Modal */}
      {chatToDelete && (
        <div className="delete-modal">
          <div className="delete-box">
            <h4>Delete Chat?</h4>
            <p>
              Are you sure you want to delete <strong>{chatToDelete.title}</strong>?
            </p>
            <div className="delete-actions">
              <button className="cancel-btn" onClick={handleCancelDelete}>
                Cancel
              </button>
              <button className="confirm-btn" onClick={handleDeleteConfirmed}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;



