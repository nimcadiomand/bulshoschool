import { NavLink, useNavigate } from "react-router-dom";
import { colors } from "../styles/theme";
import { clearAuth, getUser } from "../lib/auth";
import type { Role } from "../types";

const NAV_ITEMS: { to: string; label: string; icon: string; roles: Role[] }[] = [
  { to: "/", label: "Dashboard", icon: "📊", roles: ["ADMIN", "TEACHER", "STUDENT"] },
  { to: "/students", label: "Students", icon: "🎓", roles: ["ADMIN", "TEACHER"] },
  { to: "/teachers", label: "Teachers", icon: "👨‍🏫", roles: ["ADMIN"] },
  { to: "/subjects", label: "Subjects", icon: "📚", roles: ["ADMIN", "TEACHER"] },
  { to: "/classes", label: "Classes", icon: "🏫", roles: ["ADMIN", "TEACHER", "STUDENT"] },
  { to: "/attendance", label: "Attendance", icon: "📅", roles: ["ADMIN"] },
  { to: "/exams", label: "Exams", icon: "📝", roles: ["ADMIN", "TEACHER", "STUDENT"] },
  { to: "/exam-results", label: "Exam Results", icon: "📋", roles: ["STUDENT"] },
  { to: "/fees", label: "Fees", icon: "💰", roles: ["ADMIN"] },
  { to: "/reports", label: "Reports", icon: "📈", roles: ["ADMIN"] },
];

const ROLE_LABELS: Record<Role, string> = {
  ADMIN: "Administrator",
  TEACHER: "Teacher",
  STUDENT: "Student",
};

export default function Sidebar() {
  const navigate = useNavigate();
  const user = getUser();

  const logout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      clearAuth();
      navigate("/login");
    }
  };

  const linkStyle = ({ isActive }: { isActive: boolean }) => ({
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px 16px",
    color: isActive ? "#ffffff" : colors.textMuted,
    textDecoration: "none",
    background: isActive
      ? `linear-gradient(90deg, ${colors.primary} 0%, ${colors.primaryHover} 100%)`
      : "transparent",
    borderRadius: "8px",
    marginBottom: "6px",
    fontSize: "14px",
    fontWeight: isActive ? 600 : 500,
    transition: "all 0.3s ease",
  });

  const visibleItems = NAV_ITEMS.filter(
    (item) => user && item.roles.includes(user.role)
  );

  return (
    <div
      style={{
        width: "260px",
        height: "100vh",
        background: colors.bgSidebar,
        color: colors.text,
        padding: "24px 16px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        borderRight: `1px solid ${colors.border}`,
        boxShadow: "2px 0 8px rgba(0,0,0,0.04)",
        fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px", paddingLeft: "8px" }}>
        <span style={{ fontSize: "24px" }}>🏫</span>
        <h2 style={{ fontSize: "18px", fontWeight: 700, margin: 0, color: colors.text }}>BulshoSchool</h2>
      </div>

      {user && (
        <div style={{ padding: "12px", marginBottom: "16px", background: "#f1f5f9", borderRadius: "8px", fontSize: "13px" }}>
          <p style={{ margin: "0 0 4px", fontWeight: 600, color: colors.text }}>{user.name}</p>
          <p style={{ margin: 0, color: colors.textMuted }}>{ROLE_LABELS[user.role]}</p>
        </div>
      )}

      <div style={{ flex: 1, overflowY: "auto", paddingRight: "4px" }}>
        <style>{`
          a:hover { color: ${colors.primary} !important; background-color: #f1f5f9 !important; }
          div::-webkit-scrollbar { width: 0px; }
        `}</style>
        {visibleItems.map((item) => (
          <NavLink key={item.to} to={item.to} style={linkStyle} end={item.to === "/"}>
            <span>{item.icon}</span> {item.label}
          </NavLink>
        ))}
      </div>

      <div style={{ marginTop: "auto", paddingTop: "20px", borderTop: `1px solid ${colors.border}` }}>
        <button
          onClick={logout}
          style={{
            width: "100%", padding: "12px", background: "#fef2f2", color: colors.danger,
            border: "1px solid #fecaca", borderRadius: "8px", cursor: "pointer",
            fontWeight: 600, fontSize: "14px", display: "flex", alignItems: "center",
            justifyContent: "center", gap: "10px",
          }}
        >
          <span>🚪</span> Logout
        </button>
      </div>
    </div>
  );
}
