import path from 'path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  server: {
    // The session cookie is SameSite=Strict: calling /api through the dev server
    // keeps the browser and the API on the same origin.
    proxy: {
      '/api': 'http://localhost:3002',
    },
  },
})