// Demos de las páginas /profesores/<slug> (pages/LandingProfe.jsx).
//
// 10-dic-2026, el usuario: «la gente no va a tener ganas de leer; que entren,
// vean algo y digan "a ver esto cómo funciona"». Cada herramienta tiene aquí
// una versión de juguete de su pantalla real que SE PUEDE TOCAR: pasar lista,
// sortear sitios, cambiar los porcentajes del cuaderno, entregar un examen…
// Mismos colores y estados que la herramienta de verdad, datos de ejemplo y
// nada se guarda. Si la pantalla real cambia, cambiar también su demo.
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../../context/LangContext'
import { ArteJuego } from '../arte'
import { juegosDelCatalogo } from '../CatalogoJuegos'
import VideoRetos from '../VideoRetos'
import { BOTON } from '../../lib/nombresBoton'
import { porTemporada } from '../../lib/fechasClase'

// La página /profesores también sale en inglés; las de herramienta, no
const CLASE = { es: '3.º ESO A', en: 'Class 9A', ca: '3r ESO A' }
const NOMBRES = ['Marta', 'Iker', 'Nora', 'Bruno', 'Aitana', 'Leo', 'Uxue', 'Diego', 'Sara', 'Pau', 'Elena', 'Mario', 'Vera', 'Hugo', 'Alba', 'Nico', 'Julia', 'Enzo', 'Carla', 'Rubén']

function Marco({ titulo, children, url = 'tuthor.es/profesor' }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0d0e1a] shadow-2xl shadow-black/50 overflow-hidden">
      <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-white/5 bg-white/[0.02]">
        <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        <span className="ml-3 text-[10px] text-white/25 font-mono">{url}</span>
      </div>
      <div className="p-4 sm:p-5">
        {titulo && <p className="text-white font-black text-sm mb-3">{titulo}</p>}
        {children}
      </div>
    </div>
  )
}

function Pista({ children }) {
  return <p className="text-amber-300/80 text-[11px] font-bold mt-3 text-center">👆 {children}</p>
}

// ── Pasar lista: mismo ciclo que Asistencia.jsx ─────────────────────────────
const ESTADOS = ['presente', 'ausente', 'retraso', 'justificada']
const COLOR_ESTADO = {
  presente: 'bg-white/[0.04] border-white/10 text-white',
  ausente: 'bg-red-500/15 border-red-500/40 text-red-300',
  retraso: 'bg-amber-500/15 border-amber-500/40 text-amber-300',
  justificada: 'bg-sky-500/15 border-sky-500/40 text-sky-300',
}
function DemoAsistencia() {
  const { tr } = useLang()
  const [est, setEst] = useState({ 2: 'ausente', 5: 'retraso' })
  const nombres = NOMBRES.slice(0, 12)
  const etiqueta = {
    presente: tr({ es: 'Presente', en: 'Present', ca: 'Present' }), ausente: tr({ es: 'Falta', en: 'Absent', ca: 'Falta' }),
    retraso: tr({ es: 'Retraso', en: 'Late', ca: 'Retard' }), justificada: tr({ es: 'Justificada', en: 'Excused', ca: 'Justificada' }),
  }
  const cuenta = e => nombres.filter((_, i) => (est[i] ?? 'presente') === e).length
  return (
    <Marco titulo={`${tr({ es: 'Pasar lista', en: 'Attendance', ca: 'Passar llista' })} · ${tr({ es: 'hoy', en: 'today', ca: 'avui' })}`}>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5">
        {nombres.map((n, i) => {
          const e = est[i] ?? 'presente'
          return (
            <button key={n} type="button" onClick={() => setEst(s => ({ ...s, [i]: ESTADOS[(ESTADOS.indexOf(e) + 1) % 4] }))}
              className={`rounded-lg border px-2 py-2 text-left transition-colors ${COLOR_ESTADO[e]}`}>
              <span className="block text-[12px] font-bold">{n}</span>
              <span className="block text-[9.5px] opacity-70">{etiqueta[e]}</span>
            </button>
          )
        })}
      </div>
      <p className="text-white/50 text-[11px] mt-3">
        {cuenta('presente')} {tr({ es: 'presentes', en: 'present', ca: 'presents' })} · {cuenta('ausente')} {tr({ es: 'faltas', en: 'absent', ca: 'faltes' })} · {cuenta('retraso')} {tr({ es: 'retrasos', en: 'late', ca: 'retards' })} · {cuenta('justificada')} {tr({ es: 'justificadas', en: 'excused', ca: 'justificades' })}
      </p>
      <Pista>{tr({ es: 'Toca a un alumno para cambiarle el estado', en: 'Tap a student to change their status', ca: 'Toca un alumne per canviar-li l’estat' })}</Pista>
    </Marco>
  )
}

