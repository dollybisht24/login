import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SignupForm.css";

// Assets (Ensure these paths match your folder structure)
import emailIcon from "../assets/email.png";
import lockIcon from "../assets/lock.png";
import phoneIcon from "../assets/telephone.png"; // Using email icon for phone since phone-icon doesn't exist

const SignupForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    phone: ""
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { email, password, confirmPassword, phone } = formData;

    if (!email || !password || !phone) {
      setError("All fields are required");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setError("");
    console.log("Registration Successful", formData);
    alert("Account created successfully!");
  };

  return (
    <div className="signup-wrapper">
      <div className="signup-mobile-container">
        {/* Header Section from Design */}
        <div className="signup-header">
          <button className="back-btn" onClick={() => navigate("/login")}>
            ← Back to login
          </button>
          <h1>Sign Up</h1>
        </div>

        {/* Form Card */}
        <div className="signup-form-card">
          <form onSubmit={handleSubmit} noValidate>
            <div className="input-field">
              <img src={emailIcon} alt="email" className="field-icon-img" />
              <input
                type="email"
                name="email"
                placeholder="Email"
                onChange={handleChange}
              />
            </div>

            <div className="input-field">
              <img src={lockIcon} alt="password" className="field-icon-img" />
              <input
                type="password"
                name="password"
                placeholder="Password"
                onChange={handleChange}
              />
            </div>

            <div className="input-field">
              <img src={lockIcon} alt="confirm" className="field-icon-img" />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                onChange={handleChange}
              />
            </div>

            <div className="input-field">
              <img src={phoneIcon} alt="phone" className="field-icon-img" />
              <input
                type="text"
                name="phone"
                placeholder="Phone"
                onChange={handleChange}
              />
            </div>

            {error && <div className="error-message">{error}</div>}

            <button type="submit" className="signup-btn">
              Sign Up
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignupForm;