import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import mkcert from 'vite-plugin-mkcert'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: false, // Optional: Set to true to allow access from other devices
    port: 3000, // Change the port if needed
  }
})
