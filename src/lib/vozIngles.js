// Voz del navegador para «Dilo en Inglés»: escuchar (reconocimiento) y hablar
// (síntesis). Aquí están las rarezas de cada navegador, vistas con voz real el
// 22-dic-2026:
//   · Chrome puede dar la frase en varios trozos: hay que unirlos todos.
//   · Chrome en Android repite en cada trozo lo anterior: no hay que duplicarlo.
//   · Edge a veces da por buena una frase vacía, y Safari puede terminar sin
//     marcar nada como definitivo: vale lo último que se oyó.
//   · Sin `continuous`, la primera pausa para pensar corta la frase. Se escucha
//     seguido y cortamos nosotros tras SILENCIO_MS callado.
//   · «for five» llega como «45».

export const Reconocedor = typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null

const SILENCIO_MS = 2200 // callado tras haber dicho algo
const MAXIMO_MS = 25000
const REMATE_MS = 2500   // si tras parar no llega el final, seguimos sin él

const limpio = t => String(t ?? '').replace(/\s+/g, ' ').trim()

function une(trozos) {
  let todo = ''
  for (const t of trozos.map(limpio)) {
    if (!t) continue
    const a = todo.toLowerCase(), b = t.toLowerCase()
    if (b === a || b.startsWith(`${a} `)) todo = t // Android: este ya trae lo anterior
    else todo = limpio(`${todo} ${t}`)
  }
  return todo
}

// trozos: [[alternativa, …], …] en orden. Devuelve las frases enteras posibles,
// la más probable primero y sin vacías.
export function frasesOidas(trozos) {
  const primera = trozos.map(alts => alts[0])
  const out = [une(primera)]
  trozos.forEach((alts, i) => alts.slice(1).forEach(alt => out.push(une(primera.map((p, k) => (k === i ? alt : p))))))
  const conFor = out.flatMap(t => [t, t.replace(/\b4([2-9])\b/g, 'for $1')])
  return [...new Set(conFor.filter(Boolean))]
}

// Escucha una frase. onFin(frases) si se oyó algo; si no, onError(código).
// Siempre se llama a uno de los dos, una sola vez. Devuelve { parar, cancelar }.
export function escuchaIngles({ onParcial, onFin, onError, Rec = Reconocedor, android = /Android/i.test(globalThis.navigator?.userAgent ?? '') }) {
  const rec = new Rec()
  rec.lang = 'en-GB'
  rec.interimResults = true
  rec.maxAlternatives = 4
  rec.continuous = !android
  let trozos = [], error = null, hecho = false, silencio = null, remate = null

  const acabar = () => {
    if (hecho) return
    hecho = true
    clearTimeout(silencio); clearTimeout(maximo); clearTimeout(remate)
    const frases = frasesOidas(trozos)
    if (frases.length) onFin(frases)
    else onError(error ?? (trozos.length ? 'vacio' : 'no-speech')) // vacio: ha oído algo, pero no da el texto
  }
  const parar = () => {
    if (hecho || remate) return
    clearTimeout(silencio)
    remate = setTimeout(() => { acabar(); try { rec.abort() } catch { /* ya estaba parado */ } }, REMATE_MS)
    try { rec.stop() } catch { acabar() }
  }
  const maximo = setTimeout(parar, MAXIMO_MS)

  rec.onresult = ev => {
    if (hecho) return
    trozos = Array.from(ev.results, r => Array.from(r, a => a.transcript))
    const oido = une(trozos.map(a => a[0]))
    clearTimeout(silencio) // también con texto vacío: si solo llega eso, no hay que esperar al máximo
    silencio = setTimeout(parar, SILENCIO_MS)
    if (oido) onParcial(oido)
  }
  rec.onerror = ev => { error = ev.error }
  rec.onend = acabar
  try { rec.start() } catch { error = 'start'; acabar() }
  return {
    parar,
    cancelar: () => { hecho = true; clearTimeout(silencio); clearTimeout(maximo); clearTimeout(remate); try { rec.abort() } catch { /* nada que parar */ } },
  }
}

// ── Hablar ──────────────────────────────────────────────────────────────────
const idioma = v => (v.lang ?? '').replace('_', '-') // Android escribe en_GB
export function vozInglesa(voces) {
  return voces.find(v => idioma(v) === 'en-GB') ?? voces.find(v => idioma(v).startsWith('en')) ?? null
}

// Las voces cargan tarde la primera vez: se espera un momento a que lleguen.
function conVoces(fn) {
  const s = window.speechSynthesis
  const voces = s.getVoices()
  if (voces.length) { fn(voces); return }
  let hecho = false
  const listo = () => { if (hecho) return; hecho = true; s.removeEventListener?.('voiceschanged', listo); fn(s.getVoices()) }
  s.addEventListener?.('voiceschanged', listo)
  setTimeout(listo, 1000)
}

let turno = 0
let sonando = null // sin guardarla, Chrome puede cortar la frase a la mitad

export function callar() { turno++; window.speechSynthesis?.cancel() }

// onSinVoz(): el aparato no tiene ninguna voz en inglés. Mejor callar que leer
// el inglés con una voz española.
export function hablarIngles(texto, { lento = false, onSinVoz } = {}) {
  const s = window.speechSynthesis
  if (!s) { onSinVoz?.(); return }
  const mio = ++turno
  conVoces(voces => {
    if (mio !== turno) return
    const v = vozInglesa(voces)
    if (voces.length && !v) { onSinVoz?.(); return }
    const u = new SpeechSynthesisUtterance(texto)
    u.lang = v ? idioma(v) : 'en-GB'
    if (v) u.voice = v
    u.rate = lento ? 0.7 : 0.95
    sonando = u
    const di = () => { if (mio === turno && sonando === u) { s.resume?.(); s.speak(u) } }
    // Hablar justo después de cancelar se pierde en algunos navegadores
    if (s.speaking || s.pending) { s.cancel(); setTimeout(di, 80) } else di()
  })
}
