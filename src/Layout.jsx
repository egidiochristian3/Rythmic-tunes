// src/Layout.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./components/Sidebar.jsx"; // adjust if your sidebar file/name differs
import PlayerBar from "./components/PlayerBar.jsx";

export default function Layout() {
  return (
    <div className="app-layout">
      {/* Sidebar (left) */}
      <Sidebar />

      {/* Main area */}
      <main className="app-content">
        {/* The routed child pages will render here */}
        <Outlet />
      </main>

      {/* Player bar fixed at bottom */}
      <PlayerBar />
    </div>
  );
}