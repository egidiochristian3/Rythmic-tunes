import React from 'react'

/**
 * SongRow
 * Props:
 *  - song: { filename, title, artist, album, duration }
 *  - onPlay?: function(song)
 */
export default function SongRow({ song = {}, onPlay = () => {} }) {
  const { title, artist, album, duration, filename } = song

  return (
    <div className="p-4 flex items-center gap-4 border-b border-slate-700 hover:bg-slate-800/40 transition">
      <div className="w-12 h-12 bg-gradient-to-br from-midnight-purple-600 to-glass-purple rounded flex items-center justify-center text-white font-semibold">
        🎵
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <div className="truncate">
            <div className="font-medium text-slate-100">{title || filename}</div>
            <div className="text-sm text-slate-400 truncate">{artist || 'Unknown artist'}</div>
          </div>

          <div className="text-sm text-slate-400 ml-4">{duration || '3:21'}</div>
        </div>

        <div className="text-xs text-slate-500 mt-1 truncate">{album || ''}</div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onPlay(song)}
          className="px-3 py-1 bg-midnight-purple-500 hover:bg-midnight-purple-600 rounded text-white"
          title="Play"
        >
          ▶
        </button>
        <button className="px-2 py-1 bg-slate-800 rounded text-slate-300" title="More">⋯</button>
      </div>
    </div>
  )
}
