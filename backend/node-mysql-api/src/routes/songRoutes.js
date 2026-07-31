const express = require("express");
const router = express.Router();

const SongController = require("../controllers/SongController");


// All songs
router.get("/", SongController.getSongs);


// Trending songs
router.get("/trending", SongController.getTrendingSongs);


// ⭐ Top Global songs
router.get("/top-global", SongController.getTopGlobalSongs);


// ⭐ Artist ke songs
router.get("/artist/:artist", SongController.getSongsByArtist);


// ⭐ Album ke songs
router.get("/album/:album", SongController.getSongsByAlbum);


module.exports = router;