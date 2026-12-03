import path from 'path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  // Where /api is forwarded. Default: backend on this machine. To use a teammate's
  // backend, set VITE_PROXY_TARGET in .env (e.g. http://192.168.1.20:3002).
  const env = loadEnv(mode, process.cwd(), '')
  const apiTarget = env.VITE_PROXY_TARGET || 'http://localhost:3002'

  return {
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
        '/api': apiTarget,
      },
    },
  }
})
