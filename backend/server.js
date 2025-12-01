// backend/server.js
const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// === IMPORTANT: point to backend/data/songs.json (not public) ===
const SONGS_FILE = path.join(__dirname, "data", "songs.json");

// uploads folder (served as static)
const UPLOADS_DIR = path.join(__dirname, "..", "public", "uploads");
app.use("/uploads", express.static(UPLOADS_DIR));

// Helper: load & save songs
function loadSongs() {
  try {
    if (!fs.existsSync(SONGS_FILE)) {
      // create directory + empty file if missing
      const dir = path.dirname(SONGS_FILE);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(SONGS_FILE, JSON.stringify([], null, 2), "utf8");
    }
    const raw = fs.readFileSync(SONGS_FILE, "utf8");
    // Accept either an array at root or object with "songs": [...]
    const parsed = JSON.parse(raw || "[]");
    if (Array.isArray(parsed)) return parsed;
    if (parsed && Array.isArray(parsed.songs)) return parsed.songs;
    return [];
  } catch (err) {
    console.error("Failed to read songs file:", err);
    return [];
  }
}

function saveSongs(data) {
  try {
    fs.writeFileSync(SONGS_FILE, JSON.stringify(data, null, 2), "utf8");
  } catch (err) {
    console.error("Failed to write songs file:", err);
  }
}

// Root (friendly)
app.get("/", (req, res) => {
  res.send("Backend: Rhythmic Tunes API is running. Use /api/songs");
});

// GET songs
app.get("/api/songs", (req, res) => {
  const songs = loadSongs();
  res.json(songs);
});

// POST add a song
app.post("/api/songs", (req, res) => {
  const songs = loadSongs();
  const newSong = req.body;
  if (!newSong || (!newSong.src && !newSong.filename)) {
    return res.status(400).json({ error: "Invalid song data (need src or filename)" });
  }

  // If filename present and no src, build src to uploads path
  if (!newSong.src && newSong.filename) {
    newSong.src = `/uploads/${newSong.filename}`;
  }

  // try to ensure unique id
  if (!newSong.id) {
    const maxId = songs.reduce((m, s) => Math.max(m, Number(s.id) || 0), 0);
    newSong.id = (maxId + 1).toString();
  }

  songs.push(newSong);
  saveSongs(songs);
  res.json({ message: "Song added", song: newSong });
});

// DELETE song by id
app.delete("/api/songs/:id", (req, res) => {
  const songs = loadSongs();
  const updated = songs.filter((s) => String(s.id) !== String(req.params.id));
  saveSongs(updated);
  res.json({ message: "Deleted", id: req.params.id });
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
