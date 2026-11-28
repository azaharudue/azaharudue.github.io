import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages base path. For user/organization pages (azaharudue.github.io) use '/'.
  // For project pages use '/<repo-name>/'. Override via VITE_BASE_PATH env var.
  base: process.env.VITE_BASE_PATH || '/',
  build: {
    outDir: 'dist',
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
