import React, { useState } from "react";
import { login, signup } from "./services/api"; // make sure you export both in api.js

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setname] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Enter required details");
      return;
    }

    if (isLogin) {
      await handleLogin();
    } else {
      await handleSignup();
    }
  };

  const handleLogin = async () => {
    try {
      const data = { email, password };
      const logindata = await login(data);

      console.log("Login Details", logindata);

      localStorage.setItem("Token", logindata.token);
      localStorage.setItem("userId", logindata.user._id);

      alert("Logged in successfully!");
      setEmail("");
      setPassword("");
    } catch (err) {
      console.error(err);
      alert("Login failed!");
    }
  };

  const handleSignup = async () => {
    try {
      const data = { name,email, password };
      const signupData = await signup(data);

      console.log("Signup Details", signupData);

      alert("Signup successful! Please login.");
      setIsLogin(true); // switch to login form
      setEmail("");
      setPassword("");
      setname("");
    } catch (err) {
      console.error(err);
      alert("Signup failed!");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>{isLogin ? "Login" : "Signup"}</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
      {!isLogin && (
          <input
            type="text"
            placeholder="name"
            value={name}
            onChange={(e) => setname(e.target.value)}
            required
            style={styles.input}
          />
        )}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={styles.input}
        />
        <button type="submit" style={styles.button}>
          {isLogin ? "Login" : "Signup"}
        </button>
      </form>
      <p style={styles.switchText}>
        {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
        <span onClick={() => setIsLogin(!isLogin)} style={styles.switchLink}>
          {isLogin ? "Signup" : "Login"}
        </span>
      </p>
    </div>
  );
}

const styles = {
  container: {
    width: "320px",
    margin: "100px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
  },
  title: { marginBottom: "20px" },
  form: { display: "flex", flexDirection: "column", gap: "10px" },
  input: {
    padding: "10px",
    fontSize: "14px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  switchText: { marginTop: "15px", fontSize: "14px" },
  switchLink: {
    color: "#007bff",
    cursor: "pointer",
    textDecoration: "underline",
  },
};
