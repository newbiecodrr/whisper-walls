// === PHASE 6: EmptyState component ===
// Added: shown when the confession list is empty
// Encourages the user to be the first to post

import { motion } from 'framer-motion'

export default function EmptyState({ onCompose }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center justify-center py-24 px-4 text-center"
    >
      {/* simple sketch-style illustration — just text art, no image needed */}
      <div className="text-6xl mb-6 opacity-30">📌</div>

      <h2 className="font-heading text-2xl text-ink mb-2">
        This wall is blank.
      </h2>
      <p className="font-body text-lg text-ink-soft mb-8">
        Someone's gotta go first.
      </p>

      <button
        onClick={onCompose}
        className="bracket-btn bg-accent text-paper-card font-semibold px-6 py-3 text-sm colored-shadow hover:colored-shadow-hover active:colored-shadow-active transition-all border-none"
        style={{ borderRadius: '6px 8px 6px 8px' }}
      >
        [ write something ]
      </button>
    </motion.div>
  )
}
