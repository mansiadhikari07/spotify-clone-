const db = require("../config/db");

// Get all artists
const getAllArtists = (callback) => {
  const sql = "SELECT * FROM artists ORDER BY id ASC";

  db.query(sql, (err, results) => {
    if (err) {
      return callback(err, null);
    }

    callback(null, results);
  });
};

// Get artist by id
const getArtistById = (id, callback) => {
  const sql = "SELECT * FROM artists WHERE id = ?";

  db.query(sql, [id], (err, results) => {
    if (err) {
      return callback(err, null);
    }

    callback(null, results[0]);
  });
};

  module.exports = {
  getAllArtists,
  getArtistById,
};


