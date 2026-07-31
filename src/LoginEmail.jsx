import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginEmail.css";
import { FaSpotify } from "react-icons/fa";

function LoginEmail() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleContinue = () => {
    if (!email) {
      alert("Please enter your email");
      return;
    }

    // Email save karo
    localStorage.setItem("signupEmail", email);

    // Password Login page par jao
    navigate("/password-login");
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <FaSpotify className="spotify-logo" />

        <h1>Welcome back</h1>

        <div className="input-group">
          <label>Email</label>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <button onClick={handleContinue}>Continue</button>

        <div className="signup-text">
          <p>Don't have an account?</p>

          <a href="/signup">Sign up</a>
        </div>
      </div>

      <div className="footer">
        This site is protected by reCAPTCHA and the Google
        <a href="/"> Privacy Policy </a>
        and
        <a href="/"> Terms of Service </a>
        apply.
      </div>
    </div>
  );
}

export default LoginEmail;
