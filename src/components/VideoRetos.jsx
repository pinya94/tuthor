// «Vídeo» de los retos de clase: una animación de 28 s hecha con la propia
// interfaz (no un fichero), con su musiquita (lib/musicaVideo.js). Así sale
// nítida a cualquier tamaño, pesa casi nada y se ve en castellano, inglés y
// catalán sin grabar tres vídeos.
//
// Un aula de verdad: la pizarra al fondo, los alumnos delante y un móvil en
// primer plano. La partida es de «Bajo el Microscopio», con su ilustración y
// las pantallas de Pizarra.jsx y Movil.jsx. SOLO enseña lo que existe: si esas
// pantallas cambian, cambiar esto.
//
// Se dibuja en un lienzo fijo (960×540, o 480×540 en pantallas estrechas) que
// se escala entero: por eso aquí dentro las medidas van en px. Arranca sola y
// sin sonido al verse; la música se pone con su botón. En el prerender y con
// «reducir movimiento» se queda la portada.
import { memo, useEffect, useRef, useState } from 'react'
import { useLang } from '../context/LangContext'
import { creaMusica } from '../lib/musicaVideo'
import { ArteJuego } from './arte'
import { Acierto, Medalla, Trofeo } from './Iconos'
import { CELULA, QR } from '../data/videoRetos'

const D = 28 // segundos
const PORTADA = 13.2 // el momento que se enseña antes de empezar
const ESC = { crear: [0, 5], sala: [5, 10.5], pregunta: [10.5, 17.5], solucion: [17.5, 21], podio: [21, 24.5], deberes: [24.5, D] }
const ROTULO = {
  crear: { es: 'Elige un juego de Tuthor', en: 'Pick a Tuthor game', ca: 'Tria un joc de Tuthor' },
  sala: { es: 'Entran con el código, sin cuenta', en: 'They join with the code, no account', ca: 'Entren amb el codi, sense compte' },
  pregunta: { es: 'La pregunta en la pizarra; responden en el móvil', en: 'The question on the board; they answer on their phones', ca: 'La pregunta a la pissarra; responen al mòbil' },
  solucion: { es: 'La solución y el ranking, al momento', en: 'The answer and the ranking, straight away', ca: 'La solució i el rànquing, al moment' },
  podio: { es: 'Y al final, el podio', en: 'And at the end, the podium', ca: 'I al final, el podi' },
  deberes: { es: '¿Para casa? Mándalo de deberes y mira las notas', en: 'For home? Set it as homework and see the marks', ca: 'Per a casa? Envia-ho de deures i mira les notes' },
}
const NOMBRES = ['Luna', 'Leo', 'Mar', 'Nora', 'Hugo', 'Vega', 'Pol', 'Alba', 'Iker', 'Sara', 'Dani', 'Noa', 'Teo', 'Lía', 'Gael', 'Abril', 'Marc', 'Ona', 'Bruno', 'Ainhoa', 'Unai', 'Carla', 'Max', 'Rita']
const TOP = [['Leo', 2840], ['Luna', 2715], ['Nora', 2590], ['Hugo', 2410], ['Mar', 2280]]
const CODIGO = 'K7Q3PM'

