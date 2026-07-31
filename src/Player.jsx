import React, { useState, useRef, useEffect } from "react";
import "./Player.css";

import {
  FaPlay,
  FaPause,
  FaStepBackward,
  FaStepForward,
  FaRandom,
  FaRedo,
  FaVolumeUp,
  FaVolumeMute,
} from "react-icons/fa";


function Player({ currentSong, songList, setCurrentSong }) {

  const audioRef = useRef(null);


  const [isPlaying, setIsPlaying] = useState(false);

  const [currentTime, setCurrentTime] = useState(0);

  const [duration, setDuration] = useState(0);

  const [shuffle, setShuffle] = useState(false);

  const [repeat, setRepeat] = useState(false);

  const [volume, setVolume] = useState(1);

  const [mute, setMute] = useState(false);



  // Song change hone par auto play
  useEffect(() => {

    if (currentSong && audioRef.current) {

      audioRef.current.volume = volume;

      audioRef.current.currentTime = 0;


      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((error)=>{
          console.log("Audio Play Error:", error);
        });


      setCurrentTime(0);

    }

  }, [currentSong]);




  if (!currentSong) return null;



  const togglePlay = () => {

    if (!audioRef.current) return;


    if (isPlaying) {

      audioRef.current.pause();

      setIsPlaying(false);

    } 
    else {

      audioRef.current.play();

      setIsPlaying(true);

    }

  };




  const nextSong = () => {


    if (!songList || songList.length === 0) return;



    if(shuffle){

      const random =
      Math.floor(Math.random()*songList.length);

      setCurrentSong(songList[random]);

      return;

    }



    const index =
    songList.findIndex(
      (song)=>song.id === currentSong.id
    );



    if(index === songList.length-1){

      setCurrentSong(songList[0]);

    }
    else{

      setCurrentSong(songList[index+1]);

    }


  };





  const previousSong = () => {


    if(!songList || songList.length===0) return;



    const index =
    songList.findIndex(
      (song)=>song.id === currentSong.id
    );



    if(index===0){

      setCurrentSong(
        songList[songList.length-1]
      );

    }
    else{

      setCurrentSong(
        songList[index-1]
      );

    }

  };





  const handleSongEnd = ()=>{


    if(repeat){

      audioRef.current.currentTime=0;

      audioRef.current.play();

    }
    else{

      nextSong();

    }


  };





  const updateTime = ()=>{

    setCurrentTime(
      audioRef.current.currentTime
    );

  };




  const loadedDuration = ()=>{

    setDuration(
      audioRef.current.duration
    );

  };




  const changeProgress=(e)=>{

    audioRef.current.currentTime =
    e.target.value;

    setCurrentTime(e.target.value);

  };





  const changeVolume=(e)=>{

    const value =
    Number(e.target.value);


    audioRef.current.volume=value;

    setVolume(value);


    if(value>0){

      setMute(false);

    }

  };





  const toggleMute=()=>{


    if(mute){

      audioRef.current.volume=volume;

      setMute(false);

    }
    else{

      audioRef.current.volume=0;

      setMute(true);

    }


  };





  const formatTime=(time)=>{


    if(!time || isNaN(time))
      return "0:00";


    const min=Math.floor(time/60);

    const sec=Math.floor(time%60);


    return `${min}:${sec<10?"0":""}${sec}`;

  };





  return (

    <div className="player">


      <img
        src={currentSong.image}
        alt={currentSong.title}
      />



      <div className="player-info">

        <h3>
          {currentSong.title}
        </h3>

        <p>
          {currentSong.artist}
        </p>

      </div>





      <div className="controls">


        <div className="player-buttons">


          <button
          className={shuffle?"active-btn":""}
          onClick={()=>setShuffle(!shuffle)}
          >
            <FaRandom/>
          </button>



          <button onClick={previousSong}>
            <FaStepBackward/>
          </button>



          <button onClick={togglePlay}>

            {
              isPlaying
              ?
              <FaPause/>
              :
              <FaPlay/>
            }

          </button>




          <button onClick={nextSong}>
            <FaStepForward/>
          </button>




          <button
          className={repeat?"active-btn":""}
          onClick={()=>setRepeat(!repeat)}
          >
            <FaRedo/>
          </button>


        </div>





        <div className="player-bottom">


          <span>
            {formatTime(currentTime)}
          </span>




          <input
          className="progress-range"
          type="range"
          min="0"
          max={duration}
          value={currentTime}
          onChange={changeProgress}
          />



          <span>
            {formatTime(duration)}
          </span>





          <button
          className="volume-btn"
          onClick={toggleMute}
          >

          {
            mute
            ?
            <FaVolumeMute/>
            :
            <FaVolumeUp/>
          }

          </button>





          <input
          className="volume-range"
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={changeVolume}
          />



          <span className="volume-text">
            {Math.round(volume*100)}%
          </span>



        </div>



      </div>





      <audio

      ref={audioRef}

      src={currentSong.audio}

      onTimeUpdate={updateTime}

      onLoadedMetadata={loadedDuration}

      onEnded={handleSongEnd}

      />


    </div>

  );

}


export default Player;