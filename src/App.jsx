import React, { useState } from "react";
import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";

import Player from "./Player";

import Header from "./Header";
import HeaderLogin from "./HeaderLogin";

import Library from "./Library";
import Home from "./Home";

import Login from "./Login";
import Signup from "./Signup";
import PhoneNumber from "./PhoneNumber";
import Phone from "./Phone";
import Google from "./Google";
import Facebook from "./Facebook";
import Password from "./Password";
import PasswordLogin from "./PasswordLogin";
import LoginEmail from "./LoginEmail";
import OTP from "./OTP";
import TellAbout from "./TellAbout";
import TermsConditions from "./TermsConditions";

import TrendingSongs from "./TrendingSongs";
import ArtistDetails from "./ArtistDetails";
import Album from "./Album";
import Radio from "./Radio";
import Chart from "./Chart";
import Search from "./Search";

// =========================
// COMMON LAYOUT
// =========================

function MainLayout({ children, searchTerm, setSearchTerm }) {
  const isLoggedIn = !!localStorage.getItem("token");

  const header = isLoggedIn ? <HeaderLogin /> : <Header />;

  return (
    <>
      {React.cloneElement(header, {
        searchTerm,
        setSearchTerm,
      })}

      <div
        style={{
          display: "flex",
          background: "#000",
          padding: "8px",
          gap: "8px",
          minHeight: "calc(100vh - 90px)", // height ki jagah minHeight
        }}
      >
        <Library />

        <main
          style={{
            flex: 1,
            minWidth: 0,
            background: "#121212",
            borderRadius: "10px",
            overflowY: "auto",
          }}
        >
          {children}
        </main>
      </div>
    </>
  );
}

// =========================
// HOME WITHOUT LOGIN
// =========================

function SpotifyHome({
  setCurrentSong,
  setSongList,
  searchTerm,
  setSearchTerm,
}) {
  return (
    <MainLayout searchTerm={searchTerm} setSearchTerm={setSearchTerm}>
      <Home
        setCurrentSong={setCurrentSong}
        setSongList={setSongList}
        searchTerm={searchTerm}
      />
    </MainLayout>
  );
}
// =========================
// HOME AFTER LOGIN
// =========================

function SpotifyHomeLogin({
  setCurrentSong,
  setSongList,
  searchTerm,
  setSearchTerm,
}) {
  return (
    <MainLayout searchTerm={searchTerm} setSearchTerm={setSearchTerm}>
      <Home
        setCurrentSong={setCurrentSong}
        setSongList={setSongList}
        searchTerm={searchTerm}
      />
    </MainLayout>
  );
}

// =========================
// ALBUM PAGE
// =========================

function AlbumPage({ setCurrentSong, setSongList, searchTerm, setSearchTerm }) {
  return (
    <MainLayout searchTerm={searchTerm} setSearchTerm={setSearchTerm}>
      <Album setCurrentSong={setCurrentSong} setSongList={setSongList} />
    </MainLayout>
  );
}

// =========================
// APP
// =========================

function App() {
  const [currentSong, setCurrentSong] = useState(null);
  const [songList, setSongList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <SpotifyHome
              setCurrentSong={setCurrentSong}
              setSongList={setSongList}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />
          }
        />

        <Route
          path="/home-login"
          element={
            localStorage.getItem("token") ? (
              <SpotifyHomeLogin
                setCurrentSong={setCurrentSong}
                setSongList={setSongList}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
              />
            ) : (
              <Navigate to="/home-login" />
            )
          }
        />

        <Route
          path="/album/:albumName"
          element={
            <AlbumPage
              setCurrentSong={setCurrentSong}
              setSongList={setSongList}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />
          }
        />

        <Route
          path="/trending"
          element={
            <MainLayout
              header={<HeaderLogin />}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            >
              <TrendingSongs
                setCurrentSong={setCurrentSong}
                setSongList={setSongList}
              />
            </MainLayout>
          }
        />

        <Route
          path="/artist/:id"
          element={
            <MainLayout
              header={<HeaderLogin />}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            >
              <ArtistDetails
                setCurrentSong={setCurrentSong}
                setSongList={setSongList}
              />
            </MainLayout>
          }
        />

        <Route
          path="/radio/:id"
          element={
            <MainLayout
              header={<HeaderLogin />}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            >
              <Radio
                setCurrentSong={setCurrentSong}
                setSongList={setSongList}
              />
            </MainLayout>
          }
        />

        <Route
          path="/chart/:id"
          element={
            <MainLayout
              header={<HeaderLogin />}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            >
              <Chart
                setCurrentSong={setCurrentSong}
                setSongList={setSongList}
              />
            </MainLayout>
          }
        />

        <Route
          path="/search"
          element={
            <MainLayout
              header={<HeaderLogin />}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            >
              <Search setCurrentSong={setCurrentSong} searchTerm={searchTerm} />
            </MainLayout>
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/login-email" element={<LoginEmail />} />
        <Route path="/password-login" element={<PasswordLogin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/otp" element={<OTP />} />
        <Route path="/password" element={<Password />} />
        <Route path="/tell-about" element={<TellAbout />} />
        <Route path="/terms-conditions" element={<TermsConditions />} />
        <Route path="/phoneNumber" element={<PhoneNumber />} />
        <Route path="/phone" element={<Phone />} />
        <Route path="/google" element={<Google />} />
        <Route path="/facebook" element={<Facebook />} />
      </Routes>

      <Player
        currentSong={currentSong}
        songList={songList}
        setCurrentSong={setCurrentSong}
      />
    </>
  );
}

export default App; 