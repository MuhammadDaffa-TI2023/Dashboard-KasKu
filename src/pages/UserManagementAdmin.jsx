import React, { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";

export default function UserManagementAdmin() {
  const [users, setUsers] = useState([]);

  // Load user dari localStorage
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);
  }, []);

  // Hapus user
  const deleteUser = (user_id) => {
    if (!confirm("Yakin ingin menghapus user ini?")) return;

    const updated = users.filter((u) => u.user_id !== user_id);
    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));
  };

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
        <h2 className="fw-bold mb-1" style={{ letterSpacing: "1px" }}>
          👥 Kelola User
        </h2>
        <p style={{ opacity: "0.9" }}>
          Admin dapat melihat dan menghapus user.
        </p>
      </div>

      {/* CARD */}
      <div className="card shadow-lg border-0 rounded-4">
        <div className="card-body">

          {/* TITLE */}
          <h4
            className="fw-semibold text-center mb-4"
            style={{ color: "#3B82F6" }}
          >
            Daftar User Terdaftar
          </h4>

          {/* TABLE */}
          <table className="table table-hover align-middle">
            <thead
              className="text-center"
              style={{
                backgroundColor: "#3B82F6",
                color: "white",
                fontSize: "15px",
              }}
            >
              <tr>
                <th style={{ width: "70px" }}>ID</th>
                <th>Nama</th>
                <th>Email</th>
                <th style={{ width: "120px" }}>Role</th>
                <th style={{ width: "90px" }}>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-4">
                    <div className="text-muted">
                      <strong>Belum ada user terdaftar.</strong>
                    </div>
                  </td>
                </tr>
              ) : (
                users.map((u) => (
                  <tr
                    key={u.user_id}
                    style={{ transition: "0.2s" }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background = "#F0F7FF")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = "white")
                    }
                  >
                    <td className="text-center fw-bold text-secondary">
                      {u.user_id}
                    </td>
                    <td className="fw-semibold">{u.name}</td>
                    <td>{u.email}</td>
                    <td className="text-center text-capitalize">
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

                    <td className="text-center">
                      <button
                        className="btn btn-sm d-flex align-items-center justify-content-center"
                        style={{
                          backgroundColor: "#EF4444",
                          color: "white",
                          borderRadius: "8px",
                          width: "34px",
                          height: "34px",
                        }}
                        onClick={() => deleteUser(u.user_id)}
                      >
                        <Trash2 size={16} />
                      </button>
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
