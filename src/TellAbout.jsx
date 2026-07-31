import "./TellAbout.css";
import Spotify from "./assets/Spotify.png";
import { FaChevronLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function TellAbout() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    year: "",
    month: "",
    day: "",
    gender: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleNext = () => {
    localStorage.setItem("signupUsername", form.name);
    localStorage.setItem("birthYear", form.year);
    localStorage.setItem("birthMonth", form.month);
    localStorage.setItem("birthDay", form.day);
    localStorage.setItem("gender", form.gender);

    navigate("/terms-conditions");
  };

  return (
    <div className="about-container">
      <img src={Spotify} alt="" className="spotify-logo" />

      <div className="progress-bar">
        <div className="progress-fill"></div>
      </div>

      <div className="step-box">
        <FaChevronLeft className="back-icon" onClick={() => navigate(-1)} />

        <div className="step-text">
          <span>Step 2 of 3</span>
          <h2>Tell us about yourself</h2>
        </div>
      </div>

      <div className="form">
        <label>Name</label>
        <p>This name will appear on your profile</p>

        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
        />

        <label className="dob-label">Date of birth</label>

        <p>Why do we need your date of birth?</p>

        <div className="dob">
          <input
            type="text"
            placeholder="yyyy"
            maxLength="4"
            name="year"
            value={form.year}
            onChange={handleChange}
          />

          <select name="month" value={form.month} onChange={handleChange}>
            <option value="">Month</option>
            <option>January</option>
            <option>February</option>
            <option>March</option>
            <option>April</option>
            <option>May</option>
            <option>June</option>
            <option>July</option>
            <option>August</option>
            <option>September</option>
            <option>October</option>
            <option>November</option>
            <option>December</option>
          </select>

          <input
            type="text"
            placeholder="dd"
            maxLength="2"
            name="day"
            value={form.day}
            onChange={handleChange}
          />
        </div>

        <label className="gender-title">Gender</label>

        <p>
          We use your gender to help personalise our content recommendations.
        </p>

        <div className="gender">
          <label>
            <input
              type="radio"
              name="gender"
              value="Man"
              onChange={handleChange}
            />
            Man
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Woman"
              onChange={handleChange}
            />
            Woman
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Non-binary"
              onChange={handleChange}
            />
            Non-binary
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Something else"
              onChange={handleChange}
            />
            Something else
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Prefer not to say"
              onChange={handleChange}
            />
            Prefer not to say
          </label>
        </div>

        <button onClick={handleNext}>Next</button>
      </div>
    </div>
  );
}

export default TellAbout;
