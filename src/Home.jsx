import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Home.css";
import { FaPlay } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import {
  FaInstagram,
  FaTwitter,
  FaFacebookF,
} from "react-icons/fa";

function Section({
  title,
  data = [],
  circle = false,
  setCurrentSong,
  onShowAll,
  playable = true,
  onCardClick,
}) {
  const navigate = useNavigate();

  return (
    <>
      <div className="section-title">
        <h2>{title}</h2>
        <span onClick={onShowAll} style={{ cursor: "pointer" }}>
          Show all
        </span>
      </div>

      <div className="cards">
        {(data || []).map((item, index) => (
          <div
            className="card"
            key={index}
            onClick={() => {
              if (onCardClick) {
                onCardClick(item);
                return;
              }

              if (playable && item.audio) {
                const user = localStorage.getItem("userEmail");

                if (!user) {
                  alert("Please login to play music 🎵");
                  navigate("/login");
                  return;
                }

                setCurrentSong(item);
              }
            }}
          >
            <div className="image-box">
              <img
                src={item.image}
                alt={item.title}
                className={circle ? "circle" : ""}
              />

              {playable && (
                <div className="play">
                  <FaPlay size={20} color="black" />
                </div>
              )}
            </div>

            {item.title && <h4>{item.title}</h4>}
            <p>{item.artist}</p>
          </div>
        ))}
      </div>
    </>
  );
}

function Home({ setCurrentSong, setSongList, searchTerm }) {
  const navigate = useNavigate();

  const [trendingSongs, setTrendingSongs] = useState([]);
  const [artists, setArtists] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [radio, setRadio] = useState([]);
  const [charts, setCharts] = useState([]);

  console.log("searchTerm:", searchTerm);
  console.log("trendingSongs:", trendingSongs);

  useEffect(() => {
    fetchTrendingSongs();
    fetchArtists();
    fetchAlbums();
    fetchRadio();
    fetchCharts();
  }, []);

  const fetchTrendingSongs = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/songs/trending");

      if (res.data.success) {
        setTrendingSongs(res.data.songs || []);
        setSongList(res.data.songs || []);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const fetchArtists = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/artists");

      if (res.data.success) {
        setArtists(res.data.artists || []);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const fetchAlbums = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/albums");

      if (res.data.success) {
        setAlbums(res.data.albums || []);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const fetchRadio = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/radio");

      if (res.data.success) {
        setRadio(res.data.radio || []);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const fetchCharts = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/charts");

      if (res.data.success) {
        setCharts(res.data.charts || []);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const search = (searchTerm || "").toLowerCase();

  const filteredTrendingSongs = trendingSongs.filter(
    (song) =>
      (song.title || "").toLowerCase().includes(search) ||
      (song.artist || "").toLowerCase().includes(search),
  );

  const filteredArtists = artists.filter((artist) =>
    (artist.name || "").toLowerCase().includes(search),
  );

  const filteredAlbums = albums.filter(
    (album) =>
      (album.title || "").toLowerCase().includes(search) ||
      (album.artist || "").toLowerCase().includes(search),
  );

  const filteredRadio = radio.filter(
    (item) =>
      (item.title || "").toLowerCase().includes(search) ||
      (item.artist || "").toLowerCase().includes(search),
  );

  const filteredCharts = charts.filter((chart) =>
    (chart.title || "").toLowerCase().includes(search),
  );

  return (
    <>
      <div className="home">
        <Section
          title="Trending songs"
          data={filteredTrendingSongs}
          setCurrentSong={setCurrentSong}
          onShowAll={() => navigate("/trending")}
        />

        <Section
          title="Popular artists"
          data={filteredArtists.map((artist) => ({
            ...artist,
            title: artist.name,
            artist: "Artist",
          }))}
          circle={true}
          playable={false}
          onCardClick={(artist) => navigate(`/artist/${artist.id}`)}
        />

        <Section
          title="Popular albums & singles"
          data={filteredAlbums.map((album) => ({
            ...album,
            title: album.title,
            artist: album.artist,
          }))}
          playable={false}
          onCardClick={(album) =>
            navigate(`/album/${encodeURIComponent(album.title)}`)
          }
        />

        <Section
          title="Popular radio"
          data={filteredRadio}
          playable={false}
          onCardClick={(radio) => navigate(`/radio/${radio.id}`)}
        />

        <Section
          title="Featured charts"
          data={filteredCharts}
          playable={false}
          onCardClick={(chart) => navigate(`/chart/${chart.id}`)}
        />
      </div>
    </>
  );
}

export default Home;
