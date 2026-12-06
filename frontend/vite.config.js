import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Alles wat met /api begint stuurt Vite door naar mijn ASP.NET Core-API.
    // Voor de browser lijkt het dan alsof alles van localhost:5173 komt (geen CORS nodig).
    proxy: {
      '/api': 'http://localhost:5064',
    },
  },
})
