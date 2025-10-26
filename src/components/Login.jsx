import React, { useState, useRef } from "react";
import { motion, useMotionValue } from "framer-motion";
import { FiEye, FiEyeOff } from "react-icons/fi";

const Login = ({ onLogin, onSwitchToRegister }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    const { left, top, width, height } =
      containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );
    if (!foundUser) {
      setError("Invalid email or password");
      return;
    }
    localStorage.setItem("user", JSON.stringify(foundUser));
    onLogin(foundUser);
  };

  // ✨ Generate static particle properties
  const particles = Array.from({ length: 10 }).map(() => ({
    offsetX: Math.random() * 0.8 - 0.4,
    offsetY: Math.random() * 0.8 - 0.4,
    initX: Math.random() * 400 - 200,
    initY: Math.random() * 250 - 125,
    delay: Math.random() * 0.5,
  }));

  return (
    <div className="login-bg">
      <motion.div
        className="login-wrapper"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          ref={containerRef}
          className="login-visual"
          onMouseMove={handleMouseMove}
        >
          {/* 🎨 Animated gradient background */}
          <motion.div
            className="gradient-bg"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 12,
              ease: "linear",
              repeat: Infinity,
            }}
          />

          {/* ✨ Floating Particles */}
          {particles.map((p, i) => (
            <motion.div
              key={i}
              className="particle"
              style={{
                translateX: mouseX.get() * p.offsetX,
                translateY: mouseY.get() * p.offsetY,
              }}
              initial={{
                opacity: 0.4,
                scale: 0.8,
                x: p.initX,
                y: p.initY,
              }}
              animate={{
                opacity: [0.5, 1, 0.7, 1],
                scale: [0.9, 1.2, 1],
              }}
              transition={{
                duration: 6 + Math.random() * 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: p.delay,
              }}
            />
          ))}

          <div className="visual-text">
            <h1>Welcome to ChatGPT Clone</h1>
            <p>Experience the future of AI conversations, elegantly crafted.</p>
          </div>
        </motion.div>

        {/* 🔐 Login Form */}
        <motion.div
          className="login-form-section"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="login-title">Welcome Back 👋</h2>
          <p className="login-subtitle">Sign in to continue</p>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <input
                type="email"
                placeholder="Email address"
                className="login-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="login-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span
                className="eye-icon"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </span>
            </div>

            {error && <p className="error">{error}</p>}

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="login-btn"
            >
              Login
            </motion.button>
          </form>

          <p className="login-footer">
            Don’t have an account?{" "}
            <span className="link" onClick={onSwitchToRegister}>
              Register
            </span>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Login;
