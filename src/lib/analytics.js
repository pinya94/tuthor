// Envoltorio fino sobre gtag (cargado en index.html, ver <script> de GA4).
//
// Nació porque no había NINGÚN evento propio en toda la app: solo el
// page_view automático de la primera carga. Sin esto, Google Ads (cuando se
// vuelva a activar) y GA4 no tienen forma de saber que alguien se registró o
// pagó — el checkout puede estar funcionando perfectamente y seguir
// pareciendo que "no convierte" porque nadie se lo cuenta a Google.
//
// gtag puede no existir todavía (bloqueadores de anuncios, fallo de red al
// cargar el script) — por eso la comprobación, no porque sea opcional
// llamarlo: cada sitio que dispara un evento debe hacerlo igual, sin repetir
// esta comprobación a mano.
export function trackEvent(name, params = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  window.gtag('event', name, params)
}

// Partida cortada a mano (auditoría 10-dic): el botón «Terminar» de una
// partida en marcha llama a marcarSalida() justo antes de enseñar la pantalla
// final, y el trackFin que viene detrás la apunta como salida y no como
// partida acabada por el juego (tiempo, vidas, campaña completa). La marca
// caduca en unos segundos para no contaminar la partida siguiente.
let salidaHasta = 0
export function marcarSalida() { salidaHasta = Date.now() + 5000 }
// Para la pantalla final, que la mira antes de que trackFin borre la marca:
// ¿ha acabado la partida el jugador o el reloj?
export function terminadaAMano() { return Date.now() < salidaHasta }

// Partidas y exámenes terminados, con o sin cuenta (Firestore solo guarda las
// de quien ha iniciado sesión). Sin datos personales: qué se jugó, en qué
// idioma, la puntuación y si acabó el juego o el jugador (motivo).
export function trackFin(tipo, id, extra = {}) {
  const lang = typeof window === 'undefined' ? 'es' : window.location.pathname.startsWith('/en') ? 'en' : window.location.pathname.startsWith('/ca') ? 'ca' : 'es'
  const salida = Date.now() < salidaHasta
  salidaHasta = 0
  trackEvent(tipo === 'examen' ? 'exam_complete' : 'game_complete', { item_id: id, language: lang, motivo: salida ? 'salida' : 'fin', ...extra })
  // Y el contador interno del día (/admin → «Qué se juega»). Import dinámico:
  // así Firebase no entra en el bundle de quien solo usa trackEvent.
  import('./estadisticasInternas').then(m => m.registrarPartida(tipo, id, lang, { salida })).catch(() => {})
}
