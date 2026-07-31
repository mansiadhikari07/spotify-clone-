import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { FaPlay } from "react-icons/fa";

function Radio({ setCurrentSong, setSongList }) {
  const { id } = useParams();

  const [songs, setSongs] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    fetchRadioSongs();
  }, [id]);

  const fetchRadioSongs = async () => {
    try {
      const res = await axios.get(`http://localhost:4000/api/radio/${id}`);

      if (res.data.success) {
        setSongs(res.data.songs);

        // Player ke next/previous ke liye
        setSongList(res.data.songs);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const playSong = (song) => {
    const user = localStorage.getItem("userEmail");

    if (!user) {
      alert("Please login to play music 🎵");
      navigate("/login");
      return;
    }

    // current song set
    setCurrentSong(song);

    // complete radio playlist set
    setSongList(songs);
  };

  return (
    <div
      style={{
        color: "white",
        padding: "30px",
        background: "#121212",
        minHeight: "100vh",
      }}
    >
      <h1>Radio Songs</h1>

      {songs.length === 0 ? (
        <h2>No Songs Found</h2>
      ) : (
        songs.map((song) => (
          <div
            key={song.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
              marginBottom: "15px",
              background: "#181818",
              padding: "12px",
              borderRadius: "10px",
            }}
          >
            <img
              src={song.image}
              alt={song.title}
              width="70"
              height="70"
              style={{
                borderRadius: "8px",
                objectFit: "cover",
              }}
            />

            <div
              style={{
                flex: 1,
              }}
            >
              <h3 style={{ margin: "0" }}>{song.title}</h3>

              <p style={{ color: "#b3b3b3" }}>{song.artist}</p>
            </div>

            <button
              onClick={() => playSong(song)}
              style={{
                background: "#1db954",
                border: "none",
                width: "45px",
                height: "45px",
                borderRadius: "50%",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FaPlay size={18} color="black" />
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Radio;
