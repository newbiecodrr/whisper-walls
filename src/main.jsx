// === PHASE 1: React entry point ===
// Mounts our app into the #root div. BrowserRouter wraps everything
// so we can have multiple pages (/join, /feed, /new) without full
// page reloads — that's what "single page app" means.

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
