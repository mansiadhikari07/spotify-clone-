const express = require("express");
const router = express.Router();

const {
  getAlbums,
  getAlbumByTitle
} = require("../controllers/albumController");

router.get("/", getAlbums);

router.get("/:title", getAlbumByTitle);

module.exports = router;