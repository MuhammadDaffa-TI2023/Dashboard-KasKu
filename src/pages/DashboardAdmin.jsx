import React, { useEffect, useState } from "react";

export default function DashboardAdmin() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(savedUsers);
  }, []);

  return (
    <div className="container mt-4">

      {/* HEADER */}
      <div
        className="text-center p-4 rounded-4 shadow-sm mb-4"
        style={{
          background: "linear-gradient(90deg, #3B82F6, #60A5FA)",
          color: "white",
        }}
      >
        <h2 className="fw-bold mb-1" style={{ letterSpacing: "1px", fontSize: "28px" }}>
          📊 Dashboard Admin
        </h2>
        <p className="mb-0" style={{ opacity: "0.9" }}>
          Lihat dan kelola semua user terdaftar.
        </p>
      </div>

      {/* CARD */}
      <div
        className="card border-0 shadow-lg rounded-4"
        style={{ overflow: "hidden" }}
      >
        <div className="card-body">

          {/* TITLE */}
          <h4
            className="fw-semibold text-center mb-4"
            style={{ color: "#3B82F6" }}
          >
            👥 Daftar User Terdaftar
          </h4>

          {/* TABLE */}
          <table className="table table-hover align-middle">
            <thead
              style={{
                backgroundColor: "#3B82F6",
                color: "white",
                fontSize: "15px",
              }}
              className="text-center"
            >
              <tr>
                <th style={{ width: "60px" }}>#</th>
                <th>Nama</th>
                <th>Email</th>
                <th style={{ width: "160px" }}>Role</th>
              </tr>
            </thead>

            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center py-4">
                    <div className="text-muted">
                      <strong>Belum ada user terdaftar.</strong>
                      <br />
                      Mulai tambahkan user melalui halaman registrasi.
                    </div>
                  </td>
                </tr>
              ) : (
                users.map((u, i) => (
                  <tr
                    key={i}
                    style={{
                      transition: "0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#F3F7FF")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "white")}
                  >
                    <td className="text-center fw-bold text-secondary">{i + 1}</td>
                    <td className="fw-semibold">{u.name}</td>
                    <td>{u.email}</td>
                    <td className="text-center">
                      <span
                        className="badge rounded-pill px-3 py-2"
                        style={{
                          backgroundColor: "#E0EFFE",
                          color: "#1E3A8A",
                          fontWeight: "600",
                          fontSize: "13px",
                        }}
                      >
                        {u.role}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

        </div>
      </div>
    </div>
  );
}
