// === PHASE 3: ReactionBar component ===
// Added: 4 emoji reaction buttons (👀🔥😭💀) with counts
// Uses Framer Motion whileTap for the satisfying bounce on click

import { motion } from 'framer-motion'

const REACTION_EMOJIS = {
  eyes: '👀',
  fire: '🔥',
  cry: '😭',
  skull: '💀',
}

export default function ReactionBar({ reactions, onReact }) {
  return (
    <div className="flex items-center gap-3">
      {Object.entries(REACTION_EMOJIS).map(([key, emoji]) => (
        <motion.button
          key={key}
          // bounce effect: scale jumps to 1.3 on tap, spring snaps it back
          whileTap={{ scale: 1.3 }}
          transition={{ type: 'spring', stiffness: 500, damping: 15 }}
          onClick={() => onReact(key)}
          className="flex items-center gap-1 text-sm cursor-pointer bg-transparent border-none p-0 select-none"
        >
          <span>{emoji}</span>
          {reactions[key] > 0 && (
            <span className="font-mono text-[11px] text-ink-soft">
              {reactions[key]}
            </span>
          )}
        </motion.button>
      ))}
    </div>
  )
}
