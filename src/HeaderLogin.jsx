import React, { useState } from "react";
import "./HeaderLogin.css";

import SpotifyLogo from "./assets/Spotify.png";

import {
  FaHome,
  FaSearch,
  FaBell,
  FaUsers,
  FaDownload,
} from "react-icons/fa";
import { BsCollectionFill } from "react-icons/bs";

import { useNavigate } from "react-router-dom";

function HeaderLogin({ searchTerm, setSearchTerm }) {
  const navigate = useNavigate();

  const [showProfile, setShowProfile] = useState(false);

  const userName = localStorage.getItem("username") || "Guest";
  const email = localStorage.getItem("email") || "user@gmail.com";

  const firstLetter = userName.charAt(0).toUpperCase();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("email");

    setShowProfile(false);

    navigate("/");
    window.location.reload();
  };

  return (
    <header className="header">
      <div className="header-left">
        <img src={SpotifyLogo} alt="Spotify" className="spotify-logo" />

        <div className="home-btn" onClick={() => navigate("/home-login")}>
          <FaHome />
        </div>

        <div className="search-box">
          <FaSearch className="search-icon" />

          <input
            type="text"
            placeholder="What do you want to play?"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <BsCollectionFill className="library-icon" />
        </div>
      </div>

      <div className="header-right">
        <button className="premium-btn">Explore Premium</button>

        <button className="install-btn">
          <FaDownload />
          <span>Install App</span>
        </button>

        <FaBell className="icon" />
        <FaUsers className="icon" />

        <div className="profile-container">
          <div
            className="profile-box"
            onClick={() => setShowProfile(!showProfile)}
          >
            <div className="profile-circle">{firstLetter}</div>
            <span className="profile-name">{userName}</span>
          </div>

          {showProfile && (
            <div className="profile-menu">
              <div className="profile-info">
                <div className="profile-circle big">{firstLetter}</div>

                <div>
                  <h4>{userName}</h4>
                  <p>{email}</p>
                </div>
              </div>

              <hr />

              <p onClick={() => navigate("/profile")}>Account</p>
              <p>Settings</p>
              <p onClick={logout}>Logout</p>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default HeaderLogin;