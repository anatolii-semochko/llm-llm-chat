import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    minify: false
  },
  server: {
    port: 3031,
    host: '0.0.0.0',
    proxy: {
      '/api': 'http://localhost:3007',
    },
  },
})