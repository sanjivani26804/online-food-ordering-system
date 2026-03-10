import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import axios from "axios";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
  e.preventDefault();

  try {

    await axios.post(
      "http://localhost:8080/api/auth/register",
      {
        name: name,
        email: email,
        password: password
      }
    );

    alert("Registration Successful 🎉");
    navigate("/login");

  } catch (error) {
    alert("Registration failed ❌");
  }
};

  return (
    <div style={styles.page}>
      <div style={styles.overlay}></div>

      <form style={styles.card} onSubmit={handleRegister}>
        <h2>Create Account</h2>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          required
        />

        {/* ✅ MUST BE type="submit" */}
        <button type="submit" style={styles.button}>
          Register
        </button>
      </form>
    </div>
  );
}
const styles = {
  page: {
    minHeight: "100vh",
    backgroundImage:
      "url('https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L2lzMTYwNjItaW1hZ2Uta3d2eWZrd3IuanBn.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative"
  },

  overlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.5))"
  },

  card: {
    position: "relative",
    zIndex: 1,
    width: "380px",
    padding: "30px",
    borderRadius: "18px",
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(14px)",
    border: "1px solid rgba(255,255,255,0.25)",
    boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
    color: "#fff",
    textAlign: "center"
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "14px",
    borderRadius: "10px",
    border: "none",
    background: "rgba(255,255,255,0.9)",
    fontSize: "14px"
  },

  button: {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #ff9800, #ff5722)",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer"
  }
};
