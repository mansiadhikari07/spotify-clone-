import React, { useState } from "react";
import axios from "axios";
import "./TermsCondition.css";
import { IoChevronBack } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

function TermsConditions() {
  const navigate = useNavigate();

  const [marketing, setMarketing] = useState(false);
  const [shareData, setShareData] = useState(false);

  const handleSignup = async () => {
    try {
      const data = {
        username: localStorage.getItem("signupUsername"),
        email: localStorage.getItem("signupEmail"),
        password: localStorage.getItem("signupPassword"),

        birth_year: localStorage.getItem("birthYear"),
        birth_month: localStorage.getItem("birthMonth"),
        birth_day: localStorage.getItem("birthDay"),

        gender: localStorage.getItem("gender"),

        marketing,
        share_data: shareData,
      };

      const response = await axios.post(
        "http://localhost:4000/api/auth/signup",
        data,
      );

      alert(response.data.message);

      // Signup complete hone ke baad localStorage clear
      localStorage.clear();

      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Signup Failed");
    }
  };

  return (
    <div className="terms-page">
      <div className="terms-container">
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
            onClick={() => navigate("/password")}
          />

          <div>
            <h4>Step 3 of 3</h4>
            <h2>Terms &amp; Conditions</h2>
          </div>
        </div>

        {/* Marketing Checkbox */}
        <div className="checkbox-card" onClick={() => setMarketing(!marketing)}>
          <input
            type="checkbox"
            checked={marketing}
            onChange={() => setMarketing(!marketing)}
          />

          <p>
            I would prefer not to receive marketing
            <br />
            messages from Spotify.
          </p>
        </div>

        {/* Share Data Checkbox */}
        <div className="checkbox-card" onClick={() => setShareData(!shareData)}>
          <input
            type="checkbox"
            checked={shareData}
            onChange={() => setShareData(!shareData)}
          />

          <p>
            Share my registration data with Spotify's
            <br />
            content providers for marketing
            <br />
            purposes.
          </p>
        </div>
        {/* Description */}
        <div className="terms-text">
          <p>Spotify is a personalised service.</p>

          <p>
            By clicking on <strong>'Sign up'</strong>, you agree to Spotify's{" "}
            <span>Terms and Conditions of Use</span>.
          </p>

          <p>
            By clicking on Sign Up, you confirm that you have read how we
            process your personal data in our <span>Privacy Policy</span>.
          </p>
        </div>

        {/* Sign Up Button */}
        <button className="signup-btn" onClick={handleSignup}>
          Sign up
        </button>

        {/* Footer */}
        <div className="footer-text">
          This site is protected by reCAPTCHA and the Google
          <br />
          <span>Privacy Policy</span> and <span>Terms of Service</span> apply.
        </div>
      </div>
    </div>
  );
}

export default TermsConditions;
