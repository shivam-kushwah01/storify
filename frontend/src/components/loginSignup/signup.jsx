import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import './parent.css';

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

  const handleSignup = async (e) => {
  e.preventDefault();
  try {
    console.log(name, email, password);
    const res = await axios.post(
      `${API_URL}/auth/register`,
      { name, email, password },
      { headers: { "Content-Type": "application/json" } } 
    );
    console.log("ho gya");

    localStorage.setItem("accessToken", res.data.accessToken);
    localStorage.setItem("user", JSON.stringify(res.data.user));

    alert("Signup successful! Redirecting...");
    navigate("/home"); 
  } catch (err) {
    if(err.status == 409){
      alert("email exist");
    }
    else{
    alert(err.response?.data?.message || "Signup failed, please try again");
    }
  }
};


  const SwitchToLogin = () => {
    navigate("/login");
  }

  return (
    <div className="auth-container">
      <h2>Sign Up</h2>
      <form onSubmit={handleSignup} className="auth-form">
        <label>
          Name:
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
          />
        </label>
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
          Sign Up
        </button>
      </form>
      <p>
        Already have an account?{" "}
        <button onClick={SwitchToLogin} className="switch-button">
          Login here
        </button>
      </p>
    </div>
  );
}
