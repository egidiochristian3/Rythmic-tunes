// src/pages/Library.jsx
import React, { useEffect, useState } from "react";
import { usePlayer } from "../context/PlayerContext.jsx";

export default function Library() {
  const { playQueue, currentTrack, addTrackToPlaylistByName } = usePlayer();
  const [tracks, setTracks] = useState([]);

  useEffect(() => {
    fetch("/songs.json")
      .then((res) => res.json())
      .then((data) => {
        const list = (data.songs || data || []).map((song) => ({
          ...song,
          url: `/uploads/${song.filename}`,
        }));
        setTracks(list);
      })
      .catch((err) => {
        console.error("Failed to load songs.json", err);
      });
  }, []);

  const handlePlayTrack = (index) => {
    if (!tracks.length) return;
    playQueue(tracks, index);
  };

  const handleAddToPlaylist = (track) => {
    const name = window.prompt("Add to playlist (enter playlist name):");
    if (!name) return;
    addTrackToPlaylistByName(name, track);
    alert(`Added to playlist: ${name}`);
  };

  return (
    <div className="library-page">
      <header className="library-header-row">
        <div>
          <h1 className="library-title">Music Library</h1>
          <div className="library-subtitle">
            {tracks.length === 1 ? "1 track" : `${tracks.length} tracks`}
          </div>
        </div>

        <div className="library-search-wrapper">
          <input
            className="library-search-input"
            placeholder="Search songs, artists, albums..."
          />
        </div>
      </header>

      <main className="library-main">
        <section className="track-list">
          {tracks.map((track, index) => {
            const isCurrent =
              currentTrack && currentTrack.filename === track.filename;

            return (
              <article
                key={track.id || track.filename || index}
                className={`track-card ${isCurrent ? "track-card--active" : ""}`}
              >
                <div className="track-main-row">
                  <div className="track-artwork">
                    <span role="img" aria-label="note">
                      🎵
                    </span>
                  </div>

                  <div className="track-info">
                    <div className="track-title">{track.title}</div>
                    <div className="track-artist">
                      {track.artist || "Unknown artist"}
                    </div>
                    <div className="track-meta">
                      <span className="track-tag">
                        {track.genre || track.album || "Track"}
                      </span>
                    </div>
                  </div>

                  <div className="track-actions">
                    <button
                      className="btn-primary"
                      onClick={() => handlePlayTrack(index)}
                    >
                      {isCurrent ? "Playing" : "Play"}
                    </button>

                    <button
                      className="btn-secondary"
                      onClick={() => handleAddToPlaylist(track)}
                    >
                      + Playlist
                    </button>

                    <div className="track-duration">
                      {track.duration || "3:21"}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          {tracks.length === 0 && (
            <div className="track-empty">No tracks found.</div>
          )}
        </section>
      </main>
    </div>
  );
}
