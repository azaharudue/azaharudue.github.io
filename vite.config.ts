import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // azaharudue.github.io is a user/organization Pages repo: the site root is '/'.
  // The portfolio is published at /portfolio/, so the built asset URLs need that base.
  // Override via VITE_BASE_PATH if the publish path changes.
  base: process.env.VITE_BASE_PATH || '/portfolio/',
  build: {
    // Pages source is branch `main`, path `/`; output must be committed at `portfolio/`
    // so https://azaharudue.github.io/portfolio/ serves index.html.
    outDir: 'portfolio',
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
