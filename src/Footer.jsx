import React from "react";
import "./Footer.css";

import {
  FaInstagram,
  FaTwitter,
  FaFacebookF,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">

        <div className="footer-links">

          <div className="footer-column">
            <h4>Company</h4>
            <a href="#">About</a>
            <a href="#">Jobs</a>
            <a href="#">For the Record</a>
          </div>

          <div className="footer-column">
            <h4>Communities</h4>
            <a href="#">For Artists</a>
            <a href="#">Developers</a>
            <a href="#">Advertising</a>
            <a href="#">Investors</a>
            <a href="#">Vendors</a>
          </div>

          <div className="footer-column">
            <h4>Useful Links</h4>
            <a href="#">Support</a>
            <a href="#">Free Mobile App</a>
            <a href="#">Popular by Country</a>
            <a href="#">Top Song Lyrics</a>
            <a href="#">Import your music</a>
          </div>

          <div className="footer-column">
            <h4>Spotify Plans</h4>
            <a href="#">Premium Individual</a>
            <a href="#">Premium Duo</a>
            <a href="#">Premium Family</a>
            <a href="#">Premium Student</a>
            <a href="#">Spotify Free</a>
          </div>

        </div>

        <div className="social-icons">
          <a href="#"><FaInstagram /></a>
          <a href="#"><FaTwitter /></a>
          <a href="#"><FaFacebookF /></a>
        </div>

      </div>

      <hr />

      <div className="footer-bottom">
        <p>© 2026 Spotify AB</p>
      </div>

    </footer>
  );
}

export default Footer;