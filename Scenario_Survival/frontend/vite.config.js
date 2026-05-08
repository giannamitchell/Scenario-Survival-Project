import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import path from 'path'

export default defineConfig({
  logLevel: 'error',
  plugins: [
    react(),
  ],
  base: '/static/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  // ADD THIS NEW SERVER BLOCK:
  server: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000', // Points to your Django server
        changeOrigin: true,
      }
    }
  }
});