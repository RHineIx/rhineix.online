import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the built site works from the domain root
// (rhineix.online) and from any GitHub Pages path alike.
export default defineConfig({
  plugins: [react()],
  base: './',
})
