import React, { useState } from "react";
import "./Phone.css";
import Spotify from "./assets/Spotify.png";
import { useNavigate } from "react-router-dom";

import { FaFacebook, FaApple } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { MdEmail } from "react-icons/md";

function Phone() {
  const navigate = useNavigate();

  const [phone, setPhone] = useState("");
  return (
    <div className="login-container">
      <div className="continue-box">
        <img src={Spotify} alt="Spotify Logo" className="logo-image" />

        <h1 className="logo">Welcome back</h1>

        <h5 className="phonenumber-label">Phone number</h5>

        {/* Phone Number */}
        <div className="phone-input-container">
          <div className="country-code">+91</div>

          <input
            type="tel"
            placeholder="Phone number"
            className="phone-input"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <button className="continue-btn" onClick={() => navigate("/otp")}>
          Continue
        </button>

        <div className="or-divider">
          <div className="line"></div>
          <span className="or-text">OR</span>
          <div className="line"></div>
        </div>

        <button className="email-btn" onClick={() => navigate("/login")}>
          <MdEmail className="email-icon" />
          Continue with Email
        </button>

        <button className="google-btn">
          <FcGoogle className="google-icon" />
          Continue with Google
        </button>

        <button className="facebook-btn">
          <FaFacebook className="facebook-icon" />
          Continue with Facebook
        </button>

        <button className="apple-btn">
          <FaApple className="apple-icon" />
          Continue with Apple
        </button>

        <hr />

        <p className="signup-text">
          Don't have an account?
          <br />
          <span className="signup-link">Sign up</span>
        </p>
      </div>
    </div>
  );
}

export default Phone;
