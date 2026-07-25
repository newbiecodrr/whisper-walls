// === PHASE 3: ConfessionCard component ===
// Added: the main visual element — each anonymous confession is one card
// Styled to look like paper pinned to a corkboard:
//   - irregular border-radius (not a perfect rectangle)
//   - slight random rotation (looks hand-placed)
//   - layered shadow (feels physical)
//   - on hover: straightens out and lifts

import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Flag } from 'lucide-react'
import TagPill from './TagPill'
import ReactionBar from './ReactionBar'

// simple relative time — "2h ago", "5h ago" etc.
// not using a library because this is simple enough
export default function ConfessionCard({ confession, onReact, onDelete, onClick, index, isFocused = false }) {
  // random slight rotation so they look hastily pinned to the wall
  const rotation = useMemo(() => {
    // keeping it between -3 and +3 degrees
    return Math.random() * 6 - 3
  }, [])

  // helper to get a nice relative time string
  const getRelativeTime = (timestamp) => {
    const mins = Math.floor((Date.now() - timestamp) / 60000)
    if (mins < 60) return `${mins}m ago`
    const hours = Math.floor(mins / 60)
    if (hours < 24) return `${hours}h ago`
    return `${Math.floor(hours / 24)}d ago`
  }

  // helper for irregular border radii (adds to the physical zine feel)
  const getCardRadius = (i) => {
    const options = [
      '2px 8px 3px 6px',
      '6px 2px 8px 3px',
      '4px 6px 2px 7px',
      '8px 3px 5px 2px',
    ]
    return options[i % options.length]
  }

  return (
    <motion.article
      // entrance: fade in + scale up + rotate to final position
      initial={!isFocused ? { opacity: 0, scale: 0.9, rotate: rotation - 10, y: 40 } : {}}
      whileInView={!isFocused ? { opacity: 1, scale: 1, rotate: rotation, y: 0 } : {}}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay: !isFocused ? index * 0.08 : 0,
        ease: [0.23, 1, 0.32, 1], // custom spring-like ease
      }}
      // hover: straighten out + zoom in
      whileHover={!isFocused ? {
        rotate: 0,
        scale: 1.05,
        zIndex: 50,
        transition: { duration: 0.3, ease: 'easeOut' },
      } : {}}
      // drag to delete
      drag={!isFocused ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.8}
      onDragEnd={(event, info) => {
        if (!isFocused && onDelete && info.offset.x > 100) {
          onDelete(confession.id)
        }
      }}
      onClick={!isFocused ? onClick : undefined}
      className={`group relative bg-paper-card p-6 paper-shadow transition-shadow duration-300 break-inside-avoid mb-4 ${
        !isFocused ? 'hover:paper-shadow-hover cursor-pointer' : ''
      }`}
      style={{ borderRadius: getCardRadius(index) }}
    >
      <div className="flex justify-between items-start mb-4">
        <TagPill moodId={confession.mood} />
        
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-ink-soft opacity-70">
            {getRelativeTime(confession.timestamp)}
          </span>
          {/* flag button just for show right now */}
          <button 
            className="text-ink-soft hover:text-accent transition-colors" 
            title="Report"
            onClick={(e) => {
              e.stopPropagation()
            }}
          >
            <Flag size={14} />
          </button>
        </div>
      </div>

      <p className="font-body text-lg leading-relaxed text-ink mb-8 whitespace-pre-wrap">
        {confession.text}
      </p>

      {/* Reusable reaction bar component */}
      <ReactionBar 
        reactions={confession.reactions} 
        onReact={(reactionType) => {
          onReact(confession.id, reactionType)
        }} 
      />
    </motion.article>
  )
}
