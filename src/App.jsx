import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import OutletPage from "./pages/OutletPage";
import TransaksiPage from "./pages/TransaksiPage";
import LaporanPage from "./pages/LaporanPage";
import EksporPage from "./pages/EksporPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
  const rawUser = localStorage.getItem("user");
  const token = localStorage.getItem("token");
  const user =
    rawUser && rawUser !== "undefined"
      ? JSON.parse(rawUser)
      : {};

  const [page, setPage] = useState("outlet");
  const [authPage, setAuthPage] = useState("login");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.reload();
  };

  if (!token) {
    return authPage === "login" ? (
      <LoginPage onSwitch={() => setAuthPage("register")} />
    ) : (
      <RegisterPage onSwitch={() => setAuthPage("login")} />
    );
  }

  const renderPage = () => {
    if (user.role === "pemilik") {
      switch (page) {
        case "outlet":
          return <OutletPage />;
        case "laporan":
          return <LaporanPage />;
        case "ekspor":
          return <EksporPage />;
        default:
          return <OutletPage />;
      }
    } else {
      switch (page) {
        case "transaksi":
          return <TransaksiPage />;
        case "laporan":
          return <LaporanPage />;
        case "ekspor":
          return <EksporPage />;
        default:
          return <TransaksiPage />;
      }
    }
  };

  return (
    <div className="d-flex">
      <Sidebar
        role={user.role}
        onNav={setPage}
        active={page}
        onLogout={handleLogout}
      />
      <div
        className="flex-grow-1 p-4"
        style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}
      >
        {renderPage()}
      </div>
    </div>
  );
}
