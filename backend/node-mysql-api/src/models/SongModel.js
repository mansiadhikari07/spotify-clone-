const db = require("../config/db");

// Get all songs
const getAllSongs = (callback) => {
  const sql = "SELECT * FROM songs ORDER BY id DESC";

  db.query(sql, (err, results) => {
    if (err) {
      console.log(err);
      return callback(err, null);
    }

    callback(null, results);
  });
};


// Get trending songs
const getTrendingSongs = (callback) => {
  const sql = `
    SELECT * FROM songs
    WHERE is_trending = TRUE
    ORDER BY plays DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      return callback(err, null);
    }

    callback(null, results);
  });
};


// Get Top Global Songs
const getTopGlobalSongs = (callback) => {

  const sql = `
    SELECT *
    FROM songs
    WHERE category = 'Top Global'
    ORDER BY plays DESC
  `;

  db.query(sql, (err, results) => {

    if (err) {
      return callback(err, null);
    }

    callback(null, results);

  });
};


// Get songs by artist
const getSongsByArtist = (artist, callback) => {
  const sql = `
    SELECT *
    FROM songs
    WHERE artist = ?
    ORDER BY plays DESC
  `;

  db.query(sql, [artist], (err, results) => {
    if (err) {
      return callback(err, null);
    }

    callback(null, results);
  });
};


// Get songs by album
const getSongsByAlbum = (album, callback) => {
  const sql = `
    SELECT *
    FROM songs
    WHERE album = ?
    ORDER BY plays DESC
  `;

  db.query(sql, [album], (err, results) => {
    if (err) {
      return callback(err, null);
    }

    callback(null, results);
  });
};


module.exports = {
  getAllSongs,
  getTrendingSongs,
  getTopGlobalSongs,
  getSongsByArtist,
  getSongsByAlbum,
};