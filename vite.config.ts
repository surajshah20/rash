import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  publicDir: 'public',
  server: {
    watch: {
      ignored: ['**/references/**'],
    },
  },
  build: {
    rollupOptions: {
      external: [/^\/references\//],
    },
  },
})
