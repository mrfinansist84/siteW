import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    target: ['es2020', 'safari14', 'ios14'],
    cssTarget: ['safari14', 'ios14'],
  },
  server: {
    allowedHosts: ['wedding-planning-sitew-5ed84fcabf4e0fed.v0.build'],
  },
})
