import React from "react";
import "./PhoneNumber.css";
import { FaChevronLeft, FaChevronDown } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function PhoneNumber() {
  const navigate = useNavigate();

  return (
    <div className="phone-page">
      <div className="phone-box">

        <button
          className="back-btn"
          onClick={() => navigate("/signup")}
        >
          <FaChevronLeft />
        </button>

        <h2 className="title">Phone number</h2>

        <div className="phone-inputs">

          <div className="country-code">
            <span>91</span>
            <FaChevronDown />
          </div>

          <input
            type="text"
            placeholder=""
            className="phone-input"
          />

        </div>

        <button className="continue-btn">
          Continue
        </button>

      </div>

      <div className="footer">
        This site is protected by reCAPTCHA and the Google Privacy Policy
        and Terms of Service apply.
      </div>
    </div>
  );
}

export default PhoneNumber;