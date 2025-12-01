// src/pages/Playlists.jsx
import React from "react";
import { usePlayer } from "../context/PlayerContext.jsx";

export default function PlaylistsPage() {
  const { playlists = [], playPlaylist, deletePlaylist } = usePlayer();

  const handleDelete = (pl) => {
    if (!pl) return;
    const name = pl.name || "this playlist";

    if (window.confirm(`Delete playlist "${name}"? This cannot be undone.`)) {
      deletePlaylist(pl.id);
    }
  };

  return (
    <div className="library-page" style={{ position: "relative", zIndex: 1 }}>
      <header className="library-header">
        <div>
          <h1 className="page-title">Playlists</h1>
          <p className="page-subtitle">
            Organise your favourite tracks into custom mixes.
          </p>
        </div>
      </header>

      {playlists.length === 0 ? (
        <p className="empty-state">
          You don’t have any playlists yet.  
          Go to <strong>Library</strong> and click <strong>+ Playlist</strong> on
          a song to create one.
        </p>
      ) : (
        <div className="playlist-grid">
          {playlists.map((pl) => {
            const name = pl.name || "Untitled";
            const tracks = Array.isArray(pl.tracks) ? pl.tracks : [];

            return (
              <div key={pl.id} className="playlist-card glass-card">
                <div className="playlist-card-header">
                  <div className="playlist-avatar">
                    {name[0]?.toUpperCase()}
                  </div>

                  <div>
                    <div className="playlist-name">{name}</div>
                    <div className="playlist-meta">
                      {tracks.length} track{tracks.length !== 1 ? "s" : ""}
                    </div>
                  </div>
                </div>

                <ul className="playlist-track-preview">
                  {tracks.slice(0, 3).map((track, idx) => (
                    <li key={track.id ?? idx}>
                      <span className="track-title">{track.title}</span>{" "}
                      <span className="track-artist">• {track.artist}</span>
                    </li>
                  ))}

                  {tracks.length > 3 && (
                    <li className="more-indicator">
                      + {tracks.length - 3} more
                    </li>
                  )}
                </ul>

                <div className="playlist-actions">
                  <button
                    className="btn btn-primary"
                    onClick={() => playPlaylist(pl.id)}
                  >
                    ▶ Play playlist
                  </button>

                  <button
                    className="btn btn-danger"
                    style={{ marginLeft: 8 }}
                    onClick={() => handleDelete(pl)}
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
