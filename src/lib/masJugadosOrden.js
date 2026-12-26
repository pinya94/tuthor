// Cálculo puro del orden de «Los más jugados» (ver masJugados.js). Aparte y
// sin React porque lo importa también api/ranking-clase.js, que corre en Node
// como ESM: ahí las rutas relativas necesitan su extensión (.js). Con
// './games' sin extensión la función entera reventaba al cargar
// (FUNCTION_INVOCATION_FAILED) y se llevaba por delante los retos de clase.
import { GAMES } from './games.js'

export const DIAS = 14
// Una variante con página propia («quien-es-quien/cientificas») suma a su juego
const base = id => id.split('/')[0]
const slugDe = ruta => (ruta && ruta.startsWith('/juegos/') ? ruta.slice('/juegos/'.length) : null)

// docs: los documentos _estadisticas/{día} → [{ slug, n }] de más a menos
export function ordenMasJugados(docs) {
  const terminadas = {}, empezadas = {}
  for (const d of docs) {
    for (const [id, v] of Object.entries(d?.juegos ?? {})) {
      const slug = slugDe(GAMES[base(id)]?.route)
      if (slug) terminadas[slug] = (terminadas[slug] ?? 0) + (Number(v?.partidas) || 0)
    }
    for (const [ruta, v] of Object.entries(d?.entradas ?? {})) {
      const slug = base(ruta)
      empezadas[slug] = (empezadas[slug] ?? 0) + (Number(v?.empezadas) || 0)
    }
  }
  const slugs = new Set([...Object.keys(terminadas), ...Object.keys(empezadas)])
  return [...slugs]
    .map(slug => ({ slug, n: Math.max(terminadas[slug] ?? 0, empezadas[slug] ?? 0) }))
    .filter(x => x.n > 0)
    .sort((a, b) => b.n - a.n || a.slug.localeCompare(b.slug))
}

// Los días (AAAA-MM-DD, hora de España) que entran en la cuenta
export function diasHasta(hoy, n = DIAS) {
  const [y, m, d] = hoy.split('-').map(Number)
  return Array.from({ length: n }, (_, i) => new Date(Date.UTC(y, m - 1, d - i)).toISOString().slice(0, 10))
}

