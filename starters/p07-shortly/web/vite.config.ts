import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // The API allows http://localhost:5173 (WEB_ORIGINS, task 25).
    // If port 5173 is busy, stop with an error instead of moving to 5174.
    port: 5173,
    strictPort: true,
  },
})
