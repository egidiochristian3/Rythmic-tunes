// src/context/PlayerContext.jsx
import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

export const PlayerContext = createContext(null);
const API_BASE = "http://localhost:5000"; // change if your backend host/port differs

export function PlayerProvider({ children }) {
  const audioRef = useRef(null);

  const [queue, setQueue] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const [playlists, setPlaylists] = useState(() => {
    try {
      if (typeof window === "undefined") return [];
      const raw = window.localStorage.getItem("rt_playlists");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      if (typeof window !== "undefined") {
        window.localStorage.setItem("rt_playlists", JSON.stringify(playlists));
      }
    } catch {}
  }, [playlists]);

  // create or reuse a single hidden audio element
  useEffect(() => {
    if (!audioRef.current) {
      const a = new Audio();
      a.preload = "auto";
      a.style.display = "none";
      try {
        document.body.appendChild(a);
      } catch (e) {
        // SSR / restricted environment — ignore
      }
      audioRef.current = a;
      console.log("PlayerContext: created hidden audio element and appended to body.");
    } else {
      console.log("PlayerContext: using existing <audio> element from DOM.");
    }
  }, []);

  const currentTrack =
    currentIndex >= 0 && currentIndex < queue.length ? queue[currentIndex] : null;

  // synchronize audio events -> react state
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTime = () => setProgress(audio.currentTime || 0);
    const onMeta = () => setDuration(isFinite(audio.duration) ? audio.duration : 0);
    const onEnded = () => {
      if (currentIndex < queue.length - 1) setCurrentIndex((i) => i + 1);
      else setIsPlaying(false);
    };
    const onPlay = () => {
      setIsPlaying(true);
      console.log("Audio event: play");
    };
    const onPause = () => {
      setIsPlaying(false);
      console.log("Audio event: pause");
    };
    const onError = (e) => {
      console.error("Audio element error:", e);
      setIsPlaying(false);
    };

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("error", onError);

    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("error", onError);
    };
  }, [currentIndex, queue.length]);

  // load track when queue/currentIndex changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!currentTrack) {
      audio.pause();
      audio.removeAttribute("src");
      try { audio.load(); } catch {}
      setProgress(0);
      setDuration(0);
      return;
    }

    let resolved = currentTrack.src || currentTrack.url || null;
    if (!resolved && currentTrack.filename) resolved = `/uploads/${currentTrack.filename}`;

    if (!resolved) {
      console.warn("PlayerContext: no src for currentTrack", currentTrack);
      return;
    }

    const finalSrc = resolved.startsWith("http") ? resolved : `${API_BASE}${resolved}`;
    audio.src = finalSrc;
    try {
      audio.load();
    } catch (e) {
      console.warn("audio.load() failed", e);
    }

    // if audio was already playing (user expects continue), try to play
    if (!audio.paused) {
      audio.play().catch((err) => {
        console.warn("audio.play() blocked:", err);
      });
    } else if (isPlaying) {
      // if our isPlaying flag says play, attempt to play
      audio.play().catch((err) => {
        console.warn("audio.play() blocked (isPlaying true):", err);
        setIsPlaying(false);
      });
    }

    console.log("PlayerContext: Loading track:", currentTrack, "resolved src:", finalSrc);
  }, [currentIndex, queue]); // intentionally not depending on isPlaying

  // controls (use audio.paused for toggle to stay in sync)
  const play = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      await audio.play();
      // play event listener will setIsPlaying(true)
    } catch (e) {
      console.warn("play() error:", e);
      setIsPlaying(false);
    }
  };

  const pause = () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      audio.pause();
      // pause event listener will setIsPlaying(false)
    } catch (e) {
      console.warn("pause() error:", e);
      setIsPlaying(false);
    }
  };

  // toggle reads real audio.paused state (more reliable than trusting isPlaying)
  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) play();
    else pause();
  };

  const seek = (time) => {
    const audio = audioRef.current;
    if (!audio || typeof time !== "number") return;
    audio.currentTime = Math.max(0, Math.min(time, audio.duration || time));
    setProgress(audio.currentTime);
  };

  const playQueue = (list = [], index = 0) => {
    if (!Array.isArray(list)) list = [];
    setQueue(list.map((t) => ({ ...t })));
    setCurrentIndex(Math.max(0, Math.min(index, (list || []).length - 1)));
    setIsPlaying(true); // will trigger play on load effect
  };

  const next = () => {
    if (currentIndex < queue.length - 1) setCurrentIndex((i) => i + 1);
  };

  const previous = () => {
    if (currentIndex > 0) setCurrentIndex((i) => i - 1);
  };

  // playlists
  const createPlaylist = (name) => {
    const trimmed = (name || "").trim();
    if (!trimmed) return null;
    const existing = playlists.find((p) => p.name.toLowerCase() === trimmed.toLowerCase());
    if (existing) return existing;
    const newPlaylist = { id: Date.now().toString(), name: trimmed, tracks: [] };
    setPlaylists((prev) => [...prev, newPlaylist]);
    return newPlaylist;
  };

  const addTrackToPlaylistByName = (name, track) => {
    if (!track) return;
    const trimmed = (name || "").trim();
    if (!trimmed) return;
    setPlaylists((prev) => {
      let found = false;
      const updated = prev.map((p) => {
        if (p.name.toLowerCase() === trimmed.toLowerCase()) {
          found = true;
          return { ...p, tracks: [...p.tracks, track] };
        }
        return p;
      });
      if (!found) updated.push({ id: Date.now().toString(), name: trimmed, tracks: [track] });
      return updated;
    });
  };

  const playPlaylist = (playlistId) => {
    const pl = playlists.find((p) => p.id === playlistId);
    if (!pl || !pl.tracks || !pl.tracks.length) return;
    playQueue(pl.tracks, 0);
  };

  const deletePlaylist = (playlistId) => {
    setPlaylists((prev) => {
      const playlist = prev.find((p) => p.id === playlistId);
      if (!playlist) return prev;
      // if currently playing from that playlist, stop playback
      if (playlist.tracks && playlist.tracks.length && currentTrack) {
        const ids = new Set(playlist.tracks.map((t) => t.id).filter(Boolean));
        const names = new Set(playlist.tracks.map((t) => t.filename).filter(Boolean));
        const currentIsFrom =
          (currentTrack.id && ids.has(currentTrack.id)) ||
          (currentTrack.filename && names.has(currentTrack.filename));
        if (currentIsFrom) {
          setQueue([]);
          setCurrentIndex(-1);
          setIsPlaying(false);
        }
      }
      return prev.filter((p) => p.id !== playlistId);
    });
  };

  const value = {
    queue,
    currentIndex,
    currentTrack,
    isPlaying,
    progress,
    duration,

    play,
    pause,
    togglePlayPause,
    seek,
    playQueue,
    next,
    previous,
    playNext: next,
    playPrevious: previous,

    playlists,
    createPlaylist,
    addTrackToPlaylistByName,
    playPlaylist,
    deletePlaylist,
  };

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used inside <PlayerProvider>");
  return ctx;
}
