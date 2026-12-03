import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['wedding-planning-sitew-5ed84fcabf4e0fed.v0.build'],
  },
})
