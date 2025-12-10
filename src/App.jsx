// src/App.jsx
import React from "react";
import { AuthProvider } from "./context/AuthContext.jsx";
import { PlayerProvider } from "./context/PlayerContext.jsx";
import AppRoutes from "./Routes.jsx"; // Routes.jsx uses <Routes>/<Route> but NOT BrowserRouter

export default function App() {
  return (
    <AuthProvider>
      <PlayerProvider>
        <AppRoutes />
      </PlayerProvider>
    </AuthProvider>
  );
}