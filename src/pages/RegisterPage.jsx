import React, { useState } from "react";
import { registerUser } from "../api";

export default function RegisterPage({ onSwitch }) {
  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    role: "kasir",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (form.password !== form.confirmPassword) {
      setError("Password dan konfirmasi tidak cocok!");
      return;
    }

    try {
      // Proses register (mock API)
      const user = registerUser({
        email: form.email,
        password: form.password,
        role: form.role,
      });

      setSuccess("Pendaftaran berhasil! Silakan login...");
      setTimeout(() => {
        if (typeof onSwitch === "function") onSwitch(); // balik ke login page
      }, 1200);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card p-4 shadow" style={{ width: "350px" }}>
        <h4 className="text-center mb-3">📝 Register Akun</h4>

        {error && <div className="alert alert-danger py-2">{error}</div>}
        {success && <div className="alert alert-success py-2">{success}</div>}

        <form onSubmit={handleRegister}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Konfirmasi Password</label>
            <input
              type="password"
              className="form-control"
              value={form.confirmPassword}
              onChange={(e) =>
                setForm({ ...form, confirmPassword: e.target.value })
              }
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Role</label>
            <select
              className="form-select"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
              <option value="kasir">Kasir</option>
              <option value="pemilik">Pemilik</option>
            </select>
          </div>

          <button type="submit" className="btn btn-success w-100">
            Daftar
          </button>
        </form>

        <hr className="my-3" />

        <p className="text-center text-muted mb-0" style={{ fontSize: 14 }}>
          Sudah punya akun?{" "}
          <a
            href="#"
            className="text-decoration-none"
            onClick={(e) => {
              e.preventDefault();
              if (typeof onSwitch === "function") onSwitch();
            }}
          >
            Login di sini
          </a>
        </p>
      </div>
    </div>
  );
}
