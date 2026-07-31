import { useState } from "react";
import axios from "axios";
import "./Login.css";
import Spotify from "./assets/Spotify.png";
import { FaPhoneAlt, FaFacebook } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // ✅ Continue Button Function
  const handleContinue = async () => {
    if (!email) {
      alert("Please enter your email");
      return;
    }

    try {
      const res = await axios.post("http://localhost:4000/api/auth/send-otp", {
        email: email,
      });

      if (res.data.success) {
        setMessage("OTP sent successfully.");

        navigate("/otp", {
          state: {
            email: email,
          },
        });
      }
    } catch (error) {
      console.log(error);

      alert(error.response?.data?.message || "Failed to send OTP");
    }
  };

  return (
    <div className="login-container">
      <div className="continue-box">
        <img src={Spotify} alt="Spotify Logo" className="logo-image" />

        <h1 className="logo">Welcome back</h1>

        <h5 className="email-label">Email</h5>

        <input
          type="email"
          placeholder="Email address"
          className="input-box"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="continue-btn" onClick={handleContinue}>
          Continue
        </button>

        {message && <p style={{ color: "white" }}>{message}</p>}

        <div className="or-divider">
          <div className="line"></div>
          <span className="or-text">OR</span>
          <div className="line"></div>
        </div>

        {/* Phone Button */}
        <button className="phone-btn" onClick={() => navigate("/phone")}>
          <FaPhoneAlt className="phone-icon" />
          Continue with phone number
        </button>

        {/* Google Button */}
        <button className="google-btn" onClick={() => navigate("/google")}>
          <FcGoogle className="google-icon" />
          Continue with Google
        </button>

        {/* Facebook Button */}
        <button className="facebook-btn" onClick={() => navigate("/facebook")}>
          <FaFacebook className="facebook-icon" />
          Continue with Facebook
        </button>

        <hr />

        <p className="signup-text">
          Don't have an account? <br />
          <span className="signup-link" onClick={() => navigate("/signup")}>
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;
