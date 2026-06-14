import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    minify: false  // Disable minification for debugging
  },
  server: {
    port: 3008,
    host: '0.0.0.0'  // Listen on all interfaces for Docker
  }
})