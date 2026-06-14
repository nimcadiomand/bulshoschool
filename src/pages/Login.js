import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [showForgot, setShowForgot] = useState(false);
  const [resetEmail, setResetEmail] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    if (username === "admin" && password === "1234") {
      localStorage.setItem(
        "user",
        JSON.stringify({
          name: "Admin",
          role: "Admin",
        })
      );

      navigate("/");
    } else {
      alert("❌ Wrong username or password");
    }
  };

  const handleReset = () => {
    if (!resetEmail) {
      alert("Enter email first");
      return;
    }

    alert(`📩 Reset link sent to: ${resetEmail}`);
    setShowForgot(false);
    setResetEmail("");
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        {/* LEFT SIDE */}
        <div style={styles.left}>
          <h1 style={styles.heading}>
            JOIN WITH
            <br />
            US?
          </h1>

          <p style={styles.text}>
            Welcome to School System.
            <br />
            Login with your credentials to
            <br />
            access the dashboard.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div style={styles.right}>
          <div style={styles.form}>
            <h2 style={styles.title}>Login</h2>

            <input
              type="text"
              placeholder="Username"
              style={styles.input}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              style={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              style={styles.button}
              onClick={handleLogin}
            >
              Login
            </button>

            <p
              style={styles.forgot}
              onClick={() => setShowForgot(true)}
            >
              Forgot Password?
            </p>
          </div>
        </div>
      </div>

      {showForgot && (
        <div style={styles.modalBg}>
          <div style={styles.modal}>
            <h3>Reset Password</h3>

            <input
              type="email"
              placeholder="Enter your email"
              style={styles.modalInput}
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
            />

            <button
              style={styles.button}
              onClick={handleReset}
            >
              Send Reset Link
            </button>

            <button
              style={styles.cancel}
              onClick={() => setShowForgot(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    background: "#111827",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  wrapper: {
    width: "1000px",
    height: "550px",
    display: "flex",
    border: "2px solid #293ad4",
    boxShadow: "0 0 20px #27689c",
    overflow: "hidden",
  },

  left: {
    width: "40%",
    background: "#3397da",
    color: "#fff",
    clipPath: "polygon(0 0,100% 0,70% 100%,0 100%)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "40px",
  },

  heading: {
    fontSize: "60px",
    fontWeight: "bold",
    lineHeight: "1",
    marginBottom: "40px",
  },

  text: {
    fontSize: "22px",
    lineHeight: "1.7",
  },

  right: {
    width: "60%",
    background: "#1f2944",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  form: {
    width: "80%",
  },

  title: {
    color: "#fff",
    fontSize: "42px",
    marginBottom: "40px",
  },

  input: {
    width: "100%",
    background: "transparent",
    border: "none",
    borderBottom: "2px solid #fff",
    padding: "15px 5px",
    marginBottom: "25px",
    color: "#fff",
    fontSize: "18px",
    outline: "none",
  },

  button: {
    width: "100%",
    padding: "16px",
    borderRadius: "40px",
    border: "none",
    background: "#14808f",
    color: "#fff",
    fontSize: "18px",
    cursor: "pointer",
    boxShadow: "0 0 20px rgba(92, 165, 233, 0.7)",
  },

  forgot: {
    marginTop: "15px",
    textAlign: "center",
    color: "#fff",
    cursor: "pointer",
  },

  modalBg: {
    position: "fixed",
    inset: 0,
    background: "rgba(0, 0, 0, 0)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  modal: {
    width: "320px",
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
  },

  modalInput: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    marginBottom: "10px",
  },

  cancel: {
    width: "100%",
    marginTop: "10px",
    padding: "12px",
    border: "none",
    background: "red",
    color: "#fff",
    cursor: "pointer",
  },
};

export default Login;