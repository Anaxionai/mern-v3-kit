import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// TODO(task 15): import tailwindcss from '@tailwindcss/vite' and add tailwindcss()
// to the plugins. The packages are installed already.

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Your API allows http://localhost:5173 (WEB_ORIGINS, task 10).
    // If port 5173 is busy, stop with an error instead of moving to 5174.
    port: 5173,
    strictPort: true,
  },
})
