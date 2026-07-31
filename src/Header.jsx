import React from "react";
import "./Header.css";

import Spotify from "./assets/Spotify.png";

import { FaHome, FaSearch } from "react-icons/fa";
import { BsCollection } from "react-icons/bs";
import { useNavigate } from "react-router-dom";

function Header({ searchTerm, setSearchTerm }) {
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="left">
        <img src={Spotify} className="logo-img" alt="Spotify" />

        <button className="icon-btn" onClick={() => navigate("/")}>
          <FaHome />
        </button>

        <div className="search-box">
          <FaSearch className="search-icon" />

          <input
            type="text"
            placeholder="What do you want to play?"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <BsCollection className="library-icon" />
        </div>
      </div>

      <div className="right">
        <a href="/">Premium</a>

        <a href="/">Support</a>

        <a href="/">Download</a>

        <span className="divider"></span>

        <button className="install-btn">Install App</button>

        <button className="login-btn" onClick={() => navigate("/login")}>
          Login
        </button>

        <button className="signup-btn" onClick={() => navigate("/signup")}>
          Signup
        </button>
      </div>
    </header>
  );
}

export default Header;