// === PHASE 2: Navbar component ===
// Added: top navigation bar with logo + bracket-style nav buttons
// Shows on every page. Sticky so it stays visible when scrolling.

import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Navbar() {
  // useLocation tells us the current page path so we can
  // hide buttons that would link to the page you're already on
  const location = useLocation()

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="sticky top-2 z-50 mx-4 mt-2 flex items-center justify-between px-6 py-4 bg-paper/85 backdrop-blur-[2px] rounded-2xl paper-shadow border border-line/50"
    >
      {/* logo — the middle dot (·) makes it feel whispered and secretive */}
      <Link to="/" className="font-heading text-xl font-semibold text-ink tracking-tight">
        whisper·wall
      </Link>

      <div className="flex items-center gap-3">
        {location.pathname !== '/join' && (
          <Link
            to="/join"
            className="bracket-btn text-xs px-4 py-2 text-ink-soft hover:text-ink transition-colors"
          >
            [ JOIN ]
          </Link>
        )}
        {location.pathname !== '/feed' && (
          <Link
            to="/feed"
            className="bracket-btn text-xs px-4 py-2 text-ink-soft hover:text-ink transition-colors"
          >
            [ START WALL ]
          </Link>
        )}
      </div>
    </motion.nav>
  )
}
