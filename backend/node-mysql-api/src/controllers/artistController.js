const ArtistModel = require("../models/ArtistModel");

const getArtists = (req, res) => {
  ArtistModel.getAllArtists((err, artists) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch artists",
      });
    }

    const data = artists.map((artist) => ({
      ...artist,
      image: `http://localhost:4000/songs/images/${artist.image}`,
    }));

    res.json({
      success: true,
      artists: data,
    });
  });
};

const getArtistById = (req, res) => {
  const { id } = req.params;

  ArtistModel.getArtistById(id, (err, artist) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch artist",
      });
    }

    if (!artist) {
      return res.status(404).json({
        success: false,
        message: "Artist not found",
      });
    }

    artist.image = `http://localhost:4000/songs/images/${artist.image}`;

    res.json({
      success: true,
      artist,
    });
  });
};

module.exports = {
  getArtists,
  getArtistById,
};