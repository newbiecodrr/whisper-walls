// === PHASE 1: Vite configuration ===
// Added: Tailwind CSS v4 vite plugin for processing our design tokens
// Note: Tailwind v4 uses a Vite plugin instead of PostCSS — cleaner setup

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    // tailwindcss() hooks into Vite's build pipeline so our @theme tokens
    // and utility classes get compiled into real CSS automatically
    tailwindcss(),
  ],
})
