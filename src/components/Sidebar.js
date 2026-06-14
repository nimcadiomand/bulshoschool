import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    // Confirm before logging out of the system
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("user");
      navigate("/login");
    }
  };

  // Link styling system (Active and Normal)
  const linkStyle = ({ isActive }) => ({
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px 16px",
    color: isActive ? "#ffffff" : "#94a3b8",
    textDecoration: "none",
    background: isActive
      ? "linear-gradient(90deg, #4f46e5 0%, #3b82f6 100%)"
      : "transparent",
    borderRadius: "8px",
    marginBottom: "6px",
    fontSize: "14px",
    fontWeight: isActive ? "600" : "500",
    transition: "all 0.3s ease",
  });

  return (
    <div
      style={{
        width: "260px",
        height: "100vh",
        background: "#1e293b",
        color: "#ffffff",
        padding: "24px 16px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        boxShadow: "4px 0 10px rgba(0, 0, 0, 0.05)",
        fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
      }}
    >
      {/* LOGO / TITLE */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginBottom: "30px",
          paddingLeft: "8px",
        }}
      >
        <span style={{ fontSize: "24px" }}>🏫</span>
        <h2
          style={{
            fontSize: "18px",
            fontWeight: "700",
            letterSpacing: "0.5px",
            margin: 0,
            color: "#f8fafc",
          }}
        >
          Admin Panel
        </h2>
      </div>

      {/* NAVIGATION LINKS */}
      <div style={{ flex: 1, overflowY: "auto", paddingRight: "4px" }}>
        <style>{`
          a:hover {
            color: #ffffff !important;
            background-color: rgba(255, 255, 255, 0.05) !important;
          }
          a:active { transform: scale(0.98); }
          div::-webkit-scrollbar { width: 0px; }
        `}</style>

        <NavLink to="/" style={linkStyle}>
          <span>📊</span> Dashboard
        </NavLink>

        <NavLink to="/students" style={linkStyle}>
          <span>🎓</span> Students
        </NavLink>

        <NavLink to="/teachers" style={linkStyle}>
          <span>👨‍🏫</span> Teachers
        </NavLink>

        <NavLink to="/subjects" style={linkStyle}>
          <span>📚</span> Subjects
        </NavLink>

        <NavLink to="/classes" style={linkStyle}>
          <span>🏫</span> Classes
        </NavLink>

        <NavLink to="/attendance" style={linkStyle}>
          <span>📅</span> Attendance
        </NavLink>

        <NavLink to="/exams" style={linkStyle}>
          <span>📝</span> Exams
        </NavLink>

        <NavLink to="/fees" style={linkStyle}>
          <span>💰</span> Fees
        </NavLink>

        <NavLink to="/reports" style={linkStyle}>
          <span>📈</span> Reports
        </NavLink>

        <NavLink to="/user" style={linkStyle}>
          <span>👤</span> User
        </NavLink>
      </div>

      {/* LOGOUT BUTTON */}
      <div
        style={{
          marginTop: "auto",
          paddingTop: "20px",
          borderTop: "1px solid #334155",
        }}
      >
        <button
          onClick={logout}
          style={{
            width: "100%",
            padding: "12px",
            background: "rgba(239, 68, 68, 0.1)",
            color: "#ef4444",
            border: "1px solid rgba(239, 68, 68, 0.2)",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#ef4444";
            e.currentTarget.style.color = "#ffffff";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background =
              "rgba(239, 68, 68, 0.1)";
            e.currentTarget.style.color = "#ef4444";
          }}
        >
          <span>🚪</span> Logout
        </button>
      </div>
    </div>
  );
}