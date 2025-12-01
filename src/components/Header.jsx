import React from 'react'

export default function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-slate-800 glass">
      <div className="flex-1 max-w-2xl">
        <input
          type="search"
          placeholder="Search songs, artists, albums..."
          className="header-search w-full text-slate-100 placeholder:text-slate-400"
        />
      </div>

      <div className="flex items-center gap-4 ml-4">
        <button
          title="Advanced search"
          className="px-3 py-2 rounded-lg text-slate-200 hover:text-white"
        >
          🔎
        </button>

        <button
          title="Create playlist"
          className="btn-primary"
        >
          + Create Playlist
        </button>

        <button className="text-slate-300 hover:text-white" title="Notifications">🔔</button>
        <button className="text-slate-300 hover:text-white" title="Settings">⚙️</button>

        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-midnight-purple-500 to-glass-purple flex items-center justify-center text-white font-semibold">
          E
        </div>
      </div>
    </header>
  )
}
