import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/Tourist-Information-System/',
  devtools: {
    apply: 'serve',
  },
  plugins: [react(), tailwindcss()],
})