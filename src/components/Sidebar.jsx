import React from "react";
import {
  House,
  ShoppingCart,
  BarChart,
  LogOut,
  Store,
  Users,
  Tags
} from "lucide-react";
import { motion } from "framer-motion";

export default function Sidebar({ onNav, active, onLogout, role }) {
  const adminMenus = [
    { key: "dashboardAdmin", label: "Dashboard", icon: <House size={18} /> },
    { key: "users", label: "Kelola User", icon: <Users size={18} /> },
  ];

  const userMenus = [
    { key: "transaksi", label: "Transactions", icon: <ShoppingCart size={18} /> },
    { key: "outlet", label: "Outlets", icon: <Store size={18} /> },
    { key: "categories", label: "Categories", icon: <Tags size={18} /> },
    { key: "laporan", label: "Reports", icon: <BarChart size={18} /> },
  ];

  const menus = role === "admin" ? adminMenus : userMenus;

  return (
    <motion.div
      initial={{ x: -50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="d-flex flex-column text-light vh-100 p-3"
      style={{
        width: "240px",
        background: "#1B1E32",
        borderRight: "2px solid rgba(0, 150, 255, 0.35)",
        boxShadow: "4px 0 20px rgba(0, 150, 255, 0.15)",
      }}
    >
   <h4
  className="text-center mb-4 fw-bold"
  style={{
    letterSpacing: "1px",
    color: "#9ccfff",
    textShadow: "0 0 10px rgba(0,150,255,0.5)",
  }}
>
  {role === "admin" ? "Dashboard Admin" : "Dashboard User"}
</h4>


      {menus.map((m) => (
        <motion.button
          key={m.key}
          onClick={() => onNav(m.key)}
          whileHover={{
            scale: 1.04,
            boxShadow: "0 0 12px rgba(0,150,255,0.6)",
          }}
          whileTap={{ scale: 0.96 }}
          className="btn text-start mb-2 d-flex align-items-center w-100"
          style={{
            padding: "10px 12px",
            borderRadius: "10px",
            background:
              active === m.key
                ? "linear-gradient(90deg, #007BFF, #00A8FF)"
                : "#24263D",
            border:
              active === m.key
                ? "1px solid rgba(255,255,255,0.3)"
                : "1px solid rgba(255,255,255,0.1)",
            color: "white",
            fontWeight: active === m.key ? "600" : "400",
            transition: "0.2s",
          }}
        >
          {m.icon}
          <span className="ms-2">{m.label}</span>
        </motion.button>
      ))}

      <div className="mt-auto">
        <hr className="border-secondary" />

        <motion.button
          whileHover={{
            scale: 1.04,
            boxShadow: "0 0 12px rgba(255,50,50,0.6)",
          }}
          whileTap={{ scale: 0.95 }}
          className="btn w-100 d-flex align-items-center justify-content-center"
          onClick={onLogout}
          style={{
            background: "linear-gradient(90deg, #D9534F, #C9302C)",
            border: "none",
            borderRadius: "10px",
            padding: "10px 0",
            fontWeight: "600",
          }}
        >
          <LogOut size={16} />
          <span className="ms-2">Logout</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
