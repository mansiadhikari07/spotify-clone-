const RadioModel = require("../models/RadioModel");

const BASE_URL = "http://localhost:4000/songs";


// Get All Radio
const getRadio = (req, res) => {

  RadioModel.getAllRadio((err, radio) => {

    if (err) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch radio",
      });
    }


    const data = radio.map((item) => ({
      ...item,
      image: item.image
        ? `${BASE_URL}/images/${item.image}`
        : null,
    }));


    res.json({
      success: true,
      radio: data,
    });

  });

};



// Get Radio Songs By ID
const getRadioById = (req, res) => {

  const id = req.params.id;


  RadioModel.getRadioSongs(id, (err, songs) => {

    if (err) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch songs",
      });
    }


    const data = songs.map((song) => ({
      ...song,

      image: song.image
        ? `${BASE_URL}/images/${song.image}`
        : null,

      audio: song.audio
        ? `${BASE_URL}/audio/${song.audio}`
        : null,
    }));


    res.json({
      success: true,
      songs: data,
    });

  });

};



module.exports = {
  getRadio,
  getRadioById,
};