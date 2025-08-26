import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import './parent.css';

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

  const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post(`${API_URL}/auth/login`, { email, password });

    // Support both token or accessToken from backend
    const accessToken = res.data.accessToken || res.data.token;
    localStorage.setItem("accessToken", accessToken);

    // Save refreshToken if provided
    if (res.data.refreshToken) {
      localStorage.setItem("refreshToken", res.data.refreshToken);
    }

    localStorage.setItem("user", JSON.stringify(res.data.user));

    alert(`Logged in as: ${email}`);
    navigate("/home");
  } catch (err) {
    alert(err.response?.data?.message || "Login failed, please try again");
  }
};



  const SwitchToSignup = () => {
    navigate("/signup");
  }

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin} className="auth-form">
        <label>
          Email:
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
          />
        </label>
        <label>
          Password:
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
          />
        </label>
        <button type="submit" className="auth-button">
          Login
        </button>
      </form>
      <p>
        Don't have an account?{" "}
        <button onClick={SwitchToSignup} className="switch-button">
          Sign up here
        </button>
      </p>
    </div>
  );
}
