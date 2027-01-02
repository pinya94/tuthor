// Prueba de la invitación a registrarse al acabar una partida (petición del
// usuario, 14-dic-2026): ¿qué trae más registros? Mismo sitio y mismo tamaño;
// cambia lo que se ofrece (components/InvitaRegistro.jsx):
//   monedas  guardar las monedas
//   ranking  guardar el puesto con tu nombre
//   caja     abrir la caja sorpresa y quedarte lo que salga (25-dic-2026)
//
// La variante sale del uid de la sesión anónima del invitado, la misma que ya
// usa el ranking: cada persona ve siempre la misma y no se guarda nada más en
// su dispositivo. Los recuentos van a _estadisticas/{día}.registro.{variante}
// = { vistas, clics, google, altas }, una vez por visita, y se ven en /admin.
//   clics   pulsa la invitación (en «caja», abre la caja: no es lo mismo que
//           querer registrarse, así que las variantes se comparan por ALTAS)
//   google  pulsa «Continuar con Google»
//   altas   cuenta nueva de quien vio la invitación en esa visita, aunque se
//           registre desde otro botón
// «tienda» se cuenta igual y aparte: visitas sin cuenta a la tienda.
import { registrarInvitacion, registrarSitios, haySesion } from './estadisticasInternas'
import { trackEvent } from './analytics'

export const VARIANTES = ['monedas', 'ranking', 'caja']
// ?invita=caja (o monedas, o ranking) en la dirección del juego: para ver cada
// una sin que cuente
export const FORZADA = VARIANTES.find(v => v === new URLSearchParams(globalThis.location?.search).get('invita'))
export const INICIO_PRUEBA = '2026-12-14'
// De cada 100 personas, cuántas ven la caja; el resto, monedas o ranking a
// medias, como antes. Con 100 se acaba la prueba y la ve todo el mundo.
export const REPARTO_CAJA = 50

export function varianteDe(uid) {
  if (!uid) return null
  let h = 2166136261
  for (const c of `registro:${uid}`) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0 }
  // Con otros bits: quien no entra en la caja sigue viendo la que ya veía
  if ((h >>> 20) % 100 < REPARTO_CAJA) return 'caja'
  return VARIANTES[(h >>> 16) & 1]
}

// En memoria: se pierde al recargar, como las partidas de la visita
const visita = new Map() // canal (variante o 'tienda') → pasos ya contados

function apunta(canal, paso) {
  const hechos = visita.get(canal)
  if (!hechos || hechos.has(paso)) return
  hechos.add(paso)
  trackEvent('invita_registro', { variante: canal, paso })
  registrarInvitacion(canal, paso)
}
export function apuntarVista(canal) {
  if (canal !== 'tienda' && !VARIANTES.includes(canal)) return
  if (!visita.has(canal)) visita.set(canal, new Set())
  apunta(canal, 'vistas')
}
export const apuntarClic = canal => apunta(canal, 'clics')
export const apuntarGoogle = () => { for (const c of visita.keys()) apunta(c, 'google') }
export const apuntarAlta = () => { for (const c of visita.keys()) apunta(c, 'altas') }

// ── Por dónde se registra la gente (2-ene-2027) ─────────────────────────────
// Lo de arriba solo sigue a quien ve la invitación, y casi todas las cuentas
// nuevas llegaban por otros botones. Esto cuenta el camino de todos, según el
// SITIO desde el que se llega al botón de Google (prop `sitio` de AuthModal y
// EntrarConGoogle), una vez por visita y sin decir quién:
//   abre    tiene delante el botón de Google (en la caja, al salir el premio)
//   google  lo pulsa
//   nueva   acaba con cuenta nueva
//   vuelve  ya tenía cuenta
//   cierra  vuelve de la ventana de Google sin entrar
//   falla   un error; su código se suma en `errores`
export const SITIOS = ['caja', 'final', 'ranking', 'menu', 'tienda', 'top', 'diario', 'amigos', 'reto', 'novedades', 'familias', 'profes', 'acceso']
export const PASOS_SITIO = ['abre', 'google', 'nueva', 'vuelve', 'cierra', 'falla']

