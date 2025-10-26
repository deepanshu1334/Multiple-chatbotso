import React, { useState } from "react";
import { FiSettings, FiSun, FiMoon } from "react-icons/fi";
import { useTheme } from "../context/ThemeContext";

const Navbar = ({ onLogout, onModelChange }) => {
  const [selectedModel, setSelectedModel] = useState("gpt-4");
  const { theme, toggleTheme } = useTheme();

  const handleModelChange = (e) => {
    const model = e.target.value;
    setSelectedModel(model);
    onModelChange(model); // 👈 send to App.js
  };

  return (
    <div className="navbar">
      <div className="navbar-left">
        <h3>Multi-Chatbots</h3>
      </div>

      <div className="navbar-center">
        <select
          className="model-select"
          value={selectedModel}
          onChange={handleModelChange}
        >
          <option value="gpt-4">GPT-4</option>
          <option value="gemini">Gemini</option>
          <option value="claude">Claude</option>
        </select>
      </div>

      <div className="navbar-right">
        <button className="theme-toggle-btn" onClick={toggleTheme}>
          {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
        </button>
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
