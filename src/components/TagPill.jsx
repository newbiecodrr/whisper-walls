// === PHASE 3: TagPill component ===
// Added: stamp-style mood label for confession cards
// Each pill gets a slight rotation so it looks hand-stamped, not machine-perfect

import { MOOD_OPTIONS } from '../data/mockConfessions'

export default function TagPill({ mood }) {
  // find the label + icon for this mood from our constants
  const moodConfig = MOOD_OPTIONS.find(m => m.id === mood) || MOOD_OPTIONS[0]

  // different rotation per mood — deterministic so it doesn't
  // jump around on re-render
  const rotations = {
    'confession': '-1.5deg',
    'rant': '1deg',
    'hot-take': '-0.5deg',
    'secret': '1.5deg',
  }

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-mono font-medium uppercase tracking-widest border border-line rounded-sm text-ink-soft bg-paper"
      style={{ transform: `rotate(${rotations[mood] || '0deg'})` }}
    >
      <span className="text-xs">{moodConfig.icon}</span>
      {moodConfig.label}
    </span>
  )
}
