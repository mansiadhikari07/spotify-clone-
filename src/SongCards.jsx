import React from "react";
import "./SongCards.css";
import { FaPlay } from "react-icons/fa";

function SongCards({ image, title, artist, onClick }) {
  return (
    <div className="song-card" onClick={onClick}>

      <div className="song-image-box">
        <img src={image} alt={title} className="song-image" />

        <button className="play-btn">
          <FaPlay />
        </button>
      </div>

      <h3 className="song-title">{title}</h3>

      <p className="song-artist">{artist}</p>

    </div>
  );
}

export default SongCards;