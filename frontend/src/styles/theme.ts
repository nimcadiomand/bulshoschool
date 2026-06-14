import type { CSSProperties } from "react";

export const colors = {
  bg: "#f8fafc",
  bgCard: "#ffffff",
  bgSidebar: "#ffffff",
  text: "#1e293b",
  textMuted: "#64748b",
  textLight: "#94a3b8",
  border: "#e2e8f0",
  borderInput: "#cbd5e1",
  primary: "#2563eb",
  primaryHover: "#1d4ed8",
  success: "#10b981",
  danger: "#ef4444",
  warning: "#f59e0b",
  shadow: "0 1px 3px rgba(0,0,0,0.08)",
};

export const pageStyles = {
  container: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    padding: "30px",
    maxWidth: "1200px",
    margin: "0 auto",
    backgroundColor: colors.bg,
    color: colors.text,
    minHeight: "100vh",
  } as CSSProperties,

  title: {
    color: colors.primary,
    marginBottom: "25px",
    fontWeight: 600,
    fontSize: "24px",
    letterSpacing: "-0.5px",
  } as CSSProperties,

  formRow: {
    display: "flex",
    gap: "15px",
    marginBottom: "25px",
    flexWrap: "wrap",
    alignItems: "center",
  } as CSSProperties,

  input: {
    padding: "12px 16px",
    borderRadius: "8px",
    border: `1px solid ${colors.borderInput}`,
    backgroundColor: colors.bgCard,
    color: colors.text,
    fontSize: "15px",
    outline: "none",
    flex: "1",
    minWidth: "150px",
    fontFamily: "inherit",
  } as CSSProperties,

  select: {
    padding: "12px 16px",
    borderRadius: "8px",
    border: `1px solid ${colors.borderInput}`,
    backgroundColor: colors.bgCard,
    color: colors.text,
    fontSize: "15px",
    cursor: "pointer",
    outline: "none",
    minWidth: "110px",
    fontFamily: "inherit",
  } as CSSProperties,

  searchInput: {
    padding: "12px 16px",
    borderRadius: "8px",
    border: `1px solid ${colors.borderInput}`,
    backgroundColor: colors.bgCard,
    color: colors.text,
    fontSize: "15px",
    width: "100%",
    maxWidth: "450px",
    marginBottom: "25px",
    outline: "none",
    fontFamily: "inherit",
  } as CSSProperties,

  btnPrimary: (isEdit = false) => ({
    padding: "12px 24px",
    backgroundColor: isEdit ? colors.primary : colors.success,
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontWeight: 500,
    fontSize: "15px",
    cursor: "pointer",
    fontFamily: "inherit",
  }) as CSSProperties,

  table: {
    width: "100%",
    borderCollapse: "collapse" as const,
    backgroundColor: colors.bgCard,
    borderRadius: "8px",
    overflow: "hidden",
    boxShadow: colors.shadow,
  } as CSSProperties,

  th: {
    backgroundColor: "#f1f5f9",
    color: colors.textMuted,
    padding: "15px",
    textAlign: "left" as const,
    fontWeight: 600,
    fontSize: "14px",
    borderBottom: `1px solid ${colors.border}`,
  } as CSSProperties,

  td: {
    padding: "15px",
    borderBottom: `1px solid ${colors.border}`,
    fontSize: "15px",
    color: colors.text,
    backgroundColor: colors.bgCard,
  } as CSSProperties,

  btnAction: {
    padding: "8px 14px",
    borderRadius: "6px",
    border: `1px solid ${colors.border}`,
    backgroundColor: colors.bgCard,
    color: colors.text,
    cursor: "pointer",
    marginRight: "8px",
    fontSize: "13px",
    fontWeight: 500,
  } as CSSProperties,

  btnDelete: {
    padding: "8px 14px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: colors.danger,
    color: "white",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: 500,
  } as CSSProperties,

  card: {
    marginTop: "30px",
    backgroundColor: colors.bgCard,
    border: `1px solid ${colors.border}`,
    borderRadius: "12px",
    padding: "25px",
    boxShadow: colors.shadow,
  } as CSSProperties,
};
