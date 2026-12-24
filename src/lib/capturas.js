import { ANCHO, CAPTURAS } from '../data/capturas'

// La captura del juego en ese idioma (o en castellano) con su nombre y su
// línea, o null. Los textos van en data/capturas.js y no se leen de las fichas
// (infoJuegosFichas pesa casi 1 MB): lo usan las páginas de estudio.
export function rutaCaptura(slug, lang = 'es') {
  const c = CAPTURAS[slug]
  if (!c) return null
  const l = c[lang] ? lang : 'es'
  const [h, titulo, sub] = c[l]
  return { src: `/capturas/${l}/juego-${slug}.webp`, w: ANCHO, h, titulo, sub }
}
