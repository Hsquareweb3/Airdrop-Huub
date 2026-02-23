import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 8080,
    host: true,
    allowedHosts: ['.nodeops.app']
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: true
  }
})