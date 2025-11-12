import React from "react";
import { House, ShoppingCart, BarChart, Download, LogOut, Store } from "lucide-react";

export default function Sidebar({ onNav, active, onLogout, role }) {
  // 🔹 Menu Pemilik
  const pemilikMenus = [
    { key: "outlet", label: "Kelola Outlet", icon: <Store size={18} /> },
    { key: "laporan", label: "Laporan", icon: <BarChart size={18} /> },
    { key: "ekspor", label: "Ekspor Data", icon: <Download size={18} /> },
  ];

  // 🔹 Menu Kasir
  const kasirMenus = [
    { key: "transaksi", label: "Input Transaksi", icon: <ShoppingCart size={18} /> },
    { key: "laporan", label: "Laporan Arus Kas", icon: <BarChart size={18} /> },
    { key: "ekspor", label: "Ekspor Data", icon: <Download size={18} /> },
  ];

  const menus = role === "pemilik" ? pemilikMenus : kasirMenus;

  return (
    <div
      className="d-flex flex-column bg-dark text-light vh-100 p-3"
      style={{ width: "220px" }}
    >
      <h4 className="text-center mb-4">
        💼 {role === "pemilik" ? "Pemilik Panel" : "Kasir KasKu"}
      </h4>

      {menus.map((m) => (
        <button
          key={m.key}
          onClick={() => onNav(m.key)}
          className={`btn text-start mb-2 ${
            active === m.key ? "btn-primary" : "btn-outline-light"
          }`}
        >
          {m.icon} <span className="ms-2">{m.label}</span>
        </button>
      ))}

      <div className="mt-auto">
        <hr className="border-secondary" />
        <button className="btn btn-danger w-100" onClick={onLogout}>
          <LogOut size={16} /> <span className="ms-2">Logout</span>
        </button>
      </div>
    </div>
  );
}
