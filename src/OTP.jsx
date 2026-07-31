import React, { useState, useRef } from "react";
import "./OTP.css";
import axios from "axios";
import { FaChevronLeft } from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";

function OTP() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const inputRefs = useRef([]);

  const location = useLocation();

  const navigate = useNavigate();

  const email = location.state?.email || "";

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];

    newOtp[index] = value;

    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleVerifyOtp = async () => {
    const enteredOtp = otp.join("");

    if (enteredOtp.length !== 6) {
      alert("Please enter 6 digit OTP");

      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:4000/api/auth/verify-otp",

        {
          email: email,
          otp: enteredOtp,
        },
      );

      if (response.data.success) {
        alert("OTP Verified Successfully ✅");

        // Save Token

        localStorage.setItem("token", response.data.token);

        // Save Email

        localStorage.setItem("email", email);

        // Save Username

        const username = response.data.user.username || email.split("@")[0];

        localStorage.setItem("username", username);

        // Open Login Home

        navigate("/home-login");
      }
    } catch (error) {
      console.log(error);

      alert(error.response?.data?.message || "OTP verification failed");
    }
  };

  return (
    <div className="otp-page">
      <div className="otp-box">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <FaChevronLeft />
        </button>

        <h1>
          Enter the code we sent
          <br />
          to
          <span className="email-text">{email}</span>
        </h1>

        <div className="otp-inputs">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            />
          ))}
        </div>

        <button className="resend-btn">Resend code</button>

        <button className="next-btn" onClick={handleVerifyOtp}>
          Next
        </button>

        <p className="password-link">Log in with a password</p>
      </div>

      <div className="footer">
        This site is protected by reCAPTCHA and the Google Privacy Policy and
        Terms of Service apply.
      </div>
    </div>
  );
}

export default OTP;
