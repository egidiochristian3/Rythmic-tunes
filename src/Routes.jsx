// src/Routes.jsx
import React from "react";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import LoginPage from "./pages/LoginPage.jsx";
import Library from "./pages/Library.jsx";
import PlaylistsPage from "./pages/Playlists.jsx";
import Layout from "./Layout.jsx"; // layout that contains sidebar/header + <Outlet />
import { useAuth } from "./context/AuthContext.jsx";

/**
 * RequireAuth wrapper:
 * Renders outlet children if authenticated; otherwise redirects to /login
 */
function RequireAuth() {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public route */}
      <Route path="/login" element={<LoginPage />} />

      {/* Protected routes — apply RequireAuth as parent */}
      <Route element={<RequireAuth />}>
        {/* Layout wraps all protected pages and renders nested <Outlet /> */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Library />} />
          <Route path="playlists" element={<PlaylistsPage />} />
          {/* Add more protected child pages here */}
        </Route>
      </Route>

      {/* Fallbacks */}
      <Route path="/" element={<Navigate to="/" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}