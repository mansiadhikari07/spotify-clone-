import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "./Chart.css";

function Chart({ setCurrentSong, setSongList }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [songs, setSongs] = useState([]);

  useEffect(() => {
    fetchChartSongs();
  }, [id]);

  const fetchChartSongs = async () => {
    try {
      const res = await axios.get(
        `http://localhost:4000/api/charts/${id}`
      );

      console.log("Chart Songs:", res.data);

      if (res.data.success) {
        setSongs(res.data.songs || []);
        setSongList(res.data.songs || []);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const playSong = (song) => {
    const user = localStorage.getItem("userEmail");

    if (!user) {
      alert("Please login to play music 🎵");
      navigate("/login");
      return;
    }

    setCurrentSong(song);
  };

  return (
    <div className="chart-page">
      <h1>Featured Chart</h1>

      {songs.length === 0 ? (
        <p>No songs found.</p>
      ) : (
        <div className="chart-songs">
          {songs.map((song) => (
            <div
              key={song.id}
              className="chart-song"
              onClick={() => playSong(song)}
            >
              <img src={song.image} alt={song.title} />

              <div className="song-info">
                <h3>{song.title}</h3>
                <p>{song.artist}</p>
              </div>

              <span>{song.duration}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Chart;