// ── Plano de clase: sortear sitios y «¿quién sale?» ─────────────────────────
function DemoPlano() {
  const { tr } = useLang()
  const [orden, setOrden] = useState(() => [...NOMBRES.slice(0, 18), null, null])
  const [sale, setSale] = useState(null)
  const [puntos, setPuntos] = useState({})
  const [ultimos, setUltimos] = useState([])
  const sortear = () => {
    const a = [...orden]
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
    setOrden(a); setSale(null)
  }
  const quienSale = () => {
    const posibles = orden.filter(n => n && !ultimos.includes(n))
    const n = posibles[Math.floor(Math.random() * posibles.length)]
    setSale(n); setUltimos(u => [n, ...u].slice(0, 5))
  }
  return (
    <Marco titulo={`${tr({ es: 'Aula', en: 'Classroom', ca: 'Aula' })} · ${tr(CLASE)}`}>
      <div className="flex flex-wrap gap-2 mb-3">
        <button type="button" onClick={sortear} className="text-[11px] font-bold px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-white">🔀 {tr({ es: 'Sortear sitios', en: 'Shuffle seats', ca: 'Sortejar llocs' })}</button>
        <button type="button" onClick={quienSale} className="text-[11px] font-bold px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white">🎲 {tr({ es: '¿Quién sale a la pizarra?', en: 'Who’s up to the board?', ca: 'Qui surt a la pissarra?' })}</button>
      </div>
      <div className="rounded-lg bg-white/[0.07] py-1.5 text-center mb-2">
        <span className="text-white/35 text-[9px] uppercase tracking-[0.3em] font-bold">{tr({ es: 'Pizarra', en: 'Board', ca: 'Pissarra' })}</span>
      </div>
      <div className="grid grid-cols-5 gap-1.5">
        {orden.map((n, i) => (
          <button key={n ?? `v${i}`} type="button" disabled={!n} onClick={() => setPuntos(p => ({ ...p, [n]: (p[n] ?? 0) + 1 }))}
            className={`relative aspect-[4/3] rounded-md border text-[10.5px] font-bold transition-all ${
              !n ? 'border-dashed border-white/10 text-white/15'
                : n === sale ? 'bg-amber-400 border-amber-300 text-black scale-105'
                  : 'bg-white/10 border-white/20 text-white hover:bg-white/15'}`}>
            {n ?? '·'}
            {n && puntos[n] > 0 && <span className="absolute -top-1.5 -right-1.5 rounded-full bg-green-500 text-white text-[9px] px-1.5">+{puntos[n]}</span>}
          </button>
        ))}
      </div>
      {sale && <p className="text-amber-300 text-sm font-black text-center mt-3">🙋 {sale} {tr({ es: 'sale a la pizarra', en: 'is up to the board', ca: 'surt a la pissarra' })}</p>}
      <Pista>{tr({ es: 'Sortea, elige a alguien o toca una mesa para darle un punto', en: 'Shuffle, pick someone or tap a desk to give a point', ca: 'Sorteja, tria algú o toca una taula per donar-li un punt' })}</Pista>
    </Marco>
  )
}

