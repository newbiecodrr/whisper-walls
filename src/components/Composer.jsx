// === PHASE 4: Composer component ===
// Added: modal for writing new confessions
// Features: notebook-lined textarea, rotating placeholder text,
// character counter, mood selector, submit to feed

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { MOOD_OPTIONS } from '../data/mockConfessions'

// these rotate every few seconds as placeholder text
const PLACEHOLDERS = [
  "i need to get this off my chest...",
  "nobody here knows who i am so...",
  "okay fine, the truth is...",
  "i can't say this out loud but...",
  "here's what i really think...",
]

const MAX_CHARS = 500

export default function Composer({ isOpen, onClose, onSubmit }) {
  const [text, setText] = useState('')
  const [mood, setMood] = useState('confession')
  const [placeholderIndex, setPlaceholderIndex] = useState(0)

  // rotate placeholder text every 3 seconds
  // useEffect runs the interval when the modal is open,
  // and cleans it up (clearInterval) when it closes
  useEffect(() => {
    if (!isOpen) return
    const interval = setInterval(() => {
      setPlaceholderIndex(prev => (prev + 1) % PLACEHOLDERS.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [isOpen])

  // how many chars left — turns accent color when getting close to limit
  const charsLeft = MAX_CHARS - text.length
  const isNearLimit = charsLeft <= 50

  function handleSubmit() {
    if (text.trim().length === 0) return
    // build the confession object and pass it up to the parent (Feed page)
    // this is "lifting state up" — Composer doesn't own the confessions array,
    // it just tells the parent "here's a new one"
    onSubmit({
      id: 'user-' + Date.now(),
      text: text.trim(),
      mood,
      reactions: { eyes: 0, fire: 0, cry: 0, skull: 0 },
      timestamp: Date.now(),
    })
    // reset the form
    setText('')
    setMood('confession')
    onClose()
  }

  return (
    // AnimatePresence lets us animate the modal in AND out
    // (without it, the exit animation wouldn't play)
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/30"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={e => e.stopPropagation()}
            className="bg-paper-card w-full max-w-lg paper-shadow p-6"
            style={{ borderRadius: '12px 14px 10px 16px' }}
          >
            {/* close button */}
            <div className="flex justify-end mb-2">
              <button
                onClick={onClose}
                className="text-ink-soft hover:text-ink cursor-pointer bg-transparent border-none p-1"
              >
                <X size={18} />
              </button>
            </div>

            {/* textarea — styled like lined notebook paper */}
            <textarea
              value={text}
              onChange={e => {
                // controlled input: React owns the value, not the DOM
                if (e.target.value.length <= MAX_CHARS) {
                  setText(e.target.value)
                }
              }}
              placeholder={PLACEHOLDERS[placeholderIndex]}
              className="w-full h-48 resize-none bg-transparent border-none outline-none font-body text-lg text-ink notebook-lines placeholder:text-ink-soft/40 p-0"
            />

            {/* character counter — mono font, turns accent when near limit */}
            <div className="flex justify-end mb-4">
              <span className={`font-mono text-xs ${isNearLimit ? 'text-accent font-semibold' : 'text-ink-soft'}`}>
                {charsLeft} chars left
              </span>
            </div>

            {/* mood selector — stamp-style toggle buttons, only one active at a time */}
            <div className="flex flex-wrap gap-2 mb-4">
              {MOOD_OPTIONS.map(option => (
                <button
                  key={option.id}
                  onClick={() => setMood(option.id)}
                  className={`bracket-btn text-[10px] uppercase tracking-widest px-3 py-1.5 border transition-all ${
                    mood === option.id
                      ? 'border-accent bg-accent-soft/40 text-ink'
                      : 'border-line text-ink-soft hover:border-ink-soft'
                  }`}
                  style={{ borderRadius: '3px' }}
                >
                  {option.icon} {option.label}
                </button>
              ))}
            </div>

            {/* reminder strip */}
            <p className="font-mono text-[10px] text-ink-soft/60 mb-4 tracking-wide">
              No names. No identifying details. Be a decent human.
            </p>

            {/* submit button */}
            <button
              onClick={handleSubmit}
              disabled={text.trim().length === 0}
              className="bracket-btn w-full bg-accent text-paper-card font-semibold py-3 text-sm colored-shadow hover:colored-shadow-hover active:colored-shadow-active transition-all disabled:opacity-40 disabled:cursor-not-allowed border-none"
              style={{ borderRadius: '6px 8px 6px 8px' }}
            >
              [ post it — nobody will know ]
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
