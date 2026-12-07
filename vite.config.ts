import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative asset paths, so the site works at a domain root or in a sub-folder. Pages are prerendered
// into their own folders (product/, growth/ ...) by scripts/prerender.mjs, which adjusts the paths there.
export default defineConfig({
  plugins: [react()],
  base: './',
})
