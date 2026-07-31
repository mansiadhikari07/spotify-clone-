const db = require("../config/db");

const getAllAlbums = (callback) => {
  const sql = "SELECT * FROM albums ORDER BY id ASC";

  db.query(sql, (err, results) => {
    if (err) return callback(err, null);

    callback(null, results);
  });
};

const getAlbumByTitle = (title, callback) => {
  const sql = `
    SELECT *
    FROM songs
    WHERE album = ?
    ORDER BY id ASC
  `;

  db.query(sql, [title], (err, results) => {
    if (err) return callback(err, null);

    callback(null, results);
  });
};

module.exports = {
  getAllAlbums,
  getAlbumByTitle,
};