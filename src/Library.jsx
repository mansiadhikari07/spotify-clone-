import React from "react";
import "./Library.css";
import { FiPlus, FiGlobe } from "react-icons/fi";

function Library() {
  return (
    <div className="library">

      <div className="library-header">
        <h3>Your Library</h3>
        <button className="create-btn">
          <FiPlus /> Create
        </button>
      </div>

      <div className="card">
        <h4>Create your first playlist</h4>
        <p>It's easy, we'll help you</p>

        <button>Create playlist</button>
      </div>

      <div className="card">
        <h4>Let's find some podcasts to follow</h4>
        <p>We'll keep you updated on new episodes</p>

        <button>Browse podcasts</button>
      </div>

      <div className="footer-links">
        <a href="/">Legal</a>
        <a href="/">Safety & Privacy Center</a>
        <a href="/">Privacy Policy</a>
        <a href="/">Cookies</a>
        <a href="/">About Ads</a>
        <a href="/">Accessibility</a>
      </div>

      <button className="language-btn">
        <FiGlobe /> English
      </button>

    </div>
  );
}

export default Library;