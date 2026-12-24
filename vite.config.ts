import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['demo.ebaad.me', 'edmonton.ebaad.me'],
    proxy: {
      "/api": "http://127.0.0.1:3001",
    },
  },
  preview: {
    host: '192.168.1.89',
    port: 5173,
    strictPort: true,
    allowedHosts: ['demo.ebaad.me', 'edmonton.ebaad.me'],
    proxy: {
      "/api": "http://127.0.0.1:3001",
    },
  },
})
