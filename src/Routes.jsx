// src/Routes.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import Library from "./pages/Library.jsx";
import PlaylistsPage from "./pages/Playlists.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Main music library */}
      <Route path="/" element={<Library />} />

      {/* Playlists view */}
      <Route path="/playlists" element={<PlaylistsPage />} />
    </Routes>
  );
}