const p = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a))) // avance 0..1 entre a y b
const suave = x => 1 - (1 - x) ** 3
const escena = t => Object.keys(ESC).find(k => t >= ESC[k][0] && t < ESC[k][1]) ?? 'deberes'
const quieto = () => typeof window === 'undefined' || navigator.webdriver || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export default function VideoRetos() {
  const { tr, lang } = useLang()
  const [t, setT] = useState(PORTADA)
  const [estado, setEstado] = useState('inicio') // inicio | play | pausa | fin
  const [sonido, setSonido] = useState(false)
  const [ancho, setAncho] = useState(0)
  const caja = useRef(null)
  const tiempo = useRef(0)
  const musica = useRef(null)
  const solo = useRef(true) // lo mueve la propia página (ver/no ver), no el usuario
  const est = useRef(estado)
  useEffect(() => { est.current = estado }, [estado])

  useEffect(() => {
    const mide = () => setAncho(caja.current?.clientWidth ?? 0)
    mide()
    const o = new ResizeObserver(mide)
    o.observe(caja.current)
    return () => o.disconnect()
  }, [])

  // Empieza al verse, se para al dejar de verse y sigue al volver
  useEffect(() => {
    if (quieto()) return
    const o = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && solo.current && est.current !== 'fin') { setEstado('play'); musica.current?.sigue() }
      if (!e.isIntersecting && est.current === 'play') { solo.current = true; setEstado('pausa'); musica.current?.pausa() }
    }, { threshold: 0.45 })
    o.observe(caja.current)
    return () => o.disconnect()
  }, [])

  useEffect(() => {
    if (estado !== 'play') return
    let raf, antes = performance.now(), pintado = 0
    const tick = ahora => {
      tiempo.current += Math.min(0.1, Math.max(0, (ahora - antes) / 1000))
      antes = ahora
      if (tiempo.current >= D) { tiempo.current = D; setT(D); setEstado('fin'); return }
      if (ahora - pintado > 30) { pintado = ahora; setT(tiempo.current) }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [estado])
  useEffect(() => () => musica.current?.cierra(), [])

  const ponMusica = () => { musica.current?.cierra(); musica.current = D - tiempo.current > 1 ? creaMusica(D - tiempo.current) : null }
  const alternaPlay = () => {
    solo.current = false
    if (estado === 'play') { setEstado('pausa'); musica.current?.pausa(); return }
    if (estado === 'fin') tiempo.current = 0
    if (sonido) { if (estado === 'pausa' && musica.current) musica.current.sigue(); else ponMusica() }
    setEstado('play')
  }
  const alternaSonido = () => {
    if (sonido) { musica.current?.cierra(); musica.current = null }
    else if (estado === 'play') ponMusica()
    setSonido(!sonido)
  }
  const salta = k => {
    solo.current = false
    tiempo.current = ESC[k][0] + 0.01
    setT(tiempo.current)
    setEstado('play')
    if (sonido) ponMusica()
  }

  const e = escena(t)
  const alto = ancho > 0 && ancho < 560
  const [W, H] = alto ? [480, 540] : [960, 540]
  const nombre = estado === 'play' ? tr({ es: 'Pausar', en: 'Pause', ca: 'Pausar' }) : tr({ es: 'Reproducir', en: 'Play', ca: 'Reproduir' })
  return (
    <div className="w-full">
      <div ref={caja} className={`relative w-full rounded-2xl overflow-hidden border border-white/10 bg-[#22305a] select-none ${alto ? 'aspect-[8/9]' : 'aspect-video'}`}>
        <div aria-hidden="true" className="absolute top-0 left-0" style={{ width: W, height: H, transformOrigin: '0 0', transform: `scale(${(ancho || W) / W})` }}>
          <Aula t={t} e={e} alto={alto} tr={tr} lang={lang} />
        </div>
        {estado === 'inicio' && (
          <button type="button" onClick={alternaPlay} aria-label={nombre} className="absolute inset-0 grid place-items-center bg-black/15 group">
            <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-amber-400 text-black grid place-items-center group-hover:scale-110 transition-transform"><Triangulo className="w-7 h-7 ml-1" /></span>
          </button>
        )}
      </div>
      <p className="mt-3 text-center text-white font-black text-base sm:text-lg leading-snug min-h-[2.75em] sm:min-h-0">{tr(ROTULO[e])}</p>
      <div className="mt-2 flex items-center gap-3">
        <button type="button" onClick={alternaPlay} aria-label={nombre} className="w-9 h-9 shrink-0 rounded-full bg-white/10 hover:bg-white/20 text-white grid place-items-center">
          {estado === 'play' ? <span className="flex gap-1"><i className="w-1 h-3.5 bg-current" /><i className="w-1 h-3.5 bg-current" /></span> : <Triangulo className="w-3.5 h-3.5 ml-0.5" />}
        </button>
        <div className="flex-1 flex gap-1">
          {Object.entries(ESC).map(([k, [a, b]]) => (
            <button key={k} type="button" onClick={() => salta(k)} aria-label={tr(ROTULO[k])} className="py-3" style={{ flex: b - a }}>
              <span className="block h-1.5 rounded-full bg-white/15 overflow-hidden"><span className="block h-full bg-amber-400" style={{ width: `${(estado === 'inicio' ? 0 : p(t, a, b)) * 100}%` }} /></span>
            </button>
          ))}
        </div>
        <button type="button" onClick={alternaSonido} aria-pressed={sonido} className={`shrink-0 rounded-full px-3 h-9 text-xs font-bold ${sonido ? 'bg-amber-400 text-black' : 'bg-white/10 hover:bg-white/20 text-white'}`}>
          ♪ {tr({ es: 'Música', en: 'Music', ca: 'Música' })}
        </button>
      </div>
    </div>
  )
}

function Triangulo({ className }) {
  return <svg viewBox="0 0 20 20" className={className} aria-hidden="true"><path d="M3 1.5v17L18.5 10z" fill="currentColor" /></svg>
}

// ── El aula ──────────────────────────────────────────────────────────────────
const Pared = memo(function Pared({ alto }) {
  const [W, H] = alto ? [480, 540] : [960, 540]
  const suelo = alto ? 462 : 458
  return (
    <svg className="absolute inset-0" width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <rect width={W} height={H} fill="#2c3e70" />
      <rect y={suelo - 60} width={W} height="60" fill="#253560" />
      <rect y={suelo - 64} width={W} height="6" fill="#40568f" />
      <rect y={suelo} width={W} height={H - suelo} fill="#6b4a34" />
      <rect y={suelo} width={W} height="6" fill="#8a6245" />
      {!alto && (
        <g>
          {/* Ventana, a la derecha */}
          <rect x="722" y="40" width="200" height="190" rx="6" fill="#e8edf7" />
          <rect x="732" y="50" width="85" height="170" fill="#8fd0f5" />
          <rect x="827" y="50" width="85" height="170" fill="#8fd0f5" />
          <circle cx="872" cy="92" r="19" fill="#ffd66b" />
          <path d="M732 220v-46q22-22 44-6t41-8v60zM827 220v-54q22 16 44 4t41 12v38z" fill="#5fa866" />
          <rect x="712" y="228" width="220" height="10" rx="3" fill="#cfd8ea" />
        </g>
      )}
    </svg>
  )
})

const PELO = ['#3a2417', '#141318', '#a5672b', '#5a3420', '#d9a441', '#2a1a14', '#7a3b22']
const ROPA = ['#e4572e', '#2a9d8f', '#edae49', '#8e5bd0', '#3d8bfd', '#d1495b', '#5fa866']
// Un alumno visto de espaldas. `brazos` 0..1 los levanta.
function Alumno({ i, x, y, brazos, marca }) {
  const s = Math.sin(brazos * Math.PI * 4 + i) * 4 * (brazos > 0 ? 1 : 0)
  return (
    <g transform={`translate(${x} ${y - s})`}>
      {brazos > 0 && [-1, 1].map(l => (
        <g key={l}>
          <path d={`M${l * 30} 58Q${l * 54} 24 ${l * (46 + (i % 2) * 6)} ${40 - 62 * brazos}`} stroke={ROPA[i % 7]} strokeWidth="17" strokeLinecap="round" fill="none" />
          <circle cx={l * (46 + (i % 2) * 6)} cy={34 - 64 * brazos} r="10" fill={i % 3 === 1 ? '#a8693f' : '#f0c29c'} />
        </g>
      ))}
      <path d="M-46 130V72q0-32 34-34h24q34 2 34 34v58z" fill={ROPA[i % 7]} />
      <rect x="-9" y="22" width="18" height="22" fill={i % 3 === 1 ? '#a8693f' : '#f0c29c'} />
      <ellipse cx="0" cy="0" rx="28" ry="31" fill={PELO[i % 7]} />
      {i % 3 === 0 && <path d="M-28 0q-6 44 4 56h48q10-12 4-56z" fill={PELO[i % 7]} />}
      {i % 3 === 2 && <circle cx="0" cy="-32" r="13" fill={PELO[i % 7]} />}
      {marca > 0 && (
        <g transform={`translate(0 -48) scale(${suave(marca)})`}>
          <circle r="15" fill="#22c55e" /><path d="M-6 0l5 5 8-9" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </g>
  )
}

function Aula({ t, e, alto, tr, lang }) {
  const [W, H] = alto ? [480, 540] : [960, 540]
  const conMovil = e === 'sala' || e === 'pregunta' || e === 'solucion'
  // La pizarra es siempre la misma (640×372), a su escala
  const piz = alto ? { left: 10, top: 14, transform: 'scale(.72)' } : { left: 38, top: 22 }
  const n = alto ? 4 : 7
  const paso = alto ? 100 : 106
  const base = alto ? 436 : 456
  const mov = alto ? { left: 318, top: 246, transform: 'scale(.7)' } : { left: 716, top: 108 }
  const entra = p(t, ESC.sala[0], ESC.sala[0] + 0.5), sale = p(t, ESC.podio[0] - 0.3, ESC.podio[0])
  const B = { crear: Crear, sala: Sala, pregunta: Pregunta, solucion: Solucion, podio: Podio, deberes: Deberes }[e]
  return (
    <>
      <Pared alto={alto} />
      <div className="absolute rounded-lg bg-[#c9d2e3] p-[9px]" style={{ width: 640, height: 372, transformOrigin: '0 0', ...piz }}>
        <div key={e} className="relative w-full h-full rounded bg-[#0f1830] overflow-hidden text-white animate-[fadeIn_.35s_ease]">
          <B t={t} tr={tr} lang={lang} />
        </div>
      </div>
      <svg className="absolute inset-0" width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        {e === 'podio' && <Confeti t={t} W={W} H={H} />}
        {Array.from({ length: n }, (_, i) => {
          const llega = suave(p(t, 0.2 + i * 0.12, 1 + i * 0.12))
          const cuando = ESC.pregunta[0] + 2.2 + ((i * 5) % n) * 0.55
          return <Alumno key={i} i={i} x={(alto ? 44 : 62) + i * paso} y={base + (i % 2) * 10 + (1 - llega) * 170}
            brazos={e === 'podio' ? suave(p(t, ESC.podio[0] + 1.3 + i * 0.05, ESC.podio[0] + 1.8 + i * 0.05)) : 0}
            marca={e === 'pregunta' ? p(t, cuando, cuando + 0.3) : 0} />
        })}
      </svg>
      {conMovil && (
        <div className="absolute" style={{ width: 208, height: 410, transformOrigin: '0 0', ...mov }}>
          <div style={{ transform: `translateY(${(1 - suave(entra)) * 460 + sale * 460}px)` }}><Movil t={t} e={e} tr={tr} lang={lang} /></div>
        </div>
      )}
    </>
  )
}

function Confeti({ t, W, H }) {
  const a = t - ESC.podio[0] - 1.2
  if (a <= 0) return null
  return Array.from({ length: W > 500 ? 46 : 24 }, (_, i) => {
    const v = 90 + ((i * 37) % 70)
    return <rect key={i} x={(i * 97) % W + Math.sin(a * 3 + i) * 12} y={((i * 61) % 160) - 190 + a * v * 1.9} width="9" height="14" rx="2" fill={ROPA[i % 7]} opacity={a * v > H ? 0 : 1} transform={`rotate(${(a * 160 + i * 40) % 360} ${(i * 97) % W} ${((i * 61) % 160) - 190 + a * v * 1.9})`} />
  })
}

// ── La célula del juego ──────────────────────────────────────────────────────
const Celula = memo(function Celula({ marca }) {
  const v = CELULA.vista
  const color = marca === 'bien' ? '#22c55e' : '#fff'
  return (
    <svg viewBox={v.join(' ')} className="block w-full rounded-lg bg-[#eef3f8]">
      <image href={CELULA.img} x={v[0]} y={v[1]} width={v[2]} height={v[3]} preserveAspectRatio="none" />
      {marca === 'bien' && <path d={`M${v[0]} ${v[1]}h${v[2]}v${v[3]}h${-v[2]}z${CELULA.mito}`} fillRule="evenodd" fill="#0f172a" fillOpacity=".6" />}
      {marca && <path d={CELULA.mito} fillRule="evenodd" fill={color} fillOpacity=".3" stroke={color} strokeWidth="4" />}
    </svg>
  )
})
const MITO = { es: 'Mitocondria', en: 'Mitochondrion', ca: 'Mitocondri' }
const TOCA = { es: 'Toca', en: 'Tap', ca: 'Toca' }

// ── Lo que se ve en la pizarra (622×354) ─────────────────────────────────────
const JUEGOS = [
  ['fuerza-neta', { es: 'Fuerza Neta', en: 'Net Force', ca: 'Força Neta' }],
  ['microscopio', { es: 'Bajo el Microscopio', en: 'Under the Microscope', ca: 'Sota el Microscopi' }],
  ['que-estilo', { es: '¿Qué estilo es?', en: 'What Style Is It?', ca: 'Quin estil és?' }],
  ['continentes-oceanos', { es: 'Continentes y Océanos', en: 'Continents and Oceans', ca: 'Continents i Oceans' }],
  ['climograma', { es: 'Climograma', en: 'Climate Graph', ca: 'Climograma' }],
  ['circuito-cerrado', { es: 'Circuito Cerrado', en: 'Circuit Complete', ca: 'Circuit Complet' }],
]
const Carta = memo(function Carta({ slug, nombre, on }) {
  return (
    <div className={`rounded-xl border-[3px] overflow-hidden bg-[#1a2444] ${on ? 'border-amber-400' : 'border-transparent'}`}>
      <ArteJuego slug={slug} className="block w-full h-[70px]" />
      <p className="px-2 py-0.5 text-[15px] font-bold truncate">{nombre}</p>
    </div>
  )
})
function Crear({ t, tr }) {
  const elegido = t > 2.2, crea = t > 3.9
  // Baja a la segunda carta y luego al botón
  const a = suave(p(t, 0.9, 2)), b = suave(p(t, 2.7, 3.7))
  const x = 520 + (330 - 520) * a + (480 - 330) * b, y = 330 + (110 - 330) * a + (316 - 110) * b
  return (
    <div className="absolute inset-0 p-4">
      <p className="text-[22px] font-black mb-2">{tr({ es: 'Crear un reto', en: 'Create a challenge', ca: 'Crear un repte' })}</p>
      <div className="grid grid-cols-3 gap-2">{JUEGOS.map(([s, n], i) => <Carta key={s} slug={s} nombre={tr(n)} on={elegido && i === 1} />)}</div>
      <div className="absolute left-4 right-4 bottom-0 pb-3 pt-2 bg-[#0f1830] flex items-center gap-2">
        {[tr({ es: '10 preguntas', en: '10 questions', ca: '10 preguntes' }), '20 s'].map(x => <span key={x} className="rounded-lg bg-white/10 px-3 py-2 text-[17px] font-bold">{x}</span>)}
        <span className={`ml-auto rounded-lg px-4 py-2 text-[17px] font-black ${crea ? 'bg-teal-400 text-black' : elegido ? 'bg-teal-600' : 'bg-white/10 text-white/40'}`}>{tr({ es: 'Crear y abrir la pizarra', en: 'Create and open the board', ca: 'Crear i obrir la pissarra' })}</span>
      </div>
      <svg className="absolute" style={{ left: x, top: y }} width="30" height="38" viewBox="0 0 30 38"><path d="M2 2v28l7-6 5 12 6-3-5-11h10z" fill="#fff" stroke="#111827" strokeWidth="2.5" strokeLinejoin="round" /></svg>
    </div>
  )
}

function Sala({ t, tr, lang }) {
  const n = Math.min(NOMBRES.length, Math.floor(Math.max(0, t - ESC.sala[0] - 0.9) * 6.5))
  return (
    <div className="absolute inset-0 p-5 flex gap-5">
      <div className="flex-1 min-w-0">
        <p className="text-[21px] text-white/75">{tr({ es: 'Entra en', en: 'Go to', ca: 'Entra a' })} <b className="text-white">tuthor.es{lang === 'es' ? '' : `/${lang}`}/reto</b></p>
        <p className="font-mono font-black text-amber-300 text-[68px] tracking-[.1em] leading-none my-2">{CODIGO}</p>
        <p className="text-[18px] text-white/70 font-bold mb-2">{n} {tr({ es: 'alumnos dentro', en: 'students in', ca: 'alumnes dins' })}</p>
        <div className="flex flex-wrap gap-1.5">{NOMBRES.slice(0, n).map(x => <span key={x} className="rounded-md bg-white/10 px-2 py-0.5 text-[17px] font-bold animate-[fadeIn_.3s_ease]">{x}</span>)}</div>
      </div>
      <svg viewBox={`-2 -2 ${QR.n + 4} ${QR.n + 4}`} className="w-[176px] h-[176px] shrink-0 rounded-lg bg-white"><path d={QR.d} fill="#000" shapeRendering="crispEdges" /></svg>
    </div>
  )
}

function Pregunta({ t, tr }) {
  const [a, b] = ESC.pregunta
  const segs = Math.max(0, 20 - Math.floor((t - a) * 2))
  const resp = Math.floor(p(t, a + 1.8, b - 0.5) * 24)
  return (
    <div className="absolute inset-0 p-4 flex gap-4">
      <div className="w-[432px]">
        <p className="text-[24px] font-black leading-none mb-3"><span className="text-white/60">{tr(TOCA)}:</span> {tr(MITO)}</p>
        <Celula />
      </div>
      <div className="flex-1 text-center flex flex-col justify-center">
        <p className="text-[16px] text-white/60 font-bold">{tr({ es: 'Pregunta', en: 'Question', ca: 'Pregunta' })} 3/10</p>
        <p className={`text-[84px] font-black leading-none tabular-nums my-2 ${segs <= 8 ? 'text-red-300' : ''}`}>{segs}</p>
        <div className="h-2.5 rounded-full bg-white/10 overflow-hidden"><div className="h-full bg-amber-400" style={{ width: `${segs * 5}%` }} /></div>
        <p className="mt-4 text-[26px] font-black tabular-nums">{resp}/24</p>
        <p className="text-[15px] text-white/60 leading-tight">{tr({ es: 'han respondido', en: 'have answered', ca: 'han respost' })}</p>
      </div>
    </div>
  )
}

function Solucion({ t, tr, lang }) {
  const [a] = ESC.solucion
  return (
    <div className="absolute inset-0 p-4 flex gap-4">
      <div className="w-[348px]">
        <p className="text-[24px] font-black leading-none mb-3 text-green-300">✓ {tr(MITO)}</p>
        <Celula marca="bien" />
        <p className="mt-3 text-[20px] font-bold text-white/75"><b className="text-green-300 text-[28px]">19/24</b> {tr({ es: 'han acertado', en: 'got it right', ca: 'l’han encertada' })}</p>
      </div>
      <ol className="flex-1 flex flex-col justify-center gap-2">
        {TOP.map(([n, pts], i) => {
          const s = suave(p(t, a + 0.4 + i * 0.18, a + 0.8 + i * 0.18))
          return (
            <li key={n} className="flex items-center gap-2 rounded-lg bg-white/[0.08] px-2.5 py-2 text-[19px] font-bold" style={{ opacity: s, transform: `translateX(${(1 - s) * 40}px)` }}>
              {i < 3 ? <Medalla puesto={i + 1} className="w-6 h-6" /> : <span className="w-6 text-center text-white/50">{i + 1}</span>}
              <span className="flex-1">{n}</span><span className="text-amber-300 tabular-nums">{pts.toLocaleString(lang)}</span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function Podio({ t, tr, lang }) {
  const [a] = ESC.podio
  return (
    <div className="absolute inset-0 px-10 pt-4 flex flex-col">
      <p className="flex items-center justify-center gap-2 text-[26px] font-black"><Trofeo className="w-8 h-8" />{tr({ es: 'Podio', en: 'Podium', ca: 'Podi' })}</p>
      <div className="flex-1 flex items-end justify-center gap-3">
        {[1, 0, 2].map(k => {
          const s = suave(p(t, a + 0.2 + (2 - k) * 0.4, a + 0.7 + (2 - k) * 0.4))
          return (
            <div key={k} className="w-[164px] text-center">
              <div style={{ opacity: s }}>
                <Medalla puesto={k + 1} className="w-11 h-11 mx-auto" />
                <p className="text-[25px] font-black leading-tight">{TOP[k][0]}</p>
                <p className="text-[19px] font-black text-amber-300 tabular-nums mb-1">{(TOP[k][1] + 5200 - k * 340).toLocaleString(lang)}</p>
              </div>
              <div className={`rounded-t-lg grid place-items-center overflow-hidden text-[44px] font-black ${['bg-amber-400 text-amber-900', 'bg-slate-300 text-slate-600', 'bg-orange-400 text-orange-900'][k]}`} style={{ height: [150, 108, 74][k] * s }}>{k + 1}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function Deberes({ t, tr, lang }) {
  const [a] = ESC.deberes
  const filas = [['Lucía Pérez', 9.2], ['Marc Soler', 8], ['Ana Ruiz', 7.5], ['Hugo Gil', 4.8]]
  return (
    <div className="absolute inset-0 p-5 flex gap-5">
      <div className="w-[200px]">
        <ArteJuego slug="microscopio" className="block w-full h-[116px] rounded-xl bg-[#1a2444]" />
        <p className="mt-3 text-[20px] font-black leading-tight">{tr(JUEGOS[1][1])}</p>
        <p className="mt-1 text-[17px] text-white/70">{tr({ es: 'Para el viernes', en: 'Due Friday', ca: 'Per a divendres' })}</p>
      </div>
      <div className="flex-1">
        <p className="text-[22px] font-black mb-2">{tr({ es: 'Notas de los deberes', en: 'Homework marks', ca: 'Notes dels deures' })}</p>
        {filas.map(([n, nota], i) => (
          <div key={n} className="flex items-center justify-between border-t border-white/10 py-3 text-[21px]" style={{ opacity: p(t, a + 0.4 + i * 0.4, a + 0.7 + i * 0.4) }}>
            <span className="font-bold">{n}</span>
            <b className={`tabular-nums ${nota >= 5 ? 'text-green-300' : 'text-red-300'}`}>{nota.toLocaleString(lang)}</b>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── El móvil de un alumno (208×410) ──────────────────────────────────────────
function Movil({ t, e, tr }) {
  const s = ESC.sala[0], q = ESC.pregunta[0]
  const cod = CODIGO.slice(0, Math.floor(p(t, s + 0.7, s + 1.9) * 6))
  const nombre = 'Luna'.slice(0, Math.floor(p(t, s + 2.2, s + 2.9) * 4))
  const toca = t > q + 2.4, enviada = t > q + 4.4
  // El dedo: a la mitocondria y luego a «Confirmar»
  const v = CELULA.vista
  const destino = [12 + ((CELULA.centro[0] - v[0]) / v[2]) * 172, 100 + ((CELULA.centro[1] - v[1]) / v[3]) * 113]
  const a = suave(p(t, q + 1.2, q + 2.2)), b = suave(p(t, q + 2.9, q + 3.8))
  const dx = 150 + (destino[0] - 150) * a + (100 - destino[0]) * b, dy = 380 + (destino[1] - 380) * a + (252 - destino[1]) * b
  return (
    <div className="relative w-[208px] h-[410px] rounded-[30px] bg-[#0a0d18] p-[6px] text-white" style={{ boxShadow: '0 0 0 3px #aab4c8' }}>
      <div className="relative w-full h-full rounded-[25px] bg-[#0f1830] overflow-hidden px-[12px] pt-9">
        <span className="absolute top-2.5 left-1/2 -translate-x-1/2 w-14 h-3 rounded-full bg-black" />
        {e === 'sala' && (t < s + 3.6 ? (
          <div className="space-y-3 pt-4 text-center">
            <Trofeo className="w-14 h-14 mx-auto" />
            <p className="rounded-lg border-2 border-amber-400 bg-white/5 h-[48px] grid place-items-center font-mono font-black text-[23px] tracking-widest">{cod}</p>
            <p className={`rounded-lg border-2 border-white/20 bg-white/5 h-[48px] grid place-items-center text-[20px] font-bold ${nombre ? '' : 'text-white/40'}`}>{nombre || tr({ es: 'Tu nombre', en: 'Your name', ca: 'El teu nom' })}</p>
            <p className={`rounded-lg h-[48px] grid place-items-center text-[20px] font-black text-black ${t > s + 3.2 ? 'bg-amber-200' : 'bg-amber-400'}`}>{tr({ es: 'Entrar', en: 'Join', ca: 'Entrar' })}</p>
          </div>
        ) : <Aviso titulo={tr({ es: '¡Ya estás dentro!', en: 'You’re in!', ca: 'Ja hi ets!' })} sub={tr({ es: 'Mira la pizarra', en: 'Watch the board', ca: 'Mira la pissarra' })} />)}
        {e === 'pregunta' && (enviada
          ? <Aviso titulo={tr({ es: 'Respuesta enviada', en: 'Answer sent', ca: 'Resposta enviada' })} />
          : (
            <>
              <p className="text-[15px] text-white/60 font-bold leading-tight">{tr(TOCA)}:</p>
              <p className="text-[20px] font-black leading-tight mb-2">{tr(MITO)}</p>
              <div className="h-[120px]"><Celula marca={toca ? 'elegido' : null} /></div>
              <p className={`mt-4 rounded-lg h-[46px] grid place-items-center text-[19px] font-black text-black ${toca ? (t > q + 4 ? 'bg-amber-200' : 'bg-amber-400') : 'bg-amber-400/30'}`}>{tr({ es: 'Confirmar', en: 'Confirm', ca: 'Confirma' })}</p>
              <span className="absolute w-9 h-9 rounded-full bg-sky-400/50 border-[3px] border-white" style={{ left: dx - 18, top: dy - 18, opacity: p(t, q + 0.9, q + 1.3) }} />
            </>
          ))}
        {e === 'solucion' && <Aviso titulo="+840" verde sub={tr({ es: 'Vas 2.º de 24', en: 'You’re 2nd of 24', ca: 'Vas 2n de 24' })} />}
      </div>
    </div>
  )
}
function Aviso({ titulo, sub, verde }) {
  return (
    <div className="h-full pb-9 flex flex-col items-center justify-center text-center gap-2 animate-[fadeIn_.3s_ease]">
      <Acierto className="w-20 h-20" />
      <p className={`font-black leading-tight ${verde ? 'text-green-300 text-[38px]' : 'text-[24px]'}`}>{titulo}</p>
      {sub && <p className="text-[18px] text-white/70">{sub}</p>}
    </div>
  )
}
