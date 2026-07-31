import React, { useEffect, useState } from "react";
import axios from "axios";
import "./TrendingSongs.css";
import SongCards from "./SongCards";
import { useNavigate } from "react-router-dom";

function TrendingSongs({ setCurrentSong }) {
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/songs")
      .then((res) => {
        setSongs(res.data.songs);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return (
    <div className="trending-page">
      <div className="trending-header">
        <h1>Trending Songs</h1>
        <p>Listen to the most popular songs.</p>
      </div>

      <div className="trending-grid">
        {songs.map((song) => (
          <SongCards
            key={song.id}
            image={song.image}
            title={song.title}
            artist={song.artist}
            onClick={() => setCurrentSong(song)}
          />
        ))}
      </div>
    </div>
  );
}

export default TrendingSongs;
