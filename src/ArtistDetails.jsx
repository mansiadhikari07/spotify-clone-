import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaPlay } from "react-icons/fa";
import axios from "axios";
import "./ArtistDetails.css";
import "./Home.css";

function ArtistDetails({ setCurrentSong }) {
  const { id } = useParams();

  const [artist, setArtist] = useState(null);
  const [songs, setSongs] = useState([]);

  const BASE_URL = "http://localhost:4000";

  const fetchArtist = async () => {
    try {
      const res = await axios.get(
        `${BASE_URL}/api/artists/${id}`
      );

      if (res.data.success) {
        setArtist(res.data.artist);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchSongs = async () => {
    try {
      const artistRes = await axios.get(
        `${BASE_URL}/api/artists/${id}`
      );

      if (artistRes.data.success) {
        const artistName = artistRes.data.artist.name;

        const res = await axios.get(
          `${BASE_URL}/api/songs/artist/${artistName}`
        );

        if (res.data.success) {
          setSongs(res.data.songs);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchArtist();
    fetchSongs();
  }, [id]);

  if (!artist) {
    return (
      <div
        style={{
          color: "white",
          background: "#121212",
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        Loading...
      </div>
    );
  }

  return (
    <div className="artist-page">
      <div className="artist-header">
        <img
          src={
            artist.image.startsWith("http")
              ? artist.image
              : `${BASE_URL}${artist.image}`
          }
          alt={artist.name}
          className="artist-image"
        />

        <div className="artist-info">
          <p className="verified">Verified Artist</p>

          <h1>{artist.name}</h1>

          <p>
            {artist.followers} Followers • {artist.type}
          </p>

          <button
            className="play-btn"
            onClick={() => {
              if (songs.length > 0) {
                setCurrentSong(songs[0]);
              }
            }}
          >
            ▶ Play
          </button>
        </div>
      </div>

      <div className="artist-songs">
        <h2>Popular Songs</h2>

        <div className="cards">
          {songs.map((song) => (
            <div
              className="card"
              key={song.id}
              onClick={() => setCurrentSong(song)}
            >
              <div className="image-box">
                <img
                  src={
                    song.image.startsWith("http")
                      ? song.image
                      : `${BASE_URL}${song.image}`
                  }
                  alt={song.title}
                />

                <div className="play">
                  <FaPlay size={18} color="black" />
                </div>
              </div>

              <h4>{song.title}</h4>
              <p>{song.artist}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ArtistDetails;