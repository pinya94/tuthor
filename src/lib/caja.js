// Caja sorpresa (25-dic-2026): un avatar, un marco o un banner gratis para
// cada cuenta, UNA sola vez. Quien juega sin cuenta la abre al acabar una
// partida (o en la tienda), ve lo que le ha tocado y se lo queda al
// registrarse. Quien ya tenía cuenta la abre en la tienda.
//
//   · El premio sale del uid. La sesión de invitado conserva el uid al crear
//     la cuenta, así que lo que se enseña es lo que se da; recargar no lo
//     cambia y no hay que guardar nada en el dispositivo.
//   · Las probabilidades se enseñan antes de abrir y salen de aquí.
//   · No se vende ni se repite, y así tiene que seguir: aquí juegan menores, y
//     una caja al azar que se paga (aunque sea con monedas) es otra cosa.
//
// Se guarda al reclamarla: reclamarCaja() en lib/activity.js.
import { useSyncExternalStore } from 'react'
import { CATEGORIAS, RAREZAS, rarezaDe } from '../data/cosmetics'

// De cada 100 cajas. Los míticos no salen: solo se consiguen con monedas.
export const PROBABILIDADES = { basico: 60, raro: 30, legendario: 10 }

// { cat, it, rareza }: todo lo que puede tocar
export const PREMIOS = Object.entries(CATEGORIAS).flatMap(([cat, c]) => c.items
  .filter(it => it.price > 0 && PROBABILIDADES[rarezaDe(it).id])
  .map(it => ({ cat, it, rareza: rarezaDe(it).id })))

// Número de 0 a 1 fijo para cada texto (FNV-1a con mezcla final: sin ella, los
// uid parecidos daban premios parecidos)
function azar(texto) {
  let h = 2166136261
  for (const c of texto) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) }
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16
  return (h >>> 0) / 4294967296
}

// Lo que le toca a esta persona. yaTiene(premio): para no darle algo repetido.
// null solo si ya lo tiene todo.
export function premioDe(uid, yaTiene = () => false) {
  if (!uid) return null
  const tirada = azar(`caja:${uid}`) * 100
  const rarezas = Object.keys(PROBABILIDADES)
  let suma = 0
  const sale = rarezas.find(r => tirada < (suma += PROBABILIDADES[r]))
  // Si ya tiene todo lo de esa rareza, lo mejor que le falte
  for (const r of [sale, ...rarezas.filter(x => x !== sale).reverse()]) {
    const libres = PREMIOS.filter(p => p.rareza === r && !yaTiene(p))
    if (libres.length) return libres[Math.floor(azar(`premio:${uid}`) * libres.length)]
  }
  return null
}

// Se guarda «categoría:id» (p. ej. «avatares:av_fox»)
export const claveDe = premio => `${premio.cat}:${premio.it.id}`
export const premioDeClave = clave => PREMIOS.find(p => claveDe(p) === clave) ?? null

// «60 % básico · 30 % raro · 10 % legendario» (en inglés, el % va pegado)
export const textoProbabilidades = tr => RAREZAS.filter(r => PROBABILIDADES[r.id])
  .map(r => `${PROBABILIDADES[r.id]}${tr({ es: ' %', en: '%', ca: ' %' })} ${tr(r.uno).toLowerCase()}`).join(' · ')

// ── Abrirla ──────────────────────────────────────────────────────────────────
// La pantalla vive en App (components/caja/CajaHost.jsx), no donde se pulsa: la
// tarjeta de la pantalla final desaparece en cuanto la persona entra.
//   uid        sesión de invitado; sin él, la de la cuenta
//   actividad  la partida recién acabada, para guardarla al registrarse
//   vista      ya la abrió en esta visita: va directa al premio
//   espera     no se abre sola: hay que tocarla
const ABRIR = 'tuthor:abrir-caja'
export const abrirCaja = (detalle = {}) => window.dispatchEvent(new CustomEvent(ABRIR, { detail: detalle }))
export function alAbrirCaja(fn) {
  const oye = e => fn(e.detail ?? {})
  window.addEventListener(ABRIR, oye)
  return () => window.removeEventListener(ABRIR, oye)
}

// ¿La ha abierto ya en esta visita sin quedársela? Solo en memoria.
let vista = null
const oyentes = new Set()
export function marcaVista(uid) { vista = uid; oyentes.forEach(f => f()) }
export const useCajaVista = uid => useSyncExternalStore(
  f => { oyentes.add(f); return () => oyentes.delete(f) },
  () => !!uid && vista === uid,
)
