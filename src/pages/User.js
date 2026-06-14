import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function User() {
  const [username, setUsername] = useState(""); // Waxaan u beddelnay Username maadaama magac kaliya lagu gelayo
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    if (!username || !password) {
      alert("Fadlan buuxi dhammaan meelaha banaan!");
      return;
    }

    // Shuruud lagu hubinayo haddii uu gelayo isticmaalaha "nura"
    if (username.toLowerCase() === "nura") {
      const user = {
        name: "Nura",
        email: "nura@school.com",
        role: "Administrator", // Nura waa maamulaha iskuulka
        phone: "0630000000",
      };

      localStorage.setItem("user", JSON.stringify(user));
      navigate("/"); // Wuxuu u gudbinayaa bogga hore (Dashboard)
    } else {
      // Haddii qof kale uu isku dayo inuu galo
      alert("Isticmaalahan lama yaqaanno! Fadlan isticmaal 'nura'.");
    }
  };

  // STYLES (Dark Mode + Inter Font)
  const styles = {
    container: {
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      backgroundColor: "#0b0826",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
    },
    loginCard: {
      backgroundColor: "#111b47",
      border: "1px solid #9e2d6c", // Border-ka Pink-ga ah
      borderRadius: "12px",
      padding: "40px 30px",
      width: "100%",
      maxWidth: "400px",
      boxShadow: "0 10px 25px rgba(0, 0, 0, 0.3)",
      textAlign: "center",
    },
    title: {
      color: "#1d72f2", // Buluug dhalaalaya
      margin: "0 0 25px 0",
      fontWeight: "600",
      fontSize: "26px",
      letterSpacing: "-0.5px",
    },
    inputGroup: {
      marginBottom: "20px",
      textAlign: "left",
    },
    input: {
      width: "100%",
      padding: "14px 16px",
      borderRadius: "8px",
      border: "1px solid #9e2d6c",
      backgroundColor: "transparent",
      color: "#e2e8f0",
      fontSize: "15px",
      outline: "none",
      fontFamily: "inherit",
      boxSizing: "border-box",
    },
    btnPrimary: {
      width: "100%",
      padding: "14px",
      backgroundColor: "#00c993", // Badhanka Cagaarka ah
      color: "white",
      border: "none",
      borderRadius: "8px",
      fontWeight: "600",
      fontSize: "16px",
      cursor: "pointer",
      fontFamily: "inherit",
      marginTop: "10px",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.loginCard}>
        <h1 style={styles.title}>🔐 School Login</h1>

        {/* USERNAME INPUT */}
        <div style={styles.inputGroup}>
          <input
            type="text"
            placeholder="Username (e.g., nura)"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={styles.input}
          />
        </div>

        {/* PASSWORD INPUT */}
        <div style={styles.inputGroup}>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />
        </div>

        {/* LOGIN BUTTON */}
        <button onClick={handleLogin} style={styles.btnPrimary}>
          Sign In as Nura
        </button>
      </div>
    </div>
  );
}