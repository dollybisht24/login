import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./LoginForm.css";

// Assets (Aap in paths ko apne images ke hisaab se change kar sakte hain)
import emailIcon from "../assets/email.png";
import lockIcon from "../assets/lock.png";
import facebookIcon from "../assets/facebook.png";
import googleIcon from "../assets/google.png";
import appleIcon from "../assets/apple-logo.png";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Email is required");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      return;
    }
    if (!password) {
      setError("Password is required");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      console.log("Login Successful", { email, password });
      setIsLoading(false);
      alert("Welcome back to Plantland!");
    }, 1500);
  };

  return (
    <div className="login-wrapper">
      <div className="login-mobile-container">
        {/* Header Section */}
        <div className="login-brand-section">
          <h1>Hello!</h1>
          <p>Welcome to plantland</p>
          {/* Header Illustration can also be an img tag here */}
        </div>

        {/* Form Section */}
        <div className="login-form-card">
          <h2>Login</h2>
          <form onSubmit={handleSubmit} noValidate>
            
            {/* Email Input with Image Icon */}
            <div className="input-field">
              <img src={emailIcon} alt="email" className="field-icon-img" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                disabled={isLoading}
              />
            </div>

            {/* Password Input with Image Icon */}
            <div className="input-field">
              <img src={lockIcon} alt="password" className="field-icon-img" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                disabled={isLoading}
              />
            </div>

            <div className="forgot-password">
              <a href="#">Forgot Password</a>
            </div>

            {error && <div className="error-message">{error}</div>}

            <button type="submit" className="login-btn" disabled={isLoading}>
              {isLoading ? "Logging in..." : "Login"}
            </button>

            <div className="social-divider">
              <span>Or login with</span>
            </div>

            {/* Social Login with Image Icons */}
            <div className="social-icons">
              <button type="button" className="social-btn">
                <img src={facebookIcon} alt="Facebook" />
              </button>
              <button type="button" className="social-btn">
                <img src={googleIcon} alt="Google" />
              </button>
              <button type="button" className="social-btn">
                <img src={appleIcon} alt="Apple" />
              </button>
            </div>

            <p className="signup-link">
              Don't have account? <Link to="/signup">Sign Up</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;