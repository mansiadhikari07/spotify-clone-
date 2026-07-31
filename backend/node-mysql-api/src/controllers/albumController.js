const AlbumModel = require("../models/AlbumModel");

// GET ALL ALBUMS
const getAlbums = (req, res) => {
  AlbumModel.getAllAlbums((err, albums) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch albums",
      });
    }

    const data = albums.map((album) => ({
      ...album,
      image: `http://localhost:4000/songs/images/${album.image}`,
    }));

    res.json({
      success: true,
      albums: data,
    });
  });
};

// GET SINGLE ALBUM SONGS
const getAlbumByTitle = (req, res) => {
  const { title } = req.params;

  AlbumModel.getAlbumByTitle(title, (err, songs) => {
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
  getAlbums,
  getAlbumByTitle,
};
