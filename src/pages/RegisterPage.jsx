import React, { useState } from "react";
import { registerUser } from "../api";
import { motion } from "framer-motion";

export default function RegisterPage({ onSwitch }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "user",
  });

  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleTilt = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const rotateX = (e.clientY - rect.top - rect.height / 2) / 20;
    const rotateY = -(e.clientX - rect.left - rect.width / 2) / 20;
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (form.password !== form.confirmPassword) {
      setError("Password dan konfirmasi tidak cocok!");
      return;
    }

    try {
      await registerUser({
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
      });

      setSuccess("Pendaftaran berhasil! Silakan login...");

      setTimeout(() => {
        if (typeof onSwitch === "function") onSwitch();
      }, 1200);
    } catch (err) {
      setError(err.message || "Gagal registrasi");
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
        }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        onMouseMove={handleTilt}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      >
        <h3 className="text-center mb-3 fw-bold">📝 Register Akun</h3>

        {error && <div className="alert alert-danger py-2">{error}</div>}
        {success && <div className="alert alert-success py-2">{success}</div>}

        <form onSubmit={handleRegister}>
          {/* NAME */}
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

          {/* EMAIL */}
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

          {/* PASSWORD */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              style={{
                background: "#1F2033",
                border: "1px solid #444",
                color: "white",
              }}
              required
            />
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="mb-3">
            <label className="form-label">Konfirmasi Password</label>
            <input
              type="password"
              className="form-control"
              value={form.confirmPassword}
              onChange={(e) =>
                setForm({ ...form, confirmPassword: e.target.value })
              }
              style={{
                background: "#1F2033",
                border: "1px solid #444",
                color: "white",
              }}
              required
            />
          </div>

          {/* ROLE */}
          <div className="mb-3">
            <label className="form-label">Role</label>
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
            transition={{ duration: 0.15 }}
          >
            Daftar
          </motion.button>
        </form>

        <p className="text-center mt-3" style={{ fontSize: 14 }}>
          Sudah punya akun?{" "}
          <motion.span
            style={{ cursor: "pointer", color: "#9bbcff" }}
            whileHover={{ opacity: 0.6 }}
            onClick={onSwitch}
          >
            Login di sini
          </motion.span>
        </p>
      </motion.div>
    </div>
  );
}
