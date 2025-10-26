import React, { useState, useRef } from "react";
import { motion, useMotionValue } from "framer-motion";
import { FiEye, FiEyeOff } from "react-icons/fi";

const Register = ({ onSwitchToLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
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

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const existing = users.find((u) => u.email === email);

    if (existing) {
      setError("Email already registered");
      return;
    }

    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Account created successfully!");
    onSwitchToLogin();
  };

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
        {/* 🌈 Left Section – Gradient + Glow + Particles */}
        <motion.div
          ref={containerRef}
          className="login-visual"
          onMouseMove={handleMouseMove}
        >
          <motion.div
            className="cursor-glow"
            style={{
              left: `${mouseX.get()}%`,
              top: `${mouseY.get()}%`,
            }}
            animate={{
              opacity: [0.5, 0.8, 0.6],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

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
            <h1>Join ChatGPT Clone</h1>
            <p>Start your journey into intelligent conversations 🚀</p>
          </div>
        </motion.div>

        {/* 🧾 Right Section – Register Form */}
        <motion.div
          className="login-form-section"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="login-title">Create Account ✨</h2>
          <p className="login-subtitle">Register to continue</p>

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
            </div>

            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Confirm Password"
                className="login-input"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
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
              Register
            </motion.button>
          </form>

          <p className="login-footer">
            Already have an account?{" "}
            <span className="link" onClick={onSwitchToLogin}>
              Login
            </span>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Register;




