import { use } from 'react'
import { pide } from 'virtual:textos/fichas'

// La ficha de un juego en sus idiomas, { es, en, ca }, o null si no existe.
// Los juegos que solo funcionan en castellano no traen en ni ca. Va en su
// propio archivo: ver scripts/vite-textos.mjs.
export function useFichas(slug) {
  const texto = pide(slug)
  return texto instanceof Promise ? use(texto) : texto
}
