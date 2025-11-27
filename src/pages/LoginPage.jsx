import React, { useState } from "react";
import { loginUser } from "../api";
import { motion, animate, useMotionValue } from "framer-motion";

export default function LoginPage({ onSwitch }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [error, setError] = useState("");

  const shakeX = useMotionValue(0);

  const handleTilt = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const rotateX = (e.clientY - rect.top - rect.height / 2) / 20;
    const rotateY = -(e.clientX - rect.left - rect.width / 2) / 20;
    setTilt({ x: rotateX, y: rotateY });
  };

  const triggerShake = () => {
    animate(shakeX, [0, -12, 12, -8, 8, -4, 4, 0], {
      duration: 0.5,
      ease: "easeInOut",
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const user = await loginUser(form);

      localStorage.setItem("token", "mock-token");
      localStorage.setItem("user", JSON.stringify(user));

      window.location.reload();
    } catch (err) {
      setError(err.message);
      triggerShake();
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ background: "#FFFFFF" }}
    >
      <motion.div
        className="p-4"
        style={{
          width: "350px",
          borderRadius: "14px",
          background: "#2B2E4A",
          color: "white",
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: "transform 0.12s",
          boxShadow: `
            ${tilt.y * 4}px ${tilt.x * 4}px 25px rgba(0,0,0,0.4),
            0 0 25px rgba(0, 150, 255, 0.5),
            0 0 40px rgba(0, 150, 255, 0.2)
          `,
          border: "1px solid rgba(0, 150, 255, 0.4)",
          position: "relative",
        }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0, x: shakeX }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        onMouseMove={handleTilt}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      >
        <h3 className="text-center mb-3 fw-bold">🔐 Login KasirApp</h3>

        {error && (
          <motion.div
            className="alert alert-danger py-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleLogin}>

          {/* ==== FIELD NAME TAMBAHAN ==== */}
          <div className="mb-3">
            <label className="form-label">Nama Lengkap</label>
            <input
              type="text"
              className="form-control"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              style={{
                background: "#1F2033",
                border: "1px solid #444",
                color: "white",
              }}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              style={{
                background: "#1F2033",
                border: "1px solid #444",
                color: "white",
              }}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              style={{
                background: "#1F2033",
                border: "1px solid #444",
                color: "white",
              }}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Login Sebagai</label>
            <select
              className="form-select"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              style={{
                background: "#1F2033",
                border: "1px solid #444",
                color: "white",
              }}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <motion.button
            type="submit"
            className="btn w-100 mt-2"
            style={{
              background: "linear-gradient(45deg, #00A8FF, #007BFF)",
              border: "none",
              fontWeight: "600",
            }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
          >
            Login
          </motion.button>
        </form>

        <p className="text-center mt-3" style={{ fontSize: 14 }}>
          Belum punya akun?{" "}
          <motion.span
            style={{ cursor: "pointer", color: "#9bbcff" }}
            whileHover={{ opacity: 0.6 }}
            onClick={onSwitch}
          >
            Daftar di sini
          </motion.span>
        </p>
      </motion.div>
    </div>
  );
}
