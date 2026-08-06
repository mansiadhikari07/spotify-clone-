console.log("Chart Controller File Loaded");
const ChartModel = require("../models/chartModel");

const BASE_URL = "http://localhost:4000/songs";


// Get All Charts
const getCharts = (req, res) => {

  ChartModel.getAllCharts((err, charts) => {

    if (err) {

      return res.status(500).json({
        success: false,
        message: "Failed to fetch charts"
      });

    }


    const data = charts.map(chart => ({

      ...chart,

      image: chart.image
        ? `${BASE_URL}/images/${chart.image}`
        : null

    }));


    res.json({

      success: true,
      charts: data

    });


  });

};



// Get Chart Songs By ID
const getChartById = (req, res) => {

  const id = req.params.id;


  ChartModel.getChartSongs(id, (err, songs) => {


    if (err) {

      return res.status(500).json({

        success: false,
        message: "Failed to fetch chart songs"

      });

    }



    const data = songs.map(song => ({

      ...song,

      image: song.image
        ? `${BASE_URL}/images/${song.image}`
        : null,


      audio: song.audio
        ? `${BASE_URL}/audio/${song.audio}`
        : null

    }));



    res.json({

      success: true,
      songs: data

    });


  });

};



module.exports = {
  getCharts,
  getChartById
};