import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import optimizeImages from './scripts/vite-optimize-images.js'

export default defineConfig({
  plugins: [react(), optimizeImages()],
})
