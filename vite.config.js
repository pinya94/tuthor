import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import textosPorPagina from './scripts/vite-textos.mjs'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    textosPorPagina(),
  ],
  build: {
    rolldownOptions: {
      output: {
        // Lo que usan 40 páginas o más va en un solo archivo. Sin esto cada
        // visita pedía 41-47 trocitos (30 de menos de 10 KB) y Vercel corta en
        // un millón de peticiones cada 30 días; así son 5-8 con el mismo peso
        // (medido el 24-dic-2026: juego 47 → 6, examen 41 → 5, portada 35 → 8).
        codeSplitting: { groups: [{ name: 'comun', minShareCount: 40 }] },
      },
    },
  },
})