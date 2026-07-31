import React, { useState } from "react";
import "./Signup.css";
import Spotify from "./assets/Spotify.png";

import { FaPhoneAlt } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  return (
    <div className="signup-container">
      {/* Logo */}
      <img src={Spotify} alt="Spotify" className="spotify-logo" />

      {/* Heading */}
      <h1 className="signup-heading">
        Sign up to
        <br />
        start listening
      </h1>

      {/* Email */}
      <div className="email-box">
        <label>Email address</label>

        <input
          type="email"
          placeholder="name@domain.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      {/* Next */}
      <button
        className="next-btn"
        onClick={() => {
          if (!email) {
            alert("Please enter your email");
            return;
          }

          localStorage.setItem("signupEmail", email);

          navigate("/password");
        }}
      >
        Next
      </button>

      <br />

      <div className="or-text">or</div>

      <br />

      {/* Phone */}
      <button className="social-btn" onClick={() => navigate("/phone")}>
        <FaPhoneAlt className="icon" />
        <span>Sign up with phone number</span>
      </button>

      {/* Google */}
      <button className="social-btn" onClick={() => navigate("/google")}>
        <FcGoogle className="icon" />
        <span>Sign up with Google</span>
      </button>

      {/* Login */}
      <div className="login-section">
        <p>Already have an account?</p>

        <button className="signup-login-btn" onClick={() => navigate("/login")}>
          Login
        </button>
      </div>
    </div>
  );
}

export default Signup;
