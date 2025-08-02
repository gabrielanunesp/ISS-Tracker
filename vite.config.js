import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/iss-now': {
        target: 'http://api.open-notify.org',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/iss-now/, '/iss-now'),
      },
      '/astros': {
        target: 'http://api.open-notify.org',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/astros/, '/astros'),
      },
    },
  },
})
