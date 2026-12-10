import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // Registry components (Originkit, shadcn-style) commonly import from "@/...".
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
