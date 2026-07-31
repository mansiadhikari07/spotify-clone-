const db=require("../config/db");


const getAllCharts=(callback)=>{

const sql="SELECT * FROM charts ORDER BY id ASC";

db.query(sql,(err,result)=>{

if(err){
return callback(err,null);
}

callback(null,result);

});

};

// Get Songs By Chart ID

const getChartSongs = (id, callback) => {

  const sql = `
    SELECT 
      songs.id,
      songs.title,
      songs.artist,
      songs.album,
      songs.image,
      songs.audio,
      songs.duration

    FROM chart_songs

    JOIN songs 
    ON chart_songs.song_id = songs.id

    WHERE chart_songs.chart_id = ?

    ORDER BY songs.id ASC
  `;


  db.query(sql, [id], (err, result) => {

    if(err){
      return callback(err, null);
    }

    callback(null, result);

  });

};


module.exports = {
  getAllCharts,
  getChartSongs
};