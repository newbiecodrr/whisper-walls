// === PHASE 3: Feed page ===
// Added: masonry grid of confession cards with reactions and compose button
// State: confessions array lives here (lifted up from individual cards)
// and gets saved to localStorage so they survive a page refresh.

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import ConfessionCard from '../components/ConfessionCard'
import Composer from '../components/Composer'
import EmptyState from '../components/EmptyState'
import mockConfessions from '../data/mockConfessions'

// key for localStorage — all confessions get saved here
const STORAGE_KEY = 'whisperwall-confessions'

// helper: load confessions from localStorage, or use mock data as default
function loadConfessions() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return JSON.parse(saved)
  } catch (e) {
    // if localStorage is corrupted or unavailable, fall back to mocks
    console.warn('Could not load from localStorage:', e)
  }
  return mockConfessions
}

export default function Feed() {
  const [confessions, setConfessions] = useState(loadConfessions)
  const [composerOpen, setComposerOpen] = useState(false)
  const [focusedConfession, setFocusedConfession] = useState(null)

  // save to localStorage whenever confessions change
  // useEffect watches the confessions array — any add/react triggers a save
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(confessions))
  }, [confessions])

  // handle reaction click — finds the right confession and bumps the count
  // this is an example of "lifting state up": the ReactionBar component
  // doesn't own the data, it just calls this function with the id + key
  const handleReact = (confessionId, reactionType) => {
    setConfessions((prev) =>
      prev.map((c) => {
        if (c.id === confessionId) {
          return {
            ...c,
            reactions: {
              ...c.reactions,
              [reactionType]: c.reactions[reactionType] + 1,
            },
          }
        }
        return c
      })
    )
    
    // update focused confession if it's currently open so it stays in sync
    if (focusedConfession && focusedConfession.id === confessionId) {
      setFocusedConfession((prev) => ({
        ...prev,
        reactions: {
          ...prev.reactions,
          [reactionType]: prev.reactions[reactionType] + 1,
        }
      }))
    }
  }

  const handleDelete = (id) => {
    setConfessions((prev) => prev.filter((c) => c.id !== id))
    if (focusedConfession?.id === id) {
      setFocusedConfession(null)
    }
  }

  // handle new confession from Composer
  function handleNewConfession(newConfession) {
    // add to the beginning so it shows up at the top
    setConfessions(prev => [newConfession, ...prev])
  }

  return (
    <div className="min-h-screen px-4 sm:px-8 py-8 max-w-5xl mx-auto">
      {confessions.length === 0 ? (
        <EmptyState onCompose={() => setComposerOpen(true)} />
      ) : (
        // Stacked sticky layout: cards roll up as you scroll and stick to the screen.
        // The top offset increases slightly per card so they look like a stacked deck.
        <div className="flex flex-col gap-12 max-w-2xl mx-auto pb-64 pt-8">
          <AnimatePresence mode="popLayout">
            {confessions.map((confession, i) => (
              <motion.div
                key={confession.id}
                layout
                exit={{ opacity: 0, x: 200, scale: 0.8 }}
                className="sticky z-10"
                style={{ top: `calc(100px + ${i * 4}px)` }}
              >
                <ConfessionCard
                  confession={confession}
                  onReact={handleReact}
                  onDelete={handleDelete}
                  onClick={() => setFocusedConfession(confession)}
                  index={i}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Focused Confession Modal */}
      <AnimatePresence>
        {focusedConfession && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-paper/80 backdrop-blur-[2px]"
            onClick={() => setFocusedConfession(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              className="w-full max-w-lg cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              <ConfessionCard
                confession={focusedConfession}
                onReact={handleReact}
                onDelete={handleDelete}
                index={0}
                isFocused={true}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* floating compose button — fixed to bottom-right corner */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setComposerOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-accent text-paper-card rounded-full flex items-center justify-center cursor-pointer border-none paper-shadow hover:paper-shadow-hover transition-shadow"
      >
        <Plus size={24} />
      </motion.button>

      {/* composer modal */}
      <Composer
        isOpen={composerOpen}
        onClose={() => setComposerOpen(false)}
        onSubmit={handleNewConfession}
      />
    </div>
  )
}
