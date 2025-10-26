import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import ChatWindow from "./components/ChatWindow";
import Login from "./components/Login";
import Register from "./components/Register";

function ChatLayout({
  selectedModel,
  setSelectedModel,
  activeChat,
  setActiveChat,
  onLogout,
}) {
  return (
    <div className="app">
      <Sidebar
        selectedModel={selectedModel}
        onSelectChat={setActiveChat}
        onNewChat={setActiveChat}
      />
      <div className="main-area">
        <Navbar
          selectedModel={selectedModel}
          onModelChange={setSelectedModel}
          onLogout={onLogout}
        />
        <ChatWindow selectedModel={selectedModel} activeChat={activeChat} />
      </div>
    </div>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [selectedModel, setSelectedModel] = useState("gpt-4");
  const [activeChat, setActiveChat] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); // ✅ React Router navigation

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
    setLoading(false);
  }, []);

  const handleLogin = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
    navigate("/chat"); // ✅ redirect after login
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login"); // ✅ redirect after logout
  };

  if (loading) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#10a37f",
          fontSize: "1.2rem",
        }}
      >
        Loading your session...
      </div>
    );
  }

  return (
    <Routes>
      {/* Redirect root to /chat or /login */}
      <Route
        path="/"
        element={
          user ? <Navigate to="/chat" replace /> : <Navigate to="/login" replace />
        }
      />

      {/* ✅ LOGIN PAGE */}
      <Route
        path="/login"
        element={
          user ? (
            <Navigate to="/chat" replace />
          ) : (
            <Login
              onLogin={handleLogin}
              onSwitchToRegister={() => navigate("/register")} // ✅ navigates to register
            />
          )
        }
      />

      {/* ✅ REGISTER PAGE */}
      <Route
        path="/register"
        element={
          user ? (
            <Navigate to="/chat" replace />
          ) : (
            <Register
              onRegisterSuccess={() => navigate("/login")} // ✅ navigates to login after registration
              onSwitchToLogin={() => navigate("/login")} // ✅ added this line to make login button work
            />
          )
        }
      />

      {/* CHAT PAGE */}
      <Route
        path="/chat"
        element={
          user ? (
            <ChatLayout
              selectedModel={selectedModel}
              setSelectedModel={setSelectedModel}
              activeChat={activeChat}
              setActiveChat={setActiveChat}
              onLogout={handleLogout}
            />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

// ✅ Wrap App inside Router
export default function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}