const contados = new Set() // «sitio paso»
let cola = [] // lo que espera a que haya sesión

export function apuntarSitio(sitio, paso, error = null) {
  const clave = `${sitio} ${paso}`
  if (FORZADA || !SITIOS.includes(sitio) || contados.has(clave)) return
  contados.add(clave)
  cola.push({ sitio, paso, error })
  escribirSitios()
}
// Quien abre la ventana sin haber jugado no tiene sesión, y aquí no se le crea
// una: con la ventana de Google a medias se pisarían. Se escribe cuando entra o
// empieza una partida (AuthContext); si se va antes, no se cuenta.
export function escribirSitios() {
  if (!cola.length || !haySesion()) return
  const pasos = cola
  cola = []
  registrarSitios(pasos)
}

// Suma los días ({ id, registro }) para el panel: una fila por sitio, primero
// los que más cuentas traen, y los códigos de error de más a menos.
export function resumenSitios(dias) {
  const filas = {}, errores = {}
  for (const d of dias) {
    for (const [s, pasos] of Object.entries(d.registro?.sitios ?? {})) {
      const f = (filas[s] ??= Object.fromEntries(PASOS_SITIO.map(p => [p, 0])))
      for (const p of PASOS_SITIO) f[p] += pasos[p] ?? 0
    }
    for (const [c, n] of Object.entries(d.registro?.errores ?? {})) errores[c] = (errores[c] ?? 0) + n
  }
  return {
    desde: dias.filter(d => d.registro?.sitios).map(d => d.id).sort()[0] ?? null,
    filas: Object.entries(filas).sort(([, a], [, b]) => b.nueva - a.nueva || b.abre - a.abre),
    errores: Object.entries(errores).sort((a, b) => b[1] - a[1]),
  }
}

// ¿Es ya una diferencia de verdad? Compara dos proporciones (z de 95 %) y
// exige al menos 100 vistas por lado. Devuelve la variante ganadora o null.
export function ganadora(a, b, paso = 'altas', z95 = 1.96) {
  const na = a?.vistas ?? 0, nb = b?.vistas ?? 0
  if (na < 100 || nb < 100) return null
  const xa = a[paso] ?? 0, xb = b[paso] ?? 0
  if (xa + xb < 10) return null
  const p = (xa + xb) / (na + nb)
  const z = (xa / na - xb / nb) / Math.sqrt(p * (1 - p) * (1 / na + 1 / nb))
  return Math.abs(z) >= z95 ? (z > 0 ? 'a' : 'b') : null
}

// Con varias: gana la que supera a CADA una de las otras. Al comparar más de
// dos hay más sitio para la casualidad, así que se le exige más (Bonferroni).
export function ganadoraDe(totales, paso = 'altas') {
  const claves = Object.keys(totales)
  return claves.find(a => claves.every(b => a === b || ganadora(totales[a], totales[b], paso, 2.4) === 'a')) ?? null
}

// Suma los días ({ id, registro }) para el panel. Las tres solo se comparan
// desde el primer día en que salió la caja: si no, monedas y ranking traerían
// días (y vacaciones) en los que la caja no estaba.
export function resumenPrueba(dias) {
  const pasos = ['vistas', 'clics', 'google', 'altas']
  const suma = (lista, canales) => Object.fromEntries(canales.map(c => [c, Object.fromEntries(pasos.map(p => [p, lista.reduce((n, d) => n + (d.registro?.[c]?.[p] ?? 0), 0)]))]))
  const desde = dias.filter(d => d.registro?.caja?.vistas).map(d => d.id).sort()[0] ?? null
  return {
    desde,
    tres: suma(desde ? dias.filter(d => d.id >= desde) : [], VARIANTES),
    antes: suma(desde ? dias.filter(d => d.id < desde) : dias, ['monedas', 'ranking']),
    tienda: suma(dias, ['tienda']).tienda,
  }
}
