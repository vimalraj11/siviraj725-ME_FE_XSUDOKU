import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The assessment opens http://localhost:5173, so keep the dev server on that port.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true },
})
