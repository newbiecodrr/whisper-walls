// === PHASE 5: Join page ===
// Added: "Get in." page with invite code / work email tabs
// Since there's no backend, any non-empty code just navigates to the feed.

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Join() {
  // which tab is active — 'code' or 'email'
  const [activeTab, setActiveTab] = useState('code')
  const [inviteCode, setInviteCode] = useState('')
  const [email, setEmail] = useState('')
  const [unlocking, setUnlocking] = useState(false)
  const navigate = useNavigate()

  function handleUnlock() {
    // basic check — just needs to not be empty
    const value = activeTab === 'code' ? inviteCode : email
    if (value.trim().length === 0) return

    // play a short "unlocking" animation before navigating
    setUnlocking(true)
    setTimeout(() => {
      navigate('/feed')
    }, 800)
  }

  return (
    <div className="min-h-screen flex flex-col items-center px-4 pt-16">
      {/* headline */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="font-heading text-5xl sm:text-6xl font-bold text-ink mb-3"
      >
        Get in.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-body text-lg text-ink-soft mb-10"
      >
        Each wall lives behind its own door.
      </motion.p>

      {/* tab switcher */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex gap-4 mb-8"
      >
        <button
          onClick={() => setActiveTab('code')}
          className={`bracket-btn text-xs px-5 py-2.5 transition-all ${
            activeTab === 'code'
              ? 'bg-paper-card text-ink paper-shadow-active'
              : 'bg-paper-card text-ink-soft paper-shadow hover:paper-shadow-hover'
          }`}
          style={{ borderRadius: '8px' }}
        >
          [ invite code ]
        </button>
        <button
          onClick={() => setActiveTab('email')}
          className={`bracket-btn text-xs px-5 py-2.5 transition-all ${
            activeTab === 'email'
              ? 'bg-paper-card text-ink paper-shadow-active'
              : 'bg-paper-card text-ink-soft paper-shadow hover:paper-shadow-hover'
          }`}
          style={{ borderRadius: '8px' }}
        >
          [ work/college email ]
        </button>
      </motion.div>

      {/* form card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={unlocking ? { opacity: 0, scale: 0.95, y: -10 } : { opacity: 1, y: 0 }}
        transition={{ duration: unlocking ? 0.5 : 0.6, delay: unlocking ? 0 : 0.3 }}
        className="w-full max-w-md bg-paper-card paper-shadow p-8"
        style={{ borderRadius: '12px 14px 10px 16px' }}
      >
        {activeTab === 'code' ? (
          // invite code tab
          <div>
            <label className="block font-mono text-[11px] tracking-widest text-ink-soft uppercase mb-3">
              Invite Code
            </label>
            <input
              type="text"
              value={inviteCode}
              onChange={e => setInviteCode(e.target.value.toUpperCase())}
              placeholder="XXXX-XXXX"
              className="w-full bg-transparent border-b-2 border-line text-ink font-mono text-2xl tracking-[0.2em] py-3 outline-none focus:border-accent transition-colors placeholder:text-ink-soft/30"
            />
            <p className="font-body text-sm text-ink-soft italic mt-3">
              this code only works for one wall.
            </p>
          </div>
        ) : (
          // email tab
          <div>
            <label className="block font-mono text-[11px] tracking-widest text-ink-soft uppercase mb-3">
              Work / College Email
            </label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@yourplace.edu"
              className="w-full bg-transparent border-b-2 border-line text-ink font-body text-lg py-3 outline-none focus:border-accent transition-colors placeholder:text-ink-soft/30"
            />
            <p className="font-body text-sm text-ink-soft italic mt-3">
              we'll match you with your org's wall.
            </p>
          </div>
        )}

        {/* unlock button */}
        <button
          onClick={handleUnlock}
          disabled={unlocking}
          className="bracket-btn mt-6 w-full sm:w-auto bg-accent text-paper-card font-semibold px-8 py-3 text-sm colored-shadow hover:colored-shadow-hover active:colored-shadow-active transition-all border-none disabled:opacity-60"
          style={{ borderRadius: '6px 8px 6px 8px' }}
        >
          {unlocking ? '[ unlocking... ]' : '[ unlock ]'}
        </button>
      </motion.div>
    </div>
  )
}
