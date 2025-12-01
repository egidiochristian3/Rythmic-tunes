import React from 'react'

export default function FilterCard({ songs = [] }) {
  const albums = [...new Set(songs.map(s => s.album).filter(Boolean))]
  const genres = [...new Set(songs.map(s => s.genre).filter(Boolean))]

  return (
    <div className="space-y-5">
      
      <div>
        <label className="text-sm text-slate-300">Search by artist</label>
        <input
          className="w-full bg-slate-900/40 px-3 py-2 rounded border border-slate-700 mt-1 text-slate-200"
          placeholder="Enter artist name..."
        />
      </div>

      <div>
        <label className="text-sm text-slate-300">Filter by Album</label>
        <select className="w-full bg-slate-900/40 px-3 py-2 rounded border border-slate-700 mt-1 text-slate-200">
          <option value="">All albums</option>
          {albums.map(a => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-sm text-slate-300">Genres</label>
        <div className="flex flex-wrap gap-2 mt-1">
          {genres.length ? (
            genres.map(g => (
              <button
                key={g}
                className="px-3 py-1 rounded-full bg-slate-700/50 text-sm text-slate-200 hover:bg-slate-600"
              >
                {g}
              </button>
            ))
          ) : (
            <div classname="text-slate-500 text-sm">No genres available</div>
          )}
        </div>
      </div>

      <div>
        <label className="text-sm text-slate-300">Duration Range</label>
        <div className="h-2 bg-slate-700 rounded-full mt-1">
          <div className="h-2 bg-midnight-purple-500 rounded-full" style={{ width: "35%" }}></div>
        </div>
        <div className="text-xs text-slate-400 mt-1">0:00 – 10:00</div>
      </div>

      <div className="pt-2">
        <button className="text-sm text-alice-blue underline">Clear All Filters</button>
      </div>
      
    </div>
  )
}
