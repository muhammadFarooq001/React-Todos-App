import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

const Login = ({ onLoginSuccess }) => {

  const navigate = useNavigate(); // ✅ CORRECT PLACE

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5029/api/Auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      if (!response.ok) {
        const message = await response.text();
        throw new Error(message || "Login failed");
      }

      const data = await response.json();

      // ✅ Save token & update auth
      onLoginSuccess(data);

      // ✅ Redirect AFTER login
      navigate("/");

    } catch (error) {
      console.error("Login error:", error);
    }
  };

  return (
    <main className="auth-wrap reveal-up">
      <section className="auth-card">
        <h2>Welcome Back</h2>
        <p>Sign in to continue managing your tasks.</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="field-group">
            <label className="field-label">Email</label>
            <input
              type="email"
              className="field-input"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="field-group">
            <label className="field-label">Password</label>
            <input
              type="password"
              className="field-input"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="primary-btn">Login</button>
        </form>
      </section>
    </main>
  );
};

export default Login;