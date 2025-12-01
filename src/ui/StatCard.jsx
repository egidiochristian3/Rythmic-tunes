import React from 'react'

/**
 * StatCard
 * Props:
 *  - label: string
 *  - value: number | string
 */
export default function StatCard({ label, value }) {
  return (
    <div className="glass p-6 rounded-lg shadow-soft-glass flex items-center justify-between">
      <div>
        <div className="text-2xl font-bold">{value}</div>
        <div className="text-slate-300">{label}</div>
      </div>
      <div className="text-3xl text-midnight-purple-400">🎵</div>
    </div>
  )
}
