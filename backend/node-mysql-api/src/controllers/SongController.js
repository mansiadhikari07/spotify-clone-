const SongModel = require("../models/SongModel");


// Get all songs
const getSongs = (req, res) => {
  SongModel.getAllSongs((err, songs) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch songs",
      });
    }

    const data = songs.map((song) => ({
      ...song,
      image: `http://localhost:4000/songs/images/${song.image}`,
      audio: `http://localhost:4000/songs/audio/${song.audio}`,
    }));

    res.json({
      success: true,
      songs: data,
    });
  });
};


// Get trending songs
const getTrendingSongs = (req, res) => {
  SongModel.getTrendingSongs((err, songs) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch trending songs",
      });
    }

    const data = songs.map((song) => ({
      ...song,
      image: `http://localhost:4000/songs/images/${song.image}`,
      audio: `http://localhost:4000/songs/audio/${song.audio}`,
    }));

    res.json({
      success: true,
      songs: data,
    });
  });
};


// Get Top Global Songs
const getTopGlobalSongs = (req, res) => {

  SongModel.getTopGlobalSongs((err, songs) => {

    if (err) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch top global songs",
      });
    }


    const data = songs.map((song) => ({
      ...song,
      image: `http://localhost:4000/songs/images/${song.image}`,
      audio: `http://localhost:4000/songs/audio/${song.audio}`,
    }));


    res.json({
      success: true,
      songs: data,
    });

  });

};



// Get songs by artist
const getSongsByArtist = (req, res) => {
  const { artist } = req.params;

  SongModel.getSongsByArtist(artist, (err, songs) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch artist songs",
      });
    }

    const data = songs.map((song) => ({
      ...song,
      image: `http://localhost:4000/songs/images/${song.image}`,
      audio: `http://localhost:4000/songs/audio/${song.audio}`,
    }));

    res.json({
      success: true,
      songs: data,
    });
  });
};



// Get songs by album
const getSongsByAlbum = (req, res) => {
  const { album } = req.params;

  SongModel.getSongsByAlbum(album, (err, songs) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch album songs",
      });
    }

    const data = songs.map((song) => ({
      ...song,
      image: `http://localhost:4000/songs/images/${song.image}`,
      audio: `http://localhost:4000/songs/audio/${song.audio}`,
    }));

    res.json({
      success: true,
      songs: data,
    });
  });
};



module.exports = {
  getSongs,
  getTrendingSongs,
  getTopGlobalSongs,
  getSongsByArtist,
  getSongsByAlbum,
};