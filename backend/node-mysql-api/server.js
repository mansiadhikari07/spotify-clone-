const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const dotenv = require("dotenv");
const path = require("path");
const artistRoutes = require("./src/routes/artistRoutes");
const albumRoutes = require("./src/routes/albumRoutes");
const radioRoutes = require("./src/routes/radioRoutes");
const chartRoutes = require("./src/routes/chartRoutes");

// Routes

dotenv.config();

const authRoutes = require("./src/routes/authRoutes");
console.log("EMAIL_USER:", process.env.EMAIL_USER);
console.log("EMAIL_PASS:", process.env.EMAIL_PASS ? "Loaded " : "Not Loaded ");

const songRoutes = require("./src/routes/songRoutes");

const app = express();

// =======================
// Middleware
// =======================

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(
  helmet({
    crossOriginResourcePolicy: false,
    crossOriginEmbedderPolicy: false,
  }),
);

app.use(morgan("dev"));

app.use(express.json());

app.use(express.urlencoded({ extended: true }));
app.use("/songs/audio", express.static(path.join(__dirname, "songs/audio")));
app.use("/songs/images", express.static(path.join(__dirname, "songs/images")));

// =======================
// Test Route
// =======================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🎵 Spotify Backend Running Successfully",
    version: "1.0.0",
  });
});

// =======================
// API Routes
// =======================

app.use("/api/auth", authRoutes);
app.use("/api/songs", songRoutes);
app.use("/api/artists", artistRoutes);
app.use("/api/albums", albumRoutes);
app.use("/api/radio", radioRoutes);
app.use("/api/charts", chartRoutes);
app.get("/test-path", (req, res) => {
  res.send(path.join(__dirname, "songs/images"));
});

// =======================
// 404 Route
// =======================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API Route Not Found",
  });
});

// =======================
// Server Start
// =======================

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
