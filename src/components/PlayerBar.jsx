// src/components/PlayerBar.jsx
import React from "react";
import { usePlayer } from "../context/PlayerContext.jsx";

export default function PlayerBar() {
  const player = usePlayer();

  // defensive — if context missing, don't break
  if (!player) return null;

  const {
    currentTrack,
    isPlaying,
    progress,
    duration,
    togglePlay,
    seek,
    next,
    previous,
  } = player;

  if (!currentTrack) return null;

  function formatTime(seconds) {
    if (!seconds || Number.isNaN(seconds)) return "0:00";
    var m = Math.floor(seconds / 60);
    var s = Math.floor(seconds % 60)
      .toString()
      .padStart(2, "0");
    return m + ":" + s;
  }

  function handleSeekChange(e) {
    var value = Number(e.target.value);
    if (Number.isFinite(value)) {
      try {
        seek(value);
      } catch (err) {
        console.error("Seek failed:", err);
      }
    }
  }

  function handleToggle() {
    try {
      togglePlay();
    } catch (err) {
      console.error("Toggle failed:", err);
    }
  }

  function handleNext() {
    try {
      next();
    } catch (err) {
      console.error("Next failed:", err);
    }
  }

  function handlePrevious() {
    try {
      previous();
    } catch (err) {
      console.error("Previous failed:", err);
    }
  }

  return (
    <div className="playerbar" role="region" aria-label="Player bar">
      <div className="playerbar-left">
        <div className="player-art" aria-hidden>
          <span role="img" aria-label="note">
            🎵
          </span>
        </div>

        <div className="player-meta">
          <div className="player-title">
            {currentTrack.title || currentTrack.filename || "Untitled"}
          </div>
          <div className="player-artist">
            {currentTrack.artist || "Unknown artist"}
          </div>
        </div>
      </div>

      <div className="playerbar-center">
        <div className="player-controls">
          <button
            className="player-control-button"
            onClick={handlePrevious}
            title="Previous"
            aria-label="Previous track"
          >
            ⏮
          </button>

          <button
            className="player-main-button"
            onClick={handleToggle}
            title={isPlaying ? "Pause" : "Play"}
            aria-pressed={isPlaying}
          >
            {isPlaying ? "⏸" : "▶"}
          </button>

          <button
            className="player-control-button"
            onClick={handleNext}
            title="Next"
            aria-label="Next track"
          >
            ⏭
          </button>
        </div>

        <div className="player-time-row">
          <span className="player-time">{formatTime(progress)}</span>

          <input
            type="range"
            min={0}
            max={duration || 0}
            value={Math.min(progress || 0, duration || 0)}
            step="0.1"
            onChange={handleSeekChange}
            className="player-seek"
            aria-label="Seek"
          />

          <span className="player-time">{formatTime(duration)}</span>
        </div>
      </div>

      <div className="playerbar-right" />
    </div>
  );
}