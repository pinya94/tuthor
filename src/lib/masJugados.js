// «Los más jugados» de la portada, con datos de verdad (10-dic-2026, el
// usuario: «que aparezcan realmente los más jugados en los más jugados»).
//
// Antes el orden era una lista a mano (data/destacados MAS_JUGADOS) que se
// quedaba vieja, y los escape rooms iban siempre delante. Ahora:
//   · api/ranking-clase.js?que=mas-jugados suma los últimos DIAS días de
//     _estadisticas (solo lo puede leer Admin) y devuelve el orden, con caché
//     de 6 h en Vercel: unas pocas lecturas cada seis horas, no una por visita.
//   · El cliente lo pide una vez por visita y lo guarda en localStorage, para
//     que la siguiente visita salga ya ordenada sin esperar.
//   · MAS_JUGADOS queda como respaldo (prerender, sin red, juegos sin datos).
//
// Puntuación de un juego = lo mayor entre partidas terminadas y partidas
// empezadas: las empezadas solo se cuentan desde el 9-dic y no todos los
// juegos terminan igual, así que ninguna de las dos sola es justa.
import { useEffect, useState } from 'react'
import { GAMES } from './games'

export const DIAS = 14
const CLAVE = 'tuthor_mas_jugados'

const slugDe = ruta => (ruta && ruta.startsWith('/juegos/') ? ruta.slice('/juegos/'.length) : null)

// docs: los documentos _estadisticas/{día} → [{ slug, n }] de más a menos
export function ordenMasJugados(docs) {
  const terminadas = {}, empezadas = {}
  for (const d of docs) {
    for (const [id, v] of Object.entries(d?.juegos ?? {})) {
      const slug = slugDe(GAMES[id]?.route)
      if (slug) terminadas[slug] = (terminadas[slug] ?? 0) + (Number(v?.partidas) || 0)
    }
    for (const [slug, v] of Object.entries(d?.entradas ?? {})) {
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

let pedido = null
function pedir() {
  if (!pedido) {
    pedido = fetch('/api/ranking-clase?que=mas-jugados')
      .then(r => (r.ok ? r.json() : null))
      .then(j => {
        const orden = Array.isArray(j?.orden) ? j.orden.filter(s => typeof s === 'string') : null
        if (orden?.length) try { localStorage.setItem(CLAVE, JSON.stringify(orden)) } catch { /* sin almacenamiento */ }
        return orden
      })
      .catch(() => null)
  }
  return pedido
}

function guardado() {
  try { const v = JSON.parse(localStorage.getItem(CLAVE)); return Array.isArray(v) ? v : null } catch { return null }
}

// Orden de slugs más jugados, o null mientras no se sabe (se usa el respaldo)
export function useMasJugados() {
  const [orden, setOrden] = useState(() => (typeof window === 'undefined' ? null : guardado()))
  useEffect(() => {
    if (import.meta.env.DEV) return // en local no hay /api
    let vivo = true
    pedir().then(o => { if (vivo && o?.length) setOrden(o) })
    return () => { vivo = false }
  }, [])
  return orden
}
