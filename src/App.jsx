import React, { useState } from "react";
import Sidebar from "./components/Sidebar";

import OutletPage from "./pages/OutletPage";
import TransaksiPage from "./pages/TransaksiPage";
import LaporanPage from "./pages/LaporanPage";
import CategoriesPage from "./pages/CategoriesPage";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

import UserManagementAdmin from "./pages/UserManagementAdmin";
import DashboardAdmin from "./pages/DashboardAdmin";

import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
  const rawUser = localStorage.getItem("user");
  const token = localStorage.getItem("token");

  const user =
    rawUser && rawUser !== "undefined" ? JSON.parse(rawUser) : {};

  const defaultPage =
    user.role === "admin" ? "dashboardAdmin" : "transaksi";

  const [page, setPage] = useState(defaultPage);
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
    if (user.role === "admin") {
      switch (page) {
        case "dashboardAdmin":
          return <DashboardAdmin />;
        case "users":
          return <UserManagementAdmin />;
        default:
          return <DashboardAdmin />;
      }
    }

    // USER ROUTING tanpa EksporPage
    switch (page) {
      case "transaksi":
        return <TransaksiPage />;
      case "outlet":
        return <OutletPage />;
      case "categories":
        return <CategoriesPage />;
      case "laporan":
        return <LaporanPage />;
      default:
        return <TransaksiPage />;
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
