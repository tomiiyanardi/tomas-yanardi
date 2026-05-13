import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite ahora usará PostCSS automáticamente, no necesitas declarar Tailwind aquí.
export default defineConfig({
  plugins: [react()],
})