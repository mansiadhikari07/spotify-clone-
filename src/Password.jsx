import React, { useState } from "react";
import "./Password.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { IoChevronBack } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

function Password() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const hasLetter = /[A-Za-z]/.test(password);
  const hasNumberOrSpecial = /[0-9!@#$%^&*(),.?":{}|<>]/.test(password);
  const hasTenChars = password.length >= 10;

  const handleNext = () => {
    if (!password) {
      alert("Please enter a password");
      return;
    }

    localStorage.setItem("signupPassword", password);

    navigate("/tell-about");
  };

  return (
    <div className="password-page">
      <div className="password-container">
        {/* Spotify Logo */}
        <div className="logo">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/8/84/Spotify_icon.svg"
            alt="Spotify"
          />
        </div>

        {/* Progress Bar */}
        <div className="progress-bar">
          <div className="progress-fill"></div>
        </div>

        {/* Heading */}
        <div className="heading">
          <IoChevronBack
            className="back-icon"
            onClick={() => navigate("/signup")}
          />

          <div>
            <h4>Step 1 of 3</h4>
            <h2>Create a password</h2>
          </div>
        </div>

        {/* Password */}
        <label>Password</label>

        <div className="password-box">
          <input
            type={showPassword ? "text" : "password"}
            placeholder=""
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <span
            className="eye-icon"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEye /> : <FaEyeSlash />}
          </span>
        </div>

        <div className="rules">
          <p>Your password must contain at least</p>

          <div className={hasLetter ? "valid" : ""}>○ 1 letter</div>

          <div className={hasNumberOrSpecial ? "valid" : ""}>
            ○ 1 number or special character (example: # ? ! &)
          </div>

          <div className={hasTenChars ? "valid" : ""}>○ 10 characters</div>
        </div>

        <button className="next-btn" onClick={handleNext}>
          Next
        </button>

        <div className="footer-text">
          This site is protected by reCAPTCHA and the Google
          <br />
          <span>Privacy Policy</span> and <span>Terms of Service</span> apply.
        </div>
      </div>
    </div>
  );
}

export default Password;