// ── Cuaderno de notas: los porcentajes mandan ───────────────────────────────
const ALUMNOS_NOTAS = [
  { n: 'Marta', v: [8.5, 7, 9] }, { n: 'Iker', v: [6, 5.5, 7.5] }, { n: 'Nora', v: [9.5, 9, 10] },
  { n: 'Bruno', v: [4, 7, 6] }, { n: 'Aitana', v: [7, 8, 7.5] },
]
const coma = x => String(Math.round(x * 10) / 10).replace('.', ',')
function DemoNotas() {
  const { tr } = useLang()
  const [pesos, setPesos] = useState([60, 20, 20])
  const cols = [tr({ es: 'Examen', en: 'Exam', ca: 'Examen' }), tr({ es: 'Libreta', en: 'Notebook', ca: 'Llibreta' }), tr({ es: 'Célula', en: 'Cell', ca: 'Cèl·lula' })]
  const total = pesos.reduce((a, b) => a + b, 0) || 1
  const media = v => v.reduce((s, x, i) => s + x * pesos[i], 0) / total
  const cambia = (i, d) => setPesos(p => p.map((x, j) => j === i ? Math.max(0, Math.min(100, x + d)) : x))
  return (
    <Marco titulo={`${tr({ es: 'Notas', en: 'Marks', ca: 'Notes' })} · ${tr(CLASE)}`}>
      <div className="rounded-xl border border-white/10 overflow-hidden">
        <div className="grid grid-cols-[1fr_repeat(3,60px)_42px] sm:grid-cols-[1fr_repeat(3,64px)_56px] bg-white/5 px-2 sm:px-3 py-2 text-[9px] sm:text-[10px] font-bold text-white/50 uppercase">
          <span>{tr({ es: 'Alumno', en: 'Student', ca: 'Alumne' })}</span>
          {cols.map((c, i) => (
            <span key={c} className="text-center">
              <span className={i === 2 ? 'text-teal-300' : ''}>{c}</span>
              <span className="flex items-center justify-center gap-1 mt-1 normal-case">
                <button aria-label={tr(BOTON.menos)} type="button" onClick={() => cambia(i, -10)} className="w-4 h-4 rounded bg-white/10 hover:bg-white/20 text-white leading-none">−</button>
                <span className="text-white tabular-nums">{pesos[i]}%</span>
                <button aria-label={tr(BOTON.mas)} type="button" onClick={() => cambia(i, 10)} className="w-4 h-4 rounded bg-white/10 hover:bg-white/20 text-white leading-none">+</button>
              </span>
            </span>
          ))}
          <span className="text-center text-white/70 self-end">{tr({ es: 'Media', en: 'Avg', ca: 'Mitjana' })}</span>
        </div>
        {ALUMNOS_NOTAS.map(a => {
          const m = media(a.v)
          return (
            <div key={a.n} className="grid grid-cols-[1fr_repeat(3,60px)_42px] sm:grid-cols-[1fr_repeat(3,64px)_56px] items-center px-2 sm:px-3 py-2 border-t border-white/5">
              <span className="text-white text-[12px] font-semibold">{a.n}</span>
              {a.v.map((x, j) => <span key={j} className={`text-center text-[12px] font-black tabular-nums ${x >= 5 ? 'text-green-400' : 'text-red-400'}`}>{coma(x)}</span>)}
              <span className={`text-center text-[13px] font-black tabular-nums ${m >= 5 ? 'text-white' : 'text-red-300'}`}>{coma(m)}</span>
            </div>
          )
        })}
      </div>
      <p className="text-white/35 text-[10px] mt-2">{tr({ es: 'La columna «Célula» llegó sola, corregida, del examen de Tuthor.', en: 'The “Cell” column came in by itself, already marked, from the Tuthor exam.', ca: 'La columna «Cèl·lula» va arribar sola, corregida, de l’examen de Tuthor.' })}</p>
      <Pista>{tr({ es: 'Cambia los porcentajes y mira cómo se recalcula la media', en: 'Change the percentages and watch the average update', ca: 'Canvia els percentatges i mira com es recalcula la mitjana' })}</Pista>
    </Marco>
  )
}

