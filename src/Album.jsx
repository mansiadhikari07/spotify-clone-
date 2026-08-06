import React, { useEffect, useState } from "react";
import "./Album.css";
import { useParams } from "react-router-dom";
import axios from "axios";

import { FaPlay, FaHeart, FaEllipsisH, FaClock } from "react-icons/fa";

function Album({ setCurrentSong, setSongList }) {
  const { albumName } = useParams();

  const [songs, setSongs] = useState([]);

  useEffect(() => {
    fetchAlbumSongs();
  }, [albumName]);

  const fetchAlbumSongs = async () => {
    try {
      const res = await axios.get(
        `http://localhost:4000/api/albums/${encodeURIComponent(albumName)}`,
      );

      console.log("Album API:", res.data);

      if (res.data.success) {
        setSongs(res.data.songs);
        setSongList(res.data.songs);
      }
    } catch (error) {
      console.log("Album Error:", error);
    }
  };

  return (
    <div className="album-page">
      <div className="album-header">
        <img
          src={
            songs.length > 0
              ? songs[0].image
              : "https://via.placeholder.com/240x240?text=Album"
          }
          alt={albumName}
        />

        <div className="album-info">
          <p className="album-type">Album</p>

          <h1>{decodeURIComponent(albumName)}</h1>

          <p className="album-meta">
            {songs.length > 0 ? songs[0].artist : "Unknown Artist"} •{" "}
            {songs.length} Songs
          </p>

          <div className="album-actions">
            <button
              className="play-btn"
              onClick={() => {
                if (songs.length > 0) {
                  setCurrentSong(songs[0]);
                }
              }}
            >
              <FaPlay />
              <span>Play</span>
            </button>

            <FaHeart className="icon-btn" />

            <FaEllipsisH className="icon-btn" />
          </div>

          <div className="album-play">
            <button
              className="album-play-btn"
              onClick={() => {
                if (songs.length > 0) {
                  setSongList(songs);
                  setCurrentSong(songs[0]);
                }
              }}
            >
              <FaPlay />
            </button>
          </div>
        </div>
      </div>

      <div className="song-table">
        <div className="table-head">
          <span>#</span>

          <span>Title</span>

          <span>
            <FaClock />
          </span>
        </div>

        {songs.map((song, index) => (
          <div
            className="song-row"
            key={song.id}
            onClick={() => {
              setCurrentSong(song);
              setSongList(songs);
            }}
          >
            <span>{index + 1}</span>

            <span>{song.title}</span>

            <span>{song.duration ? song.duration : "--:--"}</span>
          </div>
        ))}

        {songs.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "40px",
              color: "#b3b3b3",
            }}
          >
            Loading Songs...
          </div>
        )}
      </div>
    </div>
  );
}

export default Album;
