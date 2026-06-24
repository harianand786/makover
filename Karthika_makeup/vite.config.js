import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  resolve: {
    alias: {
      // Use @/ to reference anything inside src/
      // Example: import hero from '@/assets/hero/bridal_1.webp'
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },

  server: {
    proxy: {
      // All requests to /api are forwarded to Laravel — no CORS needed
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
    },
  },

  build: {
    // Warn when a single asset exceeds 300 kB (default 500 kB is too generous)
    chunkSizeWarningLimit: 300,
    rollupOptions: {
      output: {
        // Keep assets in a predictable nested folder
        assetFileNames: 'assets/[ext]/[name]-[hash][extname]',
      },
    },
  },
})


