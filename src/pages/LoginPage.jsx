import React, { useState } from "react";
import { loginUser } from "../api";

export default function LoginPage({ onSwitch }) {
  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "kasir",
  });
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      //Logim
      const mockUser = {
        email: form.email,
        role: form.role,
        token: "mock-token-" + form.role,
      };

      // Simpan ke localStorage
      localStorage.setItem("token", mockUser.token);
      localStorage.setItem("user", JSON.stringify(mockUser));

      // Reload ke dashboard
      window.location.reload();
    } catch (err) {
      setError("Login gagal: " + err.message);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card p-4 shadow" style={{ width: "350px" }}>
        <h4 className="text-center mb-3"> Login</h4>
        {error && <div className="alert alert-danger py-2">{error}</div>}

        <form onSubmit={handleLogin}>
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

          {/* 🔹 Tambah pilihan role */}
          <div className="mb-3">
            <label className="form-label">Login Sebagai</label>
            <select
              className="form-select"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
              <option value="pemilik">Pemilik</option>
              <option value="kasir">Kasir</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>

        <p className="text-center text-muted mb-0" style={{ fontSize: 14 }}>
          Belum punya akun?{" "}
          <a
            href="#"
            className="text-decoration-none"
            onClick={(e) => {
              e.preventDefault();
              if (typeof onSwitch === "function") onSwitch();
            }}
          >
            Daftar di sini
          </a>
        </p>
      </div>
    </div>
  );
}
