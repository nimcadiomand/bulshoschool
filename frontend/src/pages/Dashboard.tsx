import { useEffect, useState } from "react";
import { api } from "../api/client";
import type { DashboardStats } from "../types";
import { getUser } from "../lib/auth";
import { colors as theme } from "../styles/theme";

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const user = getUser();

  useEffect(() => {
    api.getDashboard()
      .then(setStats)
      .catch(() => alert("Failed to load dashboard. Is the backend running?"))
      .finally(() => setLoading(false));
  }, []);

  const styles = {
    container: { fontFamily: "'Inter', sans-serif", padding: "30px", maxWidth: "1200px", margin: "0 auto", backgroundColor: theme.bg, color: theme.text, minHeight: "100vh" },
    title: { color: theme.primary, marginBottom: "8px", fontWeight: "600" as const, fontSize: "24px" },
    subtitle: { color: theme.textMuted, marginBottom: "25px", fontSize: "15px" },
    cardRow: { display: "flex", gap: "16px", flexWrap: "wrap" as const, marginBottom: "28px" },
    section: { backgroundColor: theme.bgCard, border: `1px solid ${theme.border}`, borderRadius: "12px", padding: "24px", boxShadow: theme.shadow, marginBottom: "20px" },
    sectionTitle: { margin: "0 0 16px", fontSize: "16px", fontWeight: 600, color: theme.text },
    grid2: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" },
  };

  if (loading) return <div style={styles.container}>Loading dashboard...</div>;
  if (!stats) return null;

  const roleLabel = user?.role === "ADMIN" ? "Administrator" : user?.role === "TEACHER" ? "Teacher" : "Student";

  if (user?.role === "ADMIN") {
    const maxClassCount = Math.max(...(stats.studentsByClass?.map((c) => c.count) ?? [1]), 1);
    const maxGradeCount = Math.max(...(stats.gradeBreakdown?.map((g) => g.count) ?? [1]), 1);

    return (
      <div style={styles.container}>
        <h1 style={styles.title}>📊 Admin Dashboard</h1>
        <p style={styles.subtitle}>Welcome, {user?.name} — {roleLabel}</p>

        <div style={styles.cardRow}>
          <Card title="Total Students" value={stats.students} color={theme.primary} />
          <Card title="Total Teachers" value={stats.teachers} color={theme.success} />
          <Card title="Total Classes" value={stats.classes} color={theme.warning} />
          <Card title="Total Subjects" value={stats.subjects} color="#8b5cf6" />
          <Card title="Total Exams" value={stats.exams ?? 0} color="#ec4899" />
          <Card title="System Users" value={stats.users ?? 0} color="#06b6d4" />
        </div>

        <div style={styles.cardRow}>
          <Card title="Average Score" value={`${stats.avgScore ?? 0}%`} color={theme.primary} isText />
          <Card title="Pass Rate" value={`${stats.passRate ?? 0}%`} color={theme.success} isText />
        </div>

        <div style={styles.grid2}>
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>📈 Students by Class</h3>
            <div style={{ display: "flex", alignItems: "flex-end", gap: "10px", height: "160px" }}>
              {stats.studentsByClass?.map((c) => (
                <div key={c.class} style={{ flex: 1, textAlign: "center" }}>
                  <div style={{
                    height: `${(c.count / maxClassCount) * 130}px`,
                    background: `linear-gradient(180deg, ${theme.primary} 0%, #93c5fd 100%)`,
                    borderRadius: "4px 4px 0 0", minHeight: "8px",
                  }} />
                  <p style={{ margin: "6px 0 0", fontSize: "11px", color: theme.textMuted }}>{c.class.replace("Grade ", "G")}</p>
                  <p style={{ margin: 0, fontSize: "13px", fontWeight: 600 }}>{c.count}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>🎯 Grade Distribution</h3>
            <div style={{ display: "flex", alignItems: "flex-end", gap: "12px", height: "160px" }}>
              {stats.gradeBreakdown?.map((g) => (
                <div key={g.grade} style={{ flex: 1, textAlign: "center" }}>
                  <div style={{
                    height: `${(g.count / maxGradeCount) * 130}px`,
                    background: gradeColor(g.grade),
                    borderRadius: "4px 4px 0 0", minHeight: g.count ? "8px" : "2px",
                  }} />
                  <p style={{ margin: "6px 0 0", fontSize: "13px", fontWeight: 600 }}>{g.grade}</p>
                  <p style={{ margin: 0, fontSize: "12px", color: theme.textMuted }}>{g.count}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>📝 Recent Exam Results</h3>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${theme.border}` }}>
                {["Student", "Class", "Subject", "Score", "Grade"].map((h) => (
                  <th key={h} style={{ padding: "10px 12px", textAlign: "left", fontSize: "13px", color: theme.textMuted, fontWeight: 600 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {stats.recentExams?.length === 0 ? (
                <tr><td colSpan={5} style={{ padding: "16px", color: theme.textMuted, textAlign: "center" }}>No exams yet</td></tr>
              ) : (
                stats.recentExams?.map((e, i) => (
                  <tr key={i} style={{ borderBottom: `1px solid ${theme.border}` }}>
                    <td style={{ padding: "10px 12px", fontWeight: 500 }}>{e.studentName}</td>
                    <td style={{ padding: "10px 12px" }}>{e.studentClass}</td>
                    <td style={{ padding: "10px 12px" }}>{e.subject}</td>
                    <td style={{ padding: "10px 12px", fontWeight: 600 }}>{e.score}%</td>
                    <td style={{ padding: "10px 12px", fontWeight: 600, color: gradeColor(e.grade) }}>{e.grade}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📊 Dashboard</h1>
      <p style={styles.subtitle}>Welcome, {user?.name} — {roleLabel}</p>

      {user?.role === "STUDENT" ? (
        <div style={styles.cardRow}>
          <Card title="My Class" value={stats.studentClass || "—"} color={theme.primary} isText />
          <Card title="Total Exams" value={stats.examCount ?? 0} color={theme.success} />
          <Card title="Average Score" value={`${stats.avgScore ?? 0}%`} color={theme.warning} isText />
        </div>
      ) : (
        <div style={styles.cardRow}>
          <Card title="My Students" value={stats.students} color={theme.primary} />
          <Card title="My Subjects" value={stats.subjects} color={theme.success} />
          <Card title="My Classes" value={stats.classes} color={theme.warning} />
        </div>
      )}
    </div>
  );
}

function Card({ title, value, color, isText }: { title: string; value: number | string; color: string; isText?: boolean }) {
  return (
    <div style={{
      flex: "1", minWidth: "160px", padding: "18px", borderRadius: "10px",
      backgroundColor: theme.bgCard, border: `1px solid ${theme.border}`,
      borderLeft: `5px solid ${color}`, boxShadow: theme.shadow,
    }}>
      <h5 style={{ color: theme.textMuted, margin: "0 0 8px 0", fontSize: "13px" }}>{title}</h5>
      <h2 style={{ color: theme.text, margin: 0, fontSize: isText ? "20px" : "26px", fontWeight: "600" }}>{value}</h2>
    </div>
  );
}

function gradeColor(grade: string): string {
  if (grade === "A") return theme.success;
  if (grade === "B") return theme.primary;
  if (grade === "C") return theme.warning;
  return theme.danger;
}
