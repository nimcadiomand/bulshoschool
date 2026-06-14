import { useEffect, useState } from "react";
import { api } from "../api/client";
import type { Exam } from "../types";
import { colors, pageStyles } from "../styles/theme";

export default function ExamResults() {
  const [exams, setExams] = useState<Exam[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getExams()
      .then(setExams)
      .catch(() => alert("Failed to load exam results"))
      .finally(() => setLoading(false));
  }, []);

  const avgScore = exams.length
    ? Math.round(exams.reduce((s, e) => s + e.score, 0) / exams.length)
    : 0;

  if (loading) return <div style={pageStyles.container}>Loading results...</div>;

  return (
    <div style={pageStyles.container}>
      <h1 style={pageStyles.title}>📋 My Exam Results</h1>

      <div style={{ display: "flex", gap: "16px", marginBottom: "24px", flexWrap: "wrap" }}>
        <StatCard label="Total Exams" value={exams.length} color={colors.primary} />
        <StatCard label="Average Score" value={`${avgScore}%`} color={colors.success} />
        <StatCard label="Best Grade" value={bestGrade(exams)} color={colors.warning} />
      </div>

      <table style={pageStyles.table}>
        <thead>
          <tr>
            <th style={pageStyles.th}>#</th>
            <th style={pageStyles.th}>Subject</th>
            <th style={pageStyles.th}>Score</th>
            <th style={pageStyles.th}>Grade</th>
            <th style={pageStyles.th}>Result</th>
            <th style={pageStyles.th}>Date</th>
          </tr>
        </thead>
        <tbody>
          {exams.length === 0 ? (
            <tr><td colSpan={6} style={{ ...pageStyles.td, textAlign: "center", color: colors.textMuted }}>No results yet</td></tr>
          ) : (
            exams.map((e, i) => (
              <tr key={e.id}>
                <td style={pageStyles.td}>{i + 1}</td>
                <td style={{ ...pageStyles.td, fontWeight: 600 }}>{e.subject}</td>
                <td style={pageStyles.td}>{e.score}%</td>
                <td style={{ ...pageStyles.td, fontWeight: 600, color: gradeColor(e.grade) }}>{e.grade}</td>
                <td style={pageStyles.td}>
                  <span style={{
                    padding: "4px 10px", borderRadius: "12px", fontSize: "12px", fontWeight: 600,
                    background: e.score >= 60 ? "#dcfce7" : "#fee2e2",
                    color: e.score >= 60 ? "#166534" : "#991b1b",
                  }}>
                    {e.score >= 60 ? "PASS" : "FAIL"}
                  </span>
                </td>
                <td style={pageStyles.td}>{new Date(e.examDate).toLocaleDateString()}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function StatCard({ label, value, color }: { label: string; value: string | number; color: string }) {
  return (
    <div style={{
      flex: "1", minWidth: "160px", padding: "16px 20px", borderRadius: "10px",
      background: colors.bgCard, border: `1px solid ${colors.border}`,
      borderLeft: `4px solid ${color}`, boxShadow: colors.shadow,
    }}>
      <p style={{ margin: "0 0 4px", fontSize: "13px", color: colors.textMuted }}>{label}</p>
      <p style={{ margin: 0, fontSize: "22px", fontWeight: 700, color: colors.text }}>{value}</p>
    </div>
  );
}

function gradeColor(grade: string): string {
  if (grade === "A") return colors.success;
  if (grade === "B") return colors.primary;
  if (grade === "C") return colors.warning;
  return colors.danger;
}

function bestGrade(exams: Exam[]): string {
  const order = ["A", "B", "C", "D", "F"];
  const grades = exams.map((e) => e.grade);
  for (const g of order) {
    if (grades.includes(g)) return g;
  }
  return "—";
}
