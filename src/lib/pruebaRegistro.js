// Prueba A/B de la invitación a registrarse al acabar una partida (petición
// del usuario, 14-dic-2026): ¿qué trae más registros, guardar las MONEDAS o
// guardar el puesto en el RANKING? Mismo sitio, mismo tamaño y mismo botón;
// solo cambia el mensaje (components/InvitaRegistro.jsx).
//
// La variante sale del uid de la sesión anónima del invitado, la misma que ya
// usa el ranking: cada persona ve siempre la misma y no se guarda nada más en
// su dispositivo. Los recuentos van a _estadisticas/{día}.registro.{variante}
// = { vistas, clics, altas }, una vez por visita, y se ven en /admin.
// «altas» cuenta cualquier cuenta nueva de quien vio la invitación en esa
// visita, aunque se registre desde otro botón.
import { registrarInvitacion } from './estadisticasInternas'
import { trackEvent } from './analytics'

export const VARIANTES = ['monedas', 'ranking']
// El 17-dic-2026 cambió el mensaje del ranking (ya no promete salir con tu
// nombre: todos salen con apodo), así que la cuenta vuelve a empezar ahí.
export const INICIO_PRUEBA = '2026-12-17'

export function varianteDe(uid) {
  if (!uid) return null
  let h = 2166136261
  for (const c of `registro:${uid}`) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0 }
  return VARIANTES[(h >>> 16) & 1]
}

// En memoria: se pierde al recargar, como las partidas de la visita
const visita = { variante: null, hechos: new Set() }

function apunta(paso) {
  if (!visita.variante || visita.hechos.has(paso)) return
  visita.hechos.add(paso)
  trackEvent('invita_registro', { variante: visita.variante, paso })
  registrarInvitacion(visita.variante, paso)
}
export function apuntarVista(variante) {
  if (!VARIANTES.includes(variante)) return
  visita.variante = variante
  apunta('vistas')
}
export const apuntarClic = () => apunta('clics')
export const apuntarAlta = () => apunta('altas')

// ¿Es ya una diferencia de verdad? Compara dos proporciones (z de 95 %) y
// exige al menos 100 vistas por lado. Devuelve la variante ganadora o null.
export function ganadora(a, b, paso = 'clics') {
  const na = a?.vistas ?? 0, nb = b?.vistas ?? 0
  if (na < 100 || nb < 100) return null
  const xa = a[paso] ?? 0, xb = b[paso] ?? 0
  if (xa + xb < 10) return null
  const p = (xa + xb) / (na + nb)
  const z = (xa / na - xb / nb) / Math.sqrt(p * (1 - p) * (1 / na + 1 / nb))
  return Math.abs(z) >= 1.96 ? (z > 0 ? 'a' : 'b') : null
}
