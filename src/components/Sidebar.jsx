// src/components/Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="avatar">RT</div>
        <div>
          <div className="brand-title">Rhythmic Tunes</div>
          <div className="brand-subtitle">Your Melodic Companion</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            "nav-link" + (isActive ? " nav-link--active" : "")
          }
        >
          <span className="nav-link-icon">🏠</span>
          <span>Library</span>
        </NavLink>

        <NavLink
          to="/playlists"
          className={({ isActive }) =>
            "nav-link" + (isActive ? " nav-link--active" : "")
          }
        >
          <span className="nav-link-icon">🎧</span>
          <span>Playlists</span>
        </NavLink>
      </nav>

      <div className="sidebar-section--bottom">
        <button className="settings-pill">
          <span className="settings-pill-icon">⚙</span>
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
}
