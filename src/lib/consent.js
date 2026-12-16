// Google Analytics solo se descarga cuando la persona acepta la analítica.
// Antes se cargaba siempre y mandaba señales «sin cookies» antes de preguntar.
// No hay publicidad: los permisos de anuncios están siempre denegados.

const GA_ID = 'G-2JYFB6HNHF'
let cargado = false

export function consentSignal(prefs) {
  return {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: prefs?.analytics === true ? 'granted' : 'denied',
  }
}

// Al guardar el aviso y al arrancar con una decisión de otra visita
export function applyConsent(prefs) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  window.gtag('consent', 'update', consentSignal(prefs))
  if (prefs?.analytics !== true || cargado || window.__PRERENDER__) return
  cargado = true
  window.gtag('js', new Date())
  window.gtag('config', GA_ID)
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(s)
}

// Quien retira el permiso: fuera las cookies de Analytics y recarga, que es la
// única forma de descargar el script.
export function retirarAnalitica() {
  window[`ga-disable-${GA_ID}`] = true // ni una señal más mientras recarga
  const dominio = window.location.hostname.replace(/^www\./, '')
  for (const c of document.cookie.split(';')) {
    const n = c.split('=')[0].trim()
    if (!n.startsWith('_ga')) continue
    for (const d of ['', `; domain=${dominio}`, `; domain=.${dominio}`]) document.cookie = `${n}=; Max-Age=0; path=/${d}`
  }
  window.location.reload()
}

const ABRIR = 'tuthor:abrir-cookies'
export const abrirCookies = () => window.dispatchEvent(new CustomEvent(ABRIR))
export function alAbrirCookies(fn) {
  window.addEventListener(ABRIR, fn)
  return () => window.removeEventListener(ABRIR, fn)
}

// En un enlace de clase (reto con código, o proyectado) no se pregunta nada: no
// tapa el juego y, como no hay respuesta, tampoco se carga la analítica.
export const sinAvisoCookies = ({ pathname, search }) =>
  /\/reto(\/|$)/.test(pathname) || new URLSearchParams(search).has('reto')
