import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Search.css";
import { FaPlay } from "react-icons/fa";

function Search({ setCurrentSong }) {
  const [songs, setSongs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchSongs();
  }, []);

  const fetchSongs = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/songs");

      if (res.data.success) {
        setSongs(res.data.songs);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const filteredSongs = songs.filter((song) => {
    const title = (song.title || "").toLowerCase();
    const artist = (song.artist || "").toLowerCase();
    const keyword = search.toLowerCase();

    return (
      title.includes(keyword) ||
      artist.includes(keyword)
    );
  });

  return (
    <div className="search-page">

      <input
        type="text"
        placeholder="Search songs, artists..."
        className="search-input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="search-results">

        {filteredSongs.map((song) => (
          <div
            key={song.id}
            className="search-card"
            onClick={() => setCurrentSong(song)}
          >
            <img src={song.image} alt={song.title} />

            <div className="search-info">
              <h3>{song.title}</h3>
              <p>{song.artist}</p>
            </div>

            <button className="play-btn">
              <FaPlay />
            </button>
          </div>
        ))}

        {search !== "" && filteredSongs.length === 0 && (
          <h3>No songs found</h3>
        )}

      </div>
    </div>
  );
}

export default Search;