// ── Boletín: la hoja en papel ───────────────────────────────────────────────
function DemoBoletin() {
  const { tr } = useLang()
  const filas = [
    [tr({ es: 'Examen tema 3', en: 'Unit 3 exam', ca: 'Examen tema 3' }), '7,5'],
    [tr({ es: 'Libreta', en: 'Notebook', ca: 'Llibreta' }), '8'],
    [tr({ es: 'La célula (Tuthor)', en: 'The cell (Tuthor)', ca: 'La cèl·lula (Tuthor)' }), '9'],
  ]
  return (
    <div className="relative">
      <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-2 rounded-md bg-white/70" />
      <div className="relative rounded-md bg-white text-black p-5 sm:p-6 shadow-2xl -rotate-1 font-serif">
        <div className="flex items-start justify-between border-b-2 border-black pb-2">
          <div>
            <p className="text-[10px] uppercase tracking-widest">{tr({ es: 'Boletín para familias', en: 'Report for families', ca: 'Butlletí per a famílies' })}</p>
            <p className="text-lg font-bold leading-tight">Marta García</p>
            <p className="text-[11px]">{tr(CLASE)} · {tr({ es: '1.er trimestre', en: 'Term 1', ca: '1r trimestre' })}</p>
          </div>
          <p className="text-3xl font-black">7,9</p>
        </div>
        <p className="text-[10px] uppercase tracking-widest mt-3 mb-1 font-sans font-bold">{tr({ es: 'Notas', en: 'Marks', ca: 'Notes' })}</p>
        {filas.map(([a, b]) => (
          <div key={a} className="flex justify-between text-[12.5px] border-b border-dotted border-black/30 py-0.5"><span>{a}</span><span className="font-bold">{b}</span></div>
        ))}
        <p className="text-[10px] uppercase tracking-widest mt-3 mb-1 font-sans font-bold">{tr({ es: 'Asistencia', en: 'Attendance', ca: 'Assistència' })}</p>
        <p className="text-[12.5px]">2 {tr({ es: 'faltas', en: 'absent', ca: 'faltes' })} (1 {tr({ es: 'justificada', en: 'excused', ca: 'justificada' })}) · 1 {tr({ es: 'retraso', en: 'late', ca: 'retard' })}</p>
        <p className="text-[10px] uppercase tracking-widest mt-3 mb-1 font-sans font-bold">{tr({ es: 'Observaciones', en: 'Notes', ca: 'Observacions' })}</p>
        <p className="text-[12.5px]">14 oct · {tr({ es: 'Muy buena exposición oral sobre la célula.', en: 'Very good talk about the cell.', ca: 'Molt bona exposició oral sobre la cèl·lula.' })}</p>
        <p className="text-[12.5px]">5 nov · {tr({ es: 'Olvida a menudo la libreta.', en: 'Often forgets the notebook.', ca: 'Oblida sovint la llibreta.' })}</p>
      </div>
    </div>
  )
}

// ── Examen: el alumno entrega y sale la nota ────────────────────────────────
function DemoExamen() {
  const { tr } = useLang()
  const [entregado, setEntregado] = useState(false)
  const preguntas = [
    { tipo: tr({ es: 'Tipo test', en: 'Multiple choice', ca: 'Tipus test' }), q: tr({ es: '¿Qué orgánulo hace la fotosíntesis?', en: 'Which organelle carries out photosynthesis?', ca: 'Quin orgànul fa la fotosíntesi?' }), r: tr({ es: 'El cloroplasto', en: 'The chloroplast', ca: 'El cloroplast' }), ok: true },
    { tipo: tr({ es: 'Verdadero o falso', en: 'True or false', ca: 'Vertader o fals' }), q: tr({ es: 'Las células animales tienen pared celular.', en: 'Animal cells have a cell wall.', ca: 'Les cèl·lules animals tenen paret cel·lular.' }), r: tr({ es: 'Verdadero', en: 'True', ca: 'Vertader' }), ok: false },
    { tipo: tr({ es: 'Numérica', en: 'Numeric', ca: 'Numèrica' }), q: tr({ es: '¿Cuántos cromosomas tiene una célula humana?', en: 'How many chromosomes does a human cell have?', ca: 'Quants cromosomes té una cèl·lula humana?' }), r: '46', ok: true },
    { tipo: tr({ es: 'Desarrollo', en: 'Long answer', ca: 'Desenvolupament' }), q: tr({ es: 'Explica la diferencia entre mitosis y meiosis.', en: 'Explain the difference between mitosis and meiosis.', ca: 'Explica la diferència entre mitosi i meiosi.' }), r: tr({ es: 'La mitosis da dos células iguales…', en: 'Mitosis gives two identical cells…', ca: 'La mitosi dona dues cèl·lules iguals…' }), ok: null },
  ]
  return (
    <Marco titulo={tr({ es: 'Examen · La célula', en: 'Exam · The cell', ca: 'Examen · La cèl·lula' })} url="tuthor.es/clase">
      <div className="space-y-2">
        {preguntas.map(p => (
          <div key={p.q} className={`rounded-xl border px-3 py-2 ${!entregado || p.ok === null ? 'border-white/10 bg-white/[0.04]' : p.ok ? 'border-green-500/40 bg-green-500/10' : 'border-red-500/40 bg-red-500/10'}`}>
            <p className="text-white/40 text-[9.5px] uppercase font-bold">{p.tipo}</p>
            <p className="text-white text-[12.5px] font-semibold">{p.q}</p>
            <p className="text-white/70 text-[12px] mt-0.5">→ {p.r} {entregado && (p.ok === null ? <span className="text-amber-300 text-[11px] font-bold">· {tr({ es: 'la corrige el profe', en: 'marked by the teacher', ca: 'la corregeix el professor' })}</span> : p.ok ? '✅' : '❌')}</p>
          </div>
        ))}
      </div>
      {entregado
        ? <div className="mt-3 flex items-center justify-between rounded-xl bg-teal-500/15 border border-teal-400/40 px-4 py-2.5">
            <span className="text-white text-sm font-bold">{tr({ es: 'Corregido al momento', en: 'Marked straight away', ca: 'Corregit al moment' })}</span>
            <span className="text-white font-black text-xl">6,7<span className="text-white/50 text-sm">/10</span></span>
          </div>
        : <button type="button" onClick={() => setEntregado(true)} className="mt-3 w-full rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-black py-2.5 text-sm">{tr({ es: 'Entregar examen', en: 'Hand in the exam', ca: 'Lliurar examen' })}</button>}
      {!entregado && <Pista>{tr({ es: 'Pulsa «Entregar» y mira cómo se corrige solo', en: 'Press “Hand in” and watch it mark itself', ca: 'Prem «Lliurar» i mira com es corregeix sol' })}</Pista>}
      {entregado && <button type="button" onClick={() => setEntregado(false)} className="block mx-auto mt-2 text-white/40 text-[11px] hover:text-white/70">↺ {tr({ es: 'Otra vez', en: 'Again', ca: 'Una altra vegada' })}</button>}
    </Marco>
  )
}

