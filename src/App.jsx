// src/App.jsx
import React from "react";
import Sidebar from "./components/Sidebar.jsx";
import PlayerBar from "./components/PlayerBar.jsx";
import AppRoutes from "./Routes.jsx";

export default function App() {
  return (
    <div className="app">
      {/* Left navigation */}
      <Sidebar />

      {/* Main content area (Library / Playlists, etc.) */}
      <main className="content">
        <AppRoutes />
      </main>

      {/* Bottom fixed player bar */}
      <PlayerBar />
    </div>
  );
}
