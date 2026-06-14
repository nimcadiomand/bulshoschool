import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { setAuth } from "../lib/auth";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!username || !password) {
      alert("Enter username and password");
      return;
    }
    setLoading(true);
    try {
      const { token, user } = await api.login(username, password);
      setAuth(token, user);
      navigate("/");
    } catch {
      alert("❌ Wrong username or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        <div style={styles.left}>
          <h1 style={styles.heading}>BULSHO<br />SCHOOL</h1>
          <p style={styles.text}>
            Welcome to Smart School System.
            <br />
            Login with your role credentials.
          </p>
          <div style={styles.hint}>
            <p><b>Admin:</b> admin / 1234</p>
            <p><b>Teacher:</b> mohamed / 1234</p>
            <p><b>Student:</b> ahmed / 1234</p>
          </div>
        </div>

        <div style={styles.right}>
          <div style={styles.form}>
            <h2 style={styles.title}>Login</h2>
            <input
              type="text"
              placeholder="Username"
              style={styles.input}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            />
            <input
              type="password"
              placeholder="Password"
              style={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            />
            <button style={styles.button} onClick={handleLogin} disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: { height: "100vh", background: "#f8fafc", display: "flex", justifyContent: "center", alignItems: "center" },
  wrapper: { width: "1000px", height: "550px", display: "flex", border: "1px solid #e2e8f0", boxShadow: "0 4px 24px rgba(0,0,0,0.08)", borderRadius: "16px", overflow: "hidden", background: "#ffffff" },
  left: { width: "40%", background: "linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)", color: "#fff", clipPath: "polygon(0 0,100% 0,70% 100%,0 100%)", display: "flex", flexDirection: "column", justifyContent: "center", padding: "40px" },
  heading: { fontSize: "48px", fontWeight: "bold", lineHeight: "1.1", marginBottom: "24px" },
  text: { fontSize: "18px", lineHeight: "1.7", marginBottom: "24px" },
  hint: { fontSize: "13px", lineHeight: "1.8", opacity: 0.9, background: "rgba(255,255,255,0.15)", padding: "12px", borderRadius: "8px" },
  right: { width: "60%", background: "#ffffff", display: "flex", justifyContent: "center", alignItems: "center" },
  form: { width: "80%" },
  title: { color: "#1e293b", fontSize: "36px", marginBottom: "32px" },
  input: { width: "100%", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "15px 12px", marginBottom: "20px", color: "#1e293b", fontSize: "16px", outline: "none", boxSizing: "border-box" },
  button: { width: "100%", padding: "16px", borderRadius: "8px", border: "none", background: "#2563eb", color: "#fff", fontSize: "18px", cursor: "pointer", boxShadow: "0 4px 12px rgba(37,99,235,0.3)" },
};
