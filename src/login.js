import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import "./login.css"; // Import CSS for styling

// Import your image
import loginImage from "../src/loginimage.webp";  // Adjust the path if needed

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate(); // Hook for navigation

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please enter both email and password.");
      return;
    }
    alert("Login successful!");
  };

  return (
    <div className="login-wrapper"> {/* Wrapper for both the image and form */}
      <div className="login-image">
        <img src={loginImage} alt="Login" /> {/* Image next to the form */}
      </div>
      <div className="login-container">
        <h2>Welcome to TripNest</h2>
        <p className="subtitle">Sign in to continue your journey</p>

        <input
          type="email"
          className="input-field"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="input-field"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>

        <a href="#" className="forgot-password">
          Forgot Password?
        </a>

        <p className="signup-text">
          Don't have an account?  
          <button className="signup-link" onClick={() => navigate("/signup")}>
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
}

export default Login;
