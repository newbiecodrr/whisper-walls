// === PHASE 2: Landing page ===
// Added: hero section with headline, subtext, CTAs, and preview card row
// This is the first thing users see — needs to look impressive

import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ConfessionCard from '../components/ConfessionCard'
import mockConfessions from '../data/mockConfessions'

export default function Landing() {
  // only show first 4 mock confessions as preview cards
  const previewCards = mockConfessions.slice(0, 4)

  return (
    <div className="min-h-screen">
      {/* ── HERO SECTION ── */}
      <section className="flex flex-col items-center justify-center text-center px-4 pt-24 pb-16">
        {/* mono tagline — sets the tone before the big headline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs tracking-[0.25em] text-ink-soft mb-8 uppercase"
        >
          [ anonymous · invite-only · ephemeral ]
        </motion.p>

        {/* main headline in Fraunces — the biggest visual element on the page */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold text-ink leading-tight mb-6"
        >
          The wall<br />
          <span className="italic text-accent">remembers nothing.</span>
        </motion.h1>

        {/* subhead — Newsreader, explains what this is */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-body text-lg sm:text-xl text-ink-soft max-w-xl mb-10 leading-relaxed"
        >
          A private confession wall for your college batch, your office,
          your friend group. Posts fade after a few days. Nobody — not
          even the admin — knows who wrote what.
        </motion.p>

        {/* CTA buttons — bracket style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-6"
        >
          {/* primary CTA — neumorphic accent */}
          <Link
            to="/join"
            className="bracket-btn bg-accent text-paper-card font-semibold px-8 py-3.5 text-sm colored-shadow hover:colored-shadow-hover active:colored-shadow-active transition-all text-center"
            style={{ borderRadius: '6px 8px 6px 8px' }}
          >
            [ join your wall ]
          </Link>

          {/* secondary CTA — neumorphic ink */}
          <Link
            to="/feed"
            className="bracket-btn bg-paper text-ink font-semibold px-8 py-3.5 text-sm paper-shadow hover:paper-shadow-hover active:paper-shadow-active transition-all text-center"
            style={{ borderRadius: '8px 6px 8px 6px' }}
          >
            [ start one for your people ]
          </Link>
        </motion.div>
      </section>

      {/* ── PREVIEW CARD ROW ── */}
      {/* shows a few sample confessions so visitors see what the wall looks like */}
      <section className="px-4 sm:px-8 pb-20">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="font-mono text-xs text-center text-ink-soft tracking-[0.15em] uppercase mb-8"
        >
          — what the wall looks like —
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {previewCards.map((confession, i) => (
            <ConfessionCard
              key={confession.id}
              confession={confession}
              onReact={() => {}} // reactions disabled on landing preview
              index={i}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
