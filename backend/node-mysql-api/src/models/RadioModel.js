const db = require("../config/db");


// Get All Radio
const getAllRadio = (callback) => {
  const sql = "SELECT * FROM radio ORDER BY id ASC";

  db.query(sql, (err, results) => {
    if (err) {
      return callback(err, null);
    }

    callback(null, results);
  });
};


// Get Songs By Radio Artist
const getRadioSongs = (id, callback) => {

  // Pehle radio table se artist nikalo
  const radioSql = "SELECT artist FROM radio WHERE id = ?";

  db.query(radioSql, [id], (err, radioResult) => {

    if (err) {
      return callback(err, null);
    }


    if (radioResult.length === 0) {
      return callback(null, []);
    }


    const artist = radioResult[0].artist;


    // Artist ke songs nikalo
    const songSql = `
      SELECT 
        id,
        title,
        artist,
        album,
        image,
        audio,
        duration
      FROM songs
      WHERE artist = ?
      ORDER BY id ASC
    `;


    db.query(songSql, [artist], (err, songs) => {

      if (err) {
        return callback(err, null);
      }


      callback(null, songs);

    });

  });
};



module.exports = {
  getAllRadio,
  getRadioSongs,
};