// ── Deberes: el panel del profe se va llenando ──────────────────────────────
function DemoDeberes() {
  const { tr } = useLang()
  const [hechos, setHechos] = useState({ Marta: 9.2, Nora: 8.4 })
  const alumnos = ['Marta', 'Iker', 'Nora', 'Bruno', 'Aitana']
  const notaDe = n => ({ Iker: 6.8, Bruno: 5.5, Aitana: 7.9 })[n] ?? 8
  return (
    <Marco titulo={`${tr({ es: 'Tareas', en: 'Tasks', ca: 'Tasques' })} · ${tr(CLASE)}`}>
      <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-2.5 mb-3">
        <ArteJuego slug="microscopio" className="shrink-0 w-24 aspect-video rounded-md bg-white/[0.05]" />
        <div className="min-w-0">
          <p className="text-white text-[13px] font-bold">{tr({ es: 'Bajo el Microscopio', en: 'Under the Microscope', ca: 'Sota el Microscopi' })}</p>
          <p className="text-white/45 text-[11px]">{tr({ es: 'Para el viernes · toda la clase', en: 'Due Friday · whole class', ca: 'Per divendres · tota la classe' })}</p>
          <p className="text-teal-300 text-[11px] font-bold">{Object.keys(hechos).length}/{alumnos.length} {tr({ es: 'hechas', en: 'done', ca: 'fetes' })}</p>
        </div>
      </div>
      <div className="space-y-1.5">
        {alumnos.map(n => (
          <div key={n} className="flex items-center justify-between rounded-lg bg-white/[0.03] border border-white/5 px-3 py-1.5">
            <span className="text-white text-[12.5px] font-semibold">{n}</span>
            {hechos[n] != null
              ? <span className="text-green-400 text-[11.5px] font-bold">✅ {tr({ es: 'Hecha', en: 'Done', ca: 'Feta' })} · {coma(hechos[n])}</span>
              : <button type="button" onClick={() => setHechos(h => ({ ...h, [n]: notaDe(n) }))} className="text-[11px] font-bold text-white/60 rounded-md border border-white/15 px-2 py-0.5 hover:bg-white/10">▶ {tr({ es: 'Que la juegue', en: 'Let them play', ca: 'Que la jugui' })}</button>}
          </div>
        ))}
      </div>
      <Pista>{tr({ es: 'Haz que un alumno juegue la tarea: se marca sola, con su nota', en: 'Make a student play the task: it ticks itself off, with the mark', ca: 'Fes que un alumne jugui la tasca: es marca sola, amb la seva nota' })}</Pista>
    </Marco>
  )
}

