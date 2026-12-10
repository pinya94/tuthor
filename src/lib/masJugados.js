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
export { ordenMasJugados, diasHasta, DIAS } from './masJugadosOrden.js'

const CLAVE = 'tuthor_mas_jugados'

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