// ── Escape rooms: las dos portadas en grande ────────────────────────────────
function DemoEscape() {
  const { tr, lang, localPath } = useLang()
  const salas = [
    { to: '/juegos/taller-congelado', temporada: 'navidad', img: '/escape/navidad/portada.webp', titulo: tr({ es: 'El Taller Congelado', ca: 'El Taller Glaçat' }), sub: tr({ es: 'Navidad · Primaria, ESO y Experto · 20 o 40 min', ca: 'Nadal · Primària, ESO i Expert · 20 o 40 min' }) },
    { to: '/juegos/codice-robado', arte: 'codice-robado', titulo: 'El Códice Robado', sub: tr({ es: 'Historia de España · ESO · 45 min', ca: 'Història d’Espanya · ESO · 45 min (en castellà)' }), soloEs: true },
  ]
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {porTemporada(salas.filter(s => !s.soloEs || lang === 'es')).map(s => (
        <Link key={s.to} to={localPath(s.to)} className="group block rounded-2xl overflow-hidden border border-white/10 hover:border-amber-300/60 bg-[#141b2e]">
          <div className="relative aspect-video bg-black/30 overflow-hidden">
            {s.img
              ? <img src={s.img} alt={s.titulo} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              : <div className="absolute inset-0 bg-gradient-to-br from-[#3b2a1a] via-[#1f1a2e] to-[#0f1220] transition-transform duration-500 group-hover:scale-[1.04]">
                  <ArteJuego slug={s.arte} className="absolute right-0 top-2 w-[62%] h-[78%] opacity-90" />
                  <img src="/escape/monje-senala.webp" alt="" loading="lazy" className="absolute left-1 bottom-0 h-[92%] w-auto drop-shadow-2xl" />
                  <div className="absolute right-3 bottom-2 flex -space-x-3">
                    {['inigo', 'gil', 'lucas', 'damian'].map(x => <img key={x} src={`/escape/sospechoso-${x}.webp`} alt="" loading="lazy" className="h-14 w-14 rounded-full object-cover object-top bg-[#2a2236] border-2 border-[#141b2e]" />)}
                  </div>
                </div>}
            <span className="absolute top-2 left-2 rounded-lg bg-amber-400 text-black text-[10px] font-black uppercase px-2 py-1">🔐 Escape room</span>
          </div>
          <div className="p-4">
            <p className="text-white font-black text-xl">{s.titulo}</p>
            <p className="text-white/55 text-sm">{s.sub}</p>
            <span className="mt-3 inline-flex rounded-xl bg-amber-400 group-hover:bg-amber-300 text-black font-black text-sm px-4 py-2">▶ {tr({ es: 'Jugar gratis', ca: 'Jugar gratis' })}</span>
          </div>
        </Link>
      ))}
    </div>
  )
}

// ── Juegos para proyectar: una muestra del catálogo ─────────────────────────
function DemoJuegos() {
  const { tr, lang, lt, localPath } = useLang()
  const juegos = useMemo(() => juegosDelCatalogo(lang).filter(g => !g.escape).slice(0, 8), [lang])
  return (
    <div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {juegos.map(g => (
          <Link key={g.slug} to={localPath(g.path)} className="group rounded-xl overflow-hidden border border-white/10 hover:border-teal-400/50 bg-[#141b2e]">
            <div className="aspect-video bg-black/20"><ArteJuego slug={g.slug} className="w-full h-full p-1.5 transition-transform group-hover:scale-[1.04]" /></div>
            <p className="text-white text-[12.5px] font-bold px-2.5 py-2 truncate">{lt(g)}</p>
          </Link>
        ))}
      </div>
      <p className="text-center mt-4"><Link to={localPath('/')} className="text-teal-300 hover:text-teal-200 font-bold text-sm">{tr({ es: 'Ver los más de 100 juegos →', en: 'See all 100+ games →', ca: 'Veure els més de 100 jocs →' })}</Link></p>
    </div>
  )
}

function DemoConcurso() {
  return <div className="max-w-3xl mx-auto"><VideoRetos /></div>
}

// `ancho`: la demo va a todo lo ancho debajo de la cabecera; si no, al lado.
export const DEMOS = {
  'pasar-lista': { C: DemoAsistencia },
  'plano-de-clase': { C: DemoPlano },
  'cuaderno-de-notas': { C: DemoNotas },
  'boletin-familias': { C: DemoBoletin },
  'crear-examenes-online': { C: DemoExamen },
  'deberes-online': { C: DemoDeberes },
  'escape-room-educativo': { C: DemoEscape, ancho: true },
  'juegos-para-proyectar': { C: DemoJuegos, ancho: true },
  'concurso-en-clase': { C: DemoConcurso, ancho: true },
}
