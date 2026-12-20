import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import SEOHead from '../components/SEOHead'
import { LANDINGS_PROFE } from '../data/landingsProfe'
import TeacherAppSchema from '../components/TeacherAppSchema'
import AuthModal from '../components/AuthModal'
import { getTeacherProfile, hasTeacherAccess } from '../lib/classes'
import { darseDeAltaProfe } from '../lib/solicitudesProfe'
import { ArteJuego } from '../components/arte'
import { Acierto, Bombilla, Diana, Libro, Lista, Pizarra, Racha } from '../components/Iconos'
import VideoRetos from '../components/VideoRetos'
import { EXAMS, examLabel } from '../lib/exams'
import { sinColetilla } from '../data/retosExamenes'
import { Boletin, Chincheta, Cuaderno, Dado, Impresora, Libreta, Matraz, PasarLista, Pupitre, Tijeras } from '../components/IconosProfesor'

// BETA GRATUITA Y ABIERTA (desde el 31-oct-2026): cualquier profe se da de alta
// con sus datos y usa la cuenta al momento; la app pone sola la palabra de la
// beta (TEACHER_BETA_CODE) y deja la solicitud pendiente de validar (ver
// src/lib/solicitudesProfe.js). El camino de pago con Stripe sigue intacto en
// checkout.js y access.js, listo para reactivarse: basta con devolver aquí el
// formulario "pagar / código" que había antes y volver a importar
// TEACHER_PLAN/startCheckout.

const STAGES = [
  { id: 'primaria', label: { es: 'Primaria', en: 'Primary', ca: 'Primària' } },
  { id: 'eso', label: { es: 'ESO', en: 'Secondary', ca: 'ESO' } },
  { id: 'bachillerato', label: { es: 'Bachillerato', en: 'Sixth Form', ca: 'Batxillerat' } },
  { id: 'otro', label: { es: 'Otro', en: 'Other', ca: 'Altre' } },
]

// ── Identidad visual propia ──────────────────────────────────────────────────
// Esta landing necesita sentirse como un SaaS aparte, no como una página más
// del sitio: pinta su propio fondo a pantalla completa por encima del bosque
// animado global (Layout en App.jsx). Al estar dentro del wrapper `relative
// z-10` de Layout, cualquier z-index basta para taparlo — es un nuevo
// stacking context que se pinta entero por encima del fondo (z-0) y las
// partículas (z-0), sin tocar App.jsx.
function SaasBackground() {
  return (
    <div
      className="fixed inset-0"
      style={{
        background: `
          radial-gradient(1100px 550px at 15% -5%, rgba(45,212,191,0.16), transparent 60%),
          radial-gradient(900px 500px at 88% 8%, rgba(139,92,246,0.18), transparent 60%),
          linear-gradient(180deg, #060612 0%, #0a0b18 45%, #06060f 100%)
        `,
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
    </div>
  )
}

// Marco de navegador decorativo para los mockups del producto: son
// recreaciones estáticas de las pantallas reales (ProfesorPanel, ProfesorClase,
// Clase.jsx) con datos de ejemplo, no capturas — así siempre quedan nítidas y
// no hay que mantener imágenes sincronizadas con la UI real.
function BrowserFrame({ children }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0d0e1a] shadow-2xl shadow-black/50 overflow-hidden select-none pointer-events-none">
      <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-white/5 bg-white/[0.02]">
        <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        <span className="ml-3 text-[10px] text-white/25 font-mono">tuthor.es/profesor</span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  )
}

function MockClassList() {
  const { tr } = useLang()
  return (
    <BrowserFrame>
      <p className="text-white font-black text-sm mb-3">{tr({ es: "Mis clases", en: "My classes", ca: "Les meves classes" })}</p>
      <div className="space-y-2">
        {[{ name: tr({ es: "3º ESO A", en: "Class 9A", ca: "3r ESO A" }), n: 24, code: 'F7K2QX' }, { name: tr({ es: "4º ESO B", en: "Class 10B", ca: "4t ESO B" }), n: 19, code: 'M3RT9L' }].map(c => (
          <div key={c.code} className="flex items-center justify-between gap-3 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5">
            <div>
              <p className="text-white text-[13px] font-bold">{c.name}</p>
              <p className="text-white/40 text-[11px]">{c.n} {tr({ es: "alumnos", en: "students", ca: "alumnes" })}</p>
            </div>
            <span className="font-mono text-[11px] bg-black/30 border border-white/10 rounded-lg px-2 py-1 text-teal-300">{c.code}</span>
          </div>
        ))}
      </div>
    </BrowserFrame>
  )
}

// 26 nombres distintos — ni uno repetido, para que una clase llena no lea
// como la misma ficha clonada 26 veces. 4 pupitres se quedan vacíos a
// propósito (30 huecos, no 26): un plano perfectamente lleno sin un solo
// hueco libre se ve más a maqueta imposible que a clase real.
const NOMBRES_CLASE = [
  'Marta', 'Iker', 'Nora', 'Bruno', 'Aitana', 'Leo', 'Uxue', 'Diego',
  'Sara', 'Pau', 'Elena', 'Mario', 'Vera', 'Hugo', 'Alba', 'Nico',
  'Julia', 'Enzo', 'Carla', 'Rubén', 'Naia', 'Marc', 'Lucía', 'Adrián',
  'Irene', 'Álex',
]
const HUECOS_PLANO = 30

function MockSeating() {
  const { tr } = useLang()
  const mesas = Array.from({ length: HUECOS_PLANO }, (_, i) => NOMBRES_CLASE[i] ?? null)
  return (
    <BrowserFrame>
      <div className="flex items-center justify-between mb-3">
        <p className="flex items-center gap-1.5 text-white font-black text-sm"><Pupitre className="w-4 h-4" />{tr({ es: "Aula", en: "Classroom", ca: "Aula" })} · {tr({ es: "3º ESO A", en: "Class 9A", ca: "3r ESO A" })}</p>
        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-lg bg-teal-600 text-white"><Dado className="w-3 h-3" />{tr({ es: "Sale a la pizarra", en: "Up to the board", ca: "Surt a la pissarra" })}</span>
      </div>
      <div className="rounded-lg bg-white/[0.07] py-1.5 text-center mb-2">
        <span className="text-white/35 text-[9px] uppercase tracking-[0.3em] font-bold">{tr({ es: "Pizarra", en: "Board", ca: "Pissarra" })}</span>
      </div>
      <div className="grid grid-cols-6 gap-1">
        {mesas.map((n, i) => (
          <div key={i} className={`aspect-[4/3] rounded-md border flex items-center justify-center text-center leading-tight px-0.5 text-[8px] font-bold ${
            n ? 'bg-white/10 border-white/20 text-white' : 'border-dashed border-white/10 text-white/15'
          }`}>
            {n || '·'}
          </div>
        ))}
      </div>
    </BrowserFrame>
  )
}

function MockTasks() {
  const { tr } = useLang()
  const rows = [
    { label: tr({ es: "Guerra Civil — ¿Quién es quién?", en: "Who is Who? — Scientists", ca: "Guerra Civil — Qui és qui?" }), arte: 'quien-es-quien', done: 3, total: 4 },
    { label: tr({ es: "Fuerza Neta", en: "Net Force", ca: "Força Neta" }), arte: 'fuerza-neta', done: 1, total: 4 },
    { label: tr({ es: "Traer el libro de texto", en: "Bring the textbook", ca: "Portar el llibre de text" }), done: 4, total: 4 },
  ]
  return (
    <BrowserFrame>
      <div className="flex items-center justify-between mb-3">
        <p className="text-white font-black text-sm">{tr({ es: "Tareas", en: "Assignments", ca: "Tasques" })} · {tr({ es: "3º ESO A", en: "Class 9A", ca: "3r ESO A" })}</p>
        <span className="text-[10px] font-bold px-2 py-1 rounded-lg bg-teal-600 text-white">+ {tr({ es: "Asignar tarea", en: "Assign task", ca: "Assignar tasca" })}</span>
      </div>
      <div className="space-y-2">
        {rows.map(r => (
          <div key={r.label} className="flex items-center gap-3 bg-white/[0.04] border border-white/10 rounded-xl px-3.5 py-2.5">
            {r.arte
              ? <ArteJuego slug={r.arte} className="shrink-0 w-11 aspect-video rounded-md bg-white/[0.05]" />
              : <span className="shrink-0 w-11 h-[25px] rounded-md bg-white/[0.05] grid place-items-center"><Chincheta className="w-4 h-4" /></span>}
            <span className="flex-1 text-white text-[12.5px] font-semibold truncate">{r.label}</span>
            <div className="flex-1 max-w-[70px] bg-white/5 rounded-full h-1.5">
              <div className="h-1.5 rounded-full bg-teal-500" style={{ width: `${(r.done / r.total) * 100}%` }} />
            </div>
            <span className="text-white/45 text-[11px] font-semibold tabular-nums w-8 text-right">{r.done}/{r.total}</span>
          </div>
        ))}
      </div>
    </BrowserFrame>
  )
}

// Para la HERO: "lleva tu clase a Tuthor" necesita su propia imagen, no la
// misma que "asigna tareas" un poco más abajo (MockTasks) — dos bloques con
// el mismo mockup leían como que solo hay una pantalla en todo el producto.
// Esta muestra la otra mitad de la promesa del titular: no solo asignas,
// también VES cómo le va a cada alumno con solo tocar su nombre.
function MockStudentDetail() {
  const { tr } = useLang()
  return (
    <BrowserFrame>
      <p className="text-white font-black text-sm mb-3">{tr({ es: "Alumnos", en: "Students", ca: "Alumnes" })} · {tr({ es: "3º ESO A", en: "Class 9A", ca: "3r ESO A" })}</p>
      <div className="space-y-2">
        <div className="rounded-xl border border-violet-400/30 bg-violet-500/[0.09] px-3.5 py-3">
          <div className="flex items-center justify-between mb-2.5">
            <p className="text-white text-[13px] font-bold">Nora</p>
            <span className="text-violet-300 text-[10px] font-bold">{tr({ es: "Ficha ▾", en: "Profile ▾", ca: "Fitxa ▾" })}</span>
          </div>
          <div className="grid grid-cols-3 gap-2 mb-2.5">
            <div className="bg-black/25 rounded-lg py-2 text-center">
              <p className="text-amber-400 font-black text-sm leading-none">340</p>
              <p className="text-white/40 text-[9px] mt-1">{tr({ es: "monedas", en: "coins", ca: "monedes" })}</p>
            </div>
            <div className="bg-black/25 rounded-lg py-2 text-center">
              <p className="text-green-400 font-black text-sm leading-none">12</p>
              <p className="text-white/40 text-[9px] mt-1">{tr({ es: "aprobados", en: "passed", ca: "aprovats" })}</p>
            </div>
            <div className="bg-black/25 rounded-lg py-2 text-center">
              <p className="flex items-center justify-center gap-1 text-white font-black text-sm leading-none"><Racha className="w-3.5 h-3.5" />5</p>
              <p className="text-white/40 text-[9px] mt-1">{tr({ es: "racha", en: "streak", ca: "ratxa" })}</p>
            </div>
          </div>
          <p className="text-white/40 text-[10.5px]">{tr({ es: "Última actividad: hoy · Fuerza Neta — 92 pts", en: "Last activity: today · Net Force — 92 pts", ca: "Darrera activitat: avui · Força Neta — 92 pts" })}</p>
        </div>
        {['Iker', 'Bruno'].map(n => (
          <div key={n} className="flex items-center justify-between bg-white/[0.04] border border-white/10 rounded-xl px-3.5 py-2.5">
            <span className="text-white text-[12.5px] font-semibold">{n}</span>
            <span className="text-white/25 text-[11px]">→</span>
          </div>
        ))}
      </div>
    </BrowserFrame>
  )
}

function MockStudentView() {
  const { tr } = useLang()
  return (
    <BrowserFrame>
      <p className="flex items-center gap-1.5 text-white font-black text-sm mb-3"><Pizarra className="w-4 h-4" />{tr({ es: "Mi clase", en: "My class", ca: "La meva classe" })}</p>
      <div className="space-y-2">
        <div className="border border-red-500/30 rounded-xl px-3.5 py-2.5 bg-white/[0.04]">
          <p className="text-white text-[12.5px] font-bold">{tr({ es: "Traer el libro de texto", en: "Bring the textbook", ca: "Portar el llibre de text" })}</p>
          <p className="text-[11px] mt-0.5"><span className="text-white/40">{tr({ es: "3º ESO A", en: "Class 9A", ca: "3r ESO A" })} · </span><span className="text-red-400 font-semibold">{tr({ es: "vence 3 ago", en: "due 3 Aug", ca: "venç 3 ag" })}</span></p>
        </div>
        <div className="border border-white/10 rounded-xl px-3.5 py-2.5 bg-white/[0.04] flex items-center justify-between gap-3">
          <div>
            <p className="text-white text-[12.5px] font-bold">{tr({ es: "Fuerza Neta", en: "Net Force", ca: "Força Neta" })}</p>
            <p className="text-white/40 text-[11px] mt-0.5">{tr({ es: "3º ESO A", en: "Class 9A", ca: "3r ESO A" })} · {tr({ es: "vence 7 ago", en: "due 7 Aug", ca: "venç 7 ag" })}</p>
          </div>
          <span className="text-white/30 text-[11px] shrink-0">{tr({ es: "Pendiente", en: "To do", ca: "Pendent" })}</span>
        </div>
        <div className="border border-white/10 rounded-xl px-3.5 py-2.5 bg-white/[0.04] flex items-center justify-between gap-3">
          <p className="text-white text-[12.5px] font-bold truncate">{tr({ es: "Guerra Civil — ¿Quién es quién?", en: "Who is Who? — Scientists", ca: "Guerra Civil — Qui és qui?" })}</p>
          <span className="inline-flex items-center gap-1 text-green-400 text-[11px] font-bold shrink-0"><Acierto className="w-3 h-3" />{tr({ es: "Hecha", en: "Done", ca: "Feta" })} <span className="text-white/40">92 pts</span></span>
        </div>
      </div>
    </BrowserFrame>
  )
}

// Tabla, no cuadrícula de mesas: a propósito lo más distinto posible de
// MockSeating aunque las dos vivan en la misma clase — así ninguna de las
// dos lee como la misma imagen repetida con otro color.
// El cuaderno con lo que lo distingue: cada columna lleva su PESO (el % que
// ocupa en la media) y una de ellas viene de un examen que Tuthor ya corrigió.
// Sin eso, la captura era una tabla de números que no cuenta nada.
function MockGrades() {
  const { tr } = useLang()
  const columnas = [
    { nombre: tr({ es: "Examen", en: "Exam", ca: "Examen" }), pct: '60%' },
    { nombre: tr({ es: "Libreta", en: "Notebook", ca: "Llibreta" }), pct: '20%' },
    { nombre: tr({ es: "Célula", en: "Cell", ca: "Cèl·lula" }), pct: '20%', deTuthor: true },
  ]
  const alumnos = [
    { name: 'Marta', notas: [8.5, 7, 9], media: 8.3 },
    { name: 'Iker', notas: [6, 5.5, 7.5], media: 6.2 },
    { name: 'Nora', notas: [9.5, 9, 10], media: 9.5 },
    { name: 'Bruno', notas: [4.5, 6, 5] , media: 4.9 },
    { name: 'Aitana', notas: [7, 8, 7.5], media: 7.3 },
  ]
  const trimestres = [tr({ es: "Todas", en: "All", ca: "Totes" }), tr({ es: "1º", en: "T1", ca: "1r" }), tr({ es: "2º", en: "T2", ca: "2n" }), tr({ es: "3º", en: "T3", ca: "3r" })]
  return (
    <BrowserFrame>
      <div className="flex items-center justify-between mb-3">
        <p className="flex items-center gap-1.5 text-white font-black text-sm"><Cuaderno className="w-4 h-4" />{tr({ es: "Notas", en: "Grades", ca: "Notes" })} · {tr({ es: "3º ESO A", en: "Class 9A", ca: "3r ESO A" })}</p>
        <span className="text-[10px] font-bold px-2 py-1 rounded-lg border border-teal-500/40 text-teal-300">{tr({ es: "↓ Traer tarea", en: "↓ Import task", ca: "↓ Portar tasca" })}</span>
      </div>
      <div className="flex gap-1.5 mb-2.5">
        {trimestres.map((t, i) => (
          <span key={t} className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${i === 0 ? 'bg-teal-600 text-white' : 'bg-white/5 text-white/40'}`}>
            {t}
          </span>
        ))}
      </div>
      <div className="rounded-xl border border-white/10 overflow-hidden">
        <div className="grid grid-cols-[1fr_repeat(3,42px)_38px] bg-white/5 px-3 py-1.5 text-[9px] font-bold text-white/40 uppercase tracking-wide">
          <span>{tr({ es: "Alumno", en: "Student", ca: "Alumne" })}</span>
          {columnas.map(c => (
            <span key={c.nombre} className="text-center leading-tight">
              <span className={c.deTuthor ? 'text-teal-300' : ''}>{c.nombre}</span>
              <span className="block text-white/25 normal-case">{c.pct}</span>
            </span>
          ))}
          <span className="text-center text-white/60">{tr({ es: "Media", en: "Average", ca: "Mitjana" })}</span>
        </div>
        {alumnos.map((a, i) => (
          <div key={a.name} className={`grid grid-cols-[1fr_repeat(3,42px)_38px] items-center px-3 py-2 ${i < alumnos.length - 1 ? 'border-b border-white/5' : ''}`}>
            <span className="text-white text-[12px] font-semibold truncate">{a.name}</span>
            {a.notas.map((n, j) => (
              <span key={j} className={`text-center text-[11px] font-black tabular-nums ${n >= 5 ? 'text-green-400' : 'text-red-400'}`}>{n}</span>
            ))}
            <span className={`text-center text-[11px] font-black tabular-nums ${a.media >= 5 ? 'text-white' : 'text-red-300'}`}>{a.media}</span>
          </div>
        ))}
      </div>
      <p className="text-white/30 text-[9.5px] mt-2 leading-relaxed">
        {tr({ es: "La columna en verde salió sola del examen de Tuthor · la media respeta los pesos", en: "The green column came straight from the Tuthor exam · the average respects the weights", ca: "La columna en verd ha sortit sola de l’examen de Tuthor · la mitjana respecta els pesos" })}
      </p>
    </BrowserFrame>
  )
}

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Profesores() {
  const { user } = useAuth()
  const { lang, tr, localPath } = useLang()
  const navigate = useNavigate()

  // true en cuanto se sabe si ESTE usuario ya tiene acceso de profesor — solo
  // tiene sentido comprobarlo con sesión, así que sin usuario no hay nada que
  // esperar (ver `loading` más abajo, que no necesita este estado para eso).
  const [profileChecked, setProfileChecked] = useState(false)
  const [esProfe, setEsProfe] = useState(false)
  // Viene de «Crear un reto» sin ser profe todavía: se le explica junto al alta
  const [pideReto, setPideReto] = useState(false)
  // Desde el aviso «Juégalo en directo» de un juego (AvisoDirecto): ese juego ya elegido
  const [examenPedido] = useState(() => { const e = new URLSearchParams(window.location.search).get('examen'); return e && EXAMS[e] ? e : null })
  const [showAuth, setShowAuth] = useState(false)
  const [schoolName, setSchoolName] = useState('')
  const [stage, setStage] = useState('eso')
  const [nombre, setNombre] = useState('')
  const [materias, setMaterias] = useState('')
  const [status, setStatus] = useState('idle')

  // Quien llega a ver los retos (#retos, desde la portada) baja hasta ellos
  // y, aunque ya sea profe, no se le manda al panel: viene a ver el vídeo
  const aRetos = typeof window !== 'undefined' && window.location.hash === '#retos'
  const aEmpezar = typeof window !== 'undefined' && window.location.hash === '#empezar'
  useEffect(() => {
    if (!aRetos && !aEmpezar) return
    const t = setTimeout(() => scrollTo(aRetos ? 'retos' : 'empezar'), 300)
    return () => clearTimeout(t)
  }, [aRetos, aEmpezar])

  useEffect(() => {
    if (!user) return
    getTeacherProfile(user.uid).then(profile => {
      if (hasTeacherAccess(profile) && !aRetos) { navigate(localPath('/profesor'), { replace: true }); return }
      setEsProfe(hasTeacherAccess(profile))
      setProfileChecked(true)
    }).catch(() => setProfileChecked(true))
  }, [user]) // eslint-disable-line react-hooks/exhaustive-deps

  async function handleSubmit(e) {
    e.preventDefault()
    if (!user) { setShowAuth(true); return }
    setStatus('sending')
    try {
      // Alta abierta: la cuenta es de profe al momento y la solicitud queda
      // pendiente de validar (ver src/lib/solicitudesProfe.js)
      await darseDeAltaProfe(user, { nombre: (nombre || user.displayName || '').trim(), centro: schoolName, etapa: stage, materias, mensaje: '' })
      navigate(localPath('/profesor'))
    } catch {
      setStatus('error')
    }
  }

  // Título y descripción pensados para quien busca "herramientas para
  // profesores" (o variantes: gestión de clase, pasar lista online, notas
  // online) — no un genérico "Profesores y centros" que no encaja con ningún
  // término de búsqueda real. Mantener en sync con STATIC_META['/profesores']
  // en scripts/seoMeta.mjs: esta es la meta que de verdad llega a producción
  // (la página renderiza a tiempo en el prerender), esa otra es solo el
  // respaldo de emergencia si algún día dejara de hacerlo.
  const metaTitle = tr({
    es: 'Herramientas gratis para profesores',
    en: 'Free tools for teachers',
    ca: 'Eines gratuïtes per a professors',
  })
  const metaDesc = tr({
    es: 'Pasa lista, lleva las notas con tus propios porcentajes, crea exámenes y imprime lo que necesites en papel. Gratis durante la beta, sin tarjeta ni permanencia.',
    en: 'Take attendance, keep grades with your own weightings, build quizzes and print whatever you need on paper. Free during the beta, no card required.',
    ca: 'Passa llista, porta les notes amb els teus percentatges, crea exàmens i imprimeix el que necessitis en paper. Gratis durant la beta, sense targeta.',
  })

  if (user === undefined || (user && !profileChecked)) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <p className="text-white/30 text-sm">{tr({ es: 'Cargando…', en: 'Loading…', ca: 'Carregant…' })}</p>
      </div>
    )
  }

  const comparisonRows = [
    { label: tr({ es: 'Jugar y hacer exámenes', en: 'Play games and take exams', ca: 'Jugar i fer exàmens' }), free: true, teacher: true },
    { label: tr({ es: 'Rachas, monedas y tienda', en: 'Streaks, coins and shop', ca: 'Ratxes, monedes i botiga' }), free: true, teacher: true },
    { label: tr({ es: 'Crear clases con código de acceso', en: 'Create classes with an access code', ca: 'Crear classes amb codi d\'accés' }), free: false, teacher: true },
    { label: tr({ es: 'Asignar tareas (juego, examen o texto)', en: 'Assign tasks (game, exam or text)', ca: 'Assignar tasques (joc, examen o text)' }), free: false, teacher: true },
    { label: tr({ es: 'Crear tus propios exámenes tipo test', en: 'Build your own multiple-choice quizzes', ca: 'Crear els teus propis examens tipus test' }), free: false, teacher: true },
    { label: tr({ es: 'Plano de la clase y modo puntos', en: 'Seating plan and points mode', ca: 'Plànol de la classe i mode punts' }), free: false, teacher: true },
    { label: tr({ es: 'Pasar lista y llevar notas por trimestre', en: 'Take attendance and grades by term', ca: 'Passar llista i portar notes per trimestre' }), free: false, teacher: true },
    { label: tr({ es: 'Boletín para familias', en: 'Report for families', ca: 'Butlletí per a famílies' }), free: false, teacher: true },
    { label: tr({ es: 'Ver progreso agregado de la clase', en: 'See aggregated class progress', ca: 'Veure el progrés agregat de la classe' }), free: false, teacher: true },
  ]

  return (
    <div className="relative">
      <SaasBackground />
      <SEOHead title={metaTitle} description={metaDesc} path="/profesores" lang={lang} />
      <TeacherAppSchema lang={lang} />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        <Link to={localPath('/')} className="inline-flex items-center gap-1 text-white/35 hover:text-white/70 text-xs mt-6 mb-2 transition-colors">
          ← {tr({ es: 'Volver a Tuthor', en: 'Back to Tuthor', ca: 'Tornar a Tuthor' })}
        </Link>

        {/* ── HERO ── */}
        <section className="pt-10 pb-16 sm:pt-16 sm:pb-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex flex-wrap gap-2 mb-5">
              {/* El texto del badge dobla como refuerzo SEO on-page: es la
                  frase que se busca ("herramientas para profesores"), no un
                  genérico "Tuthor para centros" que no la contiene. */}
              <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-teal-300 bg-teal-500/10 border border-teal-500/20 rounded-full px-3 py-1.5">
                {tr({ es: 'Herramientas para profesores', en: 'Tools for teachers', ca: 'Eines per a professors' })}
              </span>
              <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded-full px-3 py-1.5">
                <Matraz className="inline w-3.5 h-3.5 -mt-0.5 mr-1" />{tr({ es: 'Beta gratuita', en: 'Free beta', ca: 'Beta gratuïta' })}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-white leading-[1.05] mb-5">
              {tr({ es: 'Lleva tu clase a Tuthor', en: 'Bring your class to Tuthor', ca: 'Porta la teva classe a Tuthor' })}
            </h1>
            <p className="text-white/55 text-base sm:text-lg mb-3 max-w-md">
              {tr({
                es: 'Crea una clase, asigna tareas y mira en un panel quién ha jugado, quién ha aprobado y quién todavía no ha entrado.',
                en: 'Create a class, assign tasks and see in one panel who has played, who has passed, and who hasn\'t logged in yet.',
                ca: 'Crea una classe, assigna tasques i mira en un panell qui ha jugat, qui ha aprovat i qui encara no ha entrat.',
              })}
            </p>
            <p className="text-amber-300/70 text-[13px] mb-8 max-w-md">
              {tr({
                es: 'Está en fase de pruebas: es gratis mientras dure y algunas cosas pueden cambiar. Tus datos se guardan igual que en el resto de Tuthor, según nuestra política de privacidad.',
                en: 'It\'s in testing: free while it lasts, and some things may change. Your data is stored just like the rest of Tuthor, under our privacy policy.',
                ca: 'Està en fase de proves: és gratis mentre duri i algunes coses poden canviar. Les teves dades es guarden igual que a la resta de Tuthor.',
              })}
            </p>
            <div className="flex flex-wrap gap-3">
              <button onClick={() => scrollTo('empezar')}
                className="px-6 py-3.5 bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]">
                {tr({ es: 'Empezar gratis →', en: 'Start for free →', ca: 'Començar gratis →' })}
              </button>
              <button onClick={() => scrollTo('features')}
                className="px-6 py-3.5 border border-white/15 hover:border-white/30 text-white/80 hover:text-white font-bold text-sm rounded-xl transition-colors">
                {tr({ es: 'Ver cómo funciona', en: 'See how it works', ca: 'Veure com funciona' })}
              </button>
            </div>
          </div>
          <div className="lg:pl-6">
            <MockStudentDetail />
          </div>
        </section>

        {/* ── NUEVO: RETOS DE CLASE ── */}
        <section id="retos" className="py-12 sm:py-16 scroll-mt-8">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <span className="inline-block text-[11px] font-black uppercase tracking-widest text-black bg-amber-400 rounded-full px-3 py-1 mb-3">{tr({ es: 'Nuevo', en: 'New', ca: 'Nou' })}</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">{tr({ es: 'Retos de clase: como un concurso, con los juegos de Tuthor', en: 'Class challenges: like a quiz show, with Tuthor’s games', ca: 'Reptes de classe: com un concurs, amb els jocs de Tuthor' })}</h2>
            <p className="text-white/55 text-[15px] leading-relaxed">{tr({
              es: 'Proyectas la pregunta en la pizarra y cada alumno responde en su móvil, contra el reloj y con ranking en directo. O lo mandas de deberes y ves la nota de cada uno. Tus alumnos no necesitan cuenta: un código y su nombre.',
              en: 'You project the question on the board and every student answers on their phone, against the clock, with a live ranking. Or you set it as homework and see everyone’s mark. Your students don’t need an account: a code and their name.',
              ca: 'Projectes la pregunta a la pissarra i cada alumne respon al mòbil, contra rellotge i amb rànquing en directe. O l’envies de deures i veus la nota de cadascú. Els alumnes no necessiten compte: un codi i el seu nom.',
            })}</p>
          </div>
          <div className="max-w-3xl mx-auto"><VideoRetos /></div>
          <div className="grid sm:grid-cols-3 gap-3 max-w-3xl mx-auto mt-6">
            {[
              ['1', { es: 'Crea el reto', en: 'Create the challenge', ca: 'Crea el repte' }, { es: 'En tu clase, «＋ Mandar a la clase»: elige juego, nivel y segundos por pregunta.', en: 'In your class, “＋ Send to the class”: pick the game, level and seconds per question.', ca: 'A la teva classe, «＋ Enviar a la classe»: tria joc, nivell i segons per pregunta.' }],
              ['2', { es: 'Proyecta el código', en: 'Project the code', ca: 'Projecta el codi' }, { es: 'Entran en tuthor.es/reto con el código o el QR y escriben su nombre.', en: 'They go to tuthor.es/en/reto with the code or the QR and type their name.', ca: 'Entren a tuthor.es/ca/reto amb el codi o el QR i escriuen el seu nom.' }],
              ['3', { es: 'A jugar', en: 'Play', ca: 'A jugar' }, { es: 'Tú pasas las preguntas; ellos responden en el móvil. Al final, el podio.', en: 'You move through the questions; they answer on their phones. At the end, the podium.', ca: 'Tu passes les preguntes; ells responen al mòbil. Al final, el podi.' }],
            ].map(([n, t, d]) => (
              <div key={n} className="rounded-2xl bg-[#141b2e] border border-white/[0.08] p-4">
                <span className="w-8 h-8 rounded-full bg-amber-400 text-black font-black grid place-items-center mb-2">{n}</span>
                <p className="text-white font-black">{tr(t)}</p>
                <p className="text-white/55 text-sm mt-1">{tr(d)}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-6">
            {examenPedido && (
              <p className="text-amber-200 text-sm font-bold mb-2">🎮 {tr({ es: 'Con este juego:', en: 'With this game:', ca: 'Amb aquest joc:' })} {sinColetilla(examLabel(examenPedido, lang))}</p>
            )}
            {/* El profe crea los retos en su panel; quien aún no lo es, se apunta abajo */}
            <button type="button" onClick={() => { if (esProfe) { navigate(`${localPath('/profesor')}?tab=retos${examenPedido ? `&examen=${examenPedido}` : ''}`); return } setPideReto(true); scrollTo('empezar') }}
              className="inline-block px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-black font-black text-sm rounded-xl transition-transform hover:scale-[1.02]">
              🏆 {tr({ es: 'Crear un reto gratis →', en: 'Create a free challenge →', ca: 'Crear un repte gratis →' })}
            </button>
            <p className="text-white/40 text-xs mt-2">{tr({ es: 'Tus alumnos entran en tuthor.es/reto con el código: no necesitan cuenta.', en: 'Your students go to tuthor.es/en/reto with the code: no account needed.', ca: 'Els alumnes entren a tuthor.es/ca/reto amb el codi: no necessiten compte.' })}</p>
          </div>
        </section>

        {/* ── FEATURES ── */}
        <section id="features" className="py-16 sm:py-20 space-y-20 sm:space-y-28 scroll-mt-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="order-2 lg:order-1"><MockClassList /></div>
            <div className="order-1 lg:order-2">
              <span className="w-12 h-12 rounded-xl bg-teal-500/12 grid place-items-center mb-3"><Pizarra className="w-7 h-7" /></span>
              <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">
                {tr({ es: 'Crea una clase en segundos', en: 'Create a class in seconds', ca: 'Crea una classe en segons' })}
              </h2>
              <p className="text-white/55 text-[15px] leading-relaxed">
                {tr({
                  es: 'Cada clase tiene su propio código. Tus alumnos lo introducen desde su cuenta de Tuthor de siempre — no necesitan crear nada nuevo ni descargar otra app.',
                  en: 'Each class gets its own code. Your students enter it from their usual Tuthor account — no new sign-up, no separate app.',
                  ca: 'Cada classe té el seu propi codi. Els teus alumnes l\'introdueixen des del seu compte de Tuthor de sempre — no necessiten crear res nou.',
                })}
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="w-12 h-12 rounded-xl bg-amber-500/12 grid place-items-center mb-3"><Pupitre className="w-7 h-7" /></span>
              <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">
                {tr({ es: 'El plano de la clase, en el móvil', en: 'The classroom plan, on your phone', ca: 'El plànol de la classe, al mòbil' })}
              </h2>
              <p className="text-white/55 text-[15px] leading-relaxed">
                {tr({
                  es: 'Sienta a cada alumno tocando su mesa, sortea sitios cuando haga falta y saca a alguien a la pizarra sin repetir siempre a los mismos. Toca una mesa ocupada y ves ahí mismo sus resultados.',
                  en: 'Seat each student by tapping their desk, shuffle seats when you need to, and pick someone for the board without always repeating the same names. Tap an occupied desk to see their results right there.',
                  ca: 'Asseu cada alumne tocant la seva taula, sorteja llocs quan calgui i treu algú a la pissarra sense repetir sempre els mateixos.',
                })}
              </p>
            </div>
            <div><MockSeating /></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="w-12 h-12 rounded-xl bg-blue-500/12 grid place-items-center mb-3"><Libro className="w-7 h-7" /></span>
              <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">
                {tr({ es: 'Asigna tareas, ellos juegan', en: 'Assign tasks, they play', ca: 'Assigna tasques, ells juguen' })}
              </h2>
              <p className="text-white/55 text-[15px] leading-relaxed">
                {tr({
                  es: 'Elige un juego, un examen por tema (ej. Guerra Civil Española) o escribe una tarea libre. Se la mandas a toda la clase o a alumnos concretos, con fecha límite, y se completa sola al jugarla.',
                  en: 'Pick a game, an exam by topic (e.g. the Spanish Civil War) or write a free-text task. Send it to the whole class or specific students, with a due date — it completes itself as they play.',
                  ca: 'Tria un joc, un examen per tema (ex. Guerra Civil Espanyola) o escriu una tasca lliure. L\'envies a tota la classe o a alumnes concrets, amb data límit.',
                })}
              </p>
            </div>
            <div className="min-w-0"><MockTasks /></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="order-2 lg:order-1"><MockStudentView /></div>
            <div className="order-1 lg:order-2">
              <span className="w-12 h-12 rounded-xl bg-violet-500/12 grid place-items-center mb-3"><Lista className="w-7 h-7" /></span>
              <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">
                {tr({ es: 'Tus alumnos ven todo claro', en: 'Your students see everything clearly', ca: 'Els teus alumnes ho veuen tot clar' })}
              </h2>
              <p className="text-white/55 text-[15px] leading-relaxed">
                {tr({
                  es: 'En su perfil aparece un único sitio con sus tareas pendientes y hechas, con la fecha límite bien visible — nada se pierde en un chat o un cuaderno.',
                  en: 'Their profile has one place for pending and completed tasks, with the due date clearly visible — nothing gets lost in a chat or a notebook.',
                  ca: 'Al seu perfil apareix un únic lloc amb les seves tasques pendents i fetes, amb la data límit ben visible.',
                })}
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="w-12 h-12 rounded-xl bg-red-500/12 grid place-items-center mb-3"><Cuaderno className="w-7 h-7" /></span>
              <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">
                {tr({ es: 'El cuaderno de notas, con TUS porcentajes', en: 'A gradebook with YOUR weightings', ca: 'El quadern de notes, amb ELS TEUS percentatges' })}
              </h2>
              <p className="text-white/55 text-[15px] leading-relaxed">
                {tr({
                  es: 'Cada columna pesa lo que tú digas: si el examen es el 60% y la libreta el 20%, la media que ves ya es la tuya, sin recalcular nada en Excel. Y las notas de los exámenes que mandas por Tuthor entran solas con un botón — están corregidas, no hace falta teclearlas una a una.',
                  en: 'Each column weighs what you say: if the exam is 60% and the notebook 20%, the average you see is already yours — no recalculating in Excel. And the grades from exams you set through Tuthor come in with one button: they are already marked, so there is nothing to type in.',
                  ca: 'Cada columna pesa el que tu diguis: si l\'examen és el 60% i la llibreta el 20%, la mitjana que veus ja és la teva, sense recalcular res a l\'Excel. I les notes dels exàmens que manes per Tuthor entren soles amb un botó — ja estan corregides.',
                })}
              </p>
            </div>
            <div><MockGrades /></div>
          </div>

          {/* Módulos opcionales: se activan por clase desde "Más módulos" —
              se muestran en cuadrícula compacta (no como bloque alterno de
              página completa) porque son seis capacidades y no todas las
              clases las usan todas; el objetivo aquí es que se sepa que
              existen, no repetir el ritmo largo de los bloques de arriba. */}
          <div>
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">
                {tr({ es: 'Y lo que necesites cuando lo necesites', en: 'And whatever you need, when you need it', ca: 'I el que necessitis quan ho necessitis' })}
              </h2>
              <p className="text-white/45 text-sm max-w-lg mx-auto">
                {tr({
                  es: 'Módulos que activas o desactivas por clase desde "Más módulos" — no hace falta montar el aula entera de golpe.',
                  en: 'Modules you turn on or off per class from "More modules" — no need to set up the whole classroom at once.',
                  ca: 'Mòduls que actives o desactives per classe des de "Més mòduls" — no cal muntar l\'aula sencera de cop.',
                })}
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { Icono: PasarLista, title: tr({ es: 'Pasar lista', en: 'Take attendance', ca: 'Passar llista' }),
                  desc: tr({ es: 'Marca faltas en segundos, para hoy o cualquier día pasado.', en: 'Mark absences in seconds, for today or any past day.', ca: 'Marca faltes en segons, per avui o qualsevol dia passat.' }) },
                { Icono: Bombilla, title: tr({ es: 'Crea tus propios exámenes', en: 'Build your own quizzes', ca: 'Crea els teus propis examens' }),
                  desc: tr({ es: 'Preguntas de tipo test, tuyas, que se envían como tarea y se corrigen solas.', en: 'Your own multiple-choice questions, sent as a task and self-graded.', ca: 'Preguntes tipus test, teves, que s\'envien com a tasca i es corregeixen soles.' }) },
                { Icono: Libreta, title: tr({ es: 'Observaciones', en: 'Notes on students', ca: 'Observacions' }),
                  desc: tr({ es: 'Anota algo puntual sobre un alumno, con fecha, para no fiarlo todo a la memoria.', en: 'Jot down something about a student, dated, instead of relying on memory.', ca: 'Anota algo puntual sobre un alumne, amb data, per no fiar-ho tot a la memòria.' }) },
                { Icono: Boletin, title: tr({ es: 'Boletín para familias', en: 'Report for families', ca: 'Butlletí per a famílies' }),
                  desc: tr({ es: 'Un resumen con notas, asistencia y observaciones, listo para compartir.', en: 'A summary of grades, attendance and notes, ready to share.', ca: 'Un resum amb notes, assistència i observacions, llest per compartir.' }) },
                { Icono: Diana, title: tr({ es: 'Cómo va cada alumno', en: 'How each student is doing', ca: 'Com va cada alumne' }),
                  desc: tr({ es: 'Abre a uno y ves su desglose materia a materia: qué domina, qué le cuesta y cuánto ha practicado.', en: 'Open a student and see a subject-by-subject breakdown: what they have nailed, what they struggle with and how much they have practised.', ca: 'Obre un alumne i veus el desglossament matèria a matèria: què domina, què li costa i quant ha practicat.' }) },
                { Icono: Impresora, title: tr({ es: 'Todo, también en papel', en: 'All of it on paper too', ca: 'Tot, també en paper' }),
                  desc: tr({ es: 'Notas y asistencia listas para imprimir o guardar en PDF: por mes, por trimestre o el curso entero.', en: 'Grades and attendance ready to print or save as PDF: by month, by term or the whole year.', ca: 'Notes i assistència a punt per imprimir o desar en PDF: per mes, per trimestre o el curs sencer.' }) },
                { Icono: Tijeras, title: tr({ es: 'Material para recortar', en: 'Material to cut out', ca: 'Material per retallar' }),
                  desc: tr({ es: 'Tarjetas ya escritas de historia, geografía, ciencias e inglés, y las preguntas de cada tema en fichas de repaso.', en: 'Ready-made cards for history, geography, science and English, plus each topic\'s questions as revision cards.', ca: 'Targetes ja escrites d\'història, geografia, ciències i anglès, i les preguntes de cada tema en fitxes de repàs.' }) },
                { Icono: Dado, title: tr({ es: 'Modo puntos y pizarra', en: 'Points mode & the board', ca: 'Mode punts i pissarra' }),
                  desc: tr({ es: 'Suma puntos por mesa desde el plano y sortea quién sale a la pizarra.', en: 'Award points per desk from the seating plan and pick who goes to the board.', ca: 'Suma punts per taula des del plànol i sorteja qui surt a la pissarra.' }) },
              ].map(m => (
                <div key={m.title} className="rounded-2xl border border-white/[0.08] bg-[#141b2e] px-5 py-5">
                  <span className="w-11 h-11 rounded-xl bg-white/[0.05] grid place-items-center mb-3 text-teal-300"><m.Icono className="w-6 h-6" /></span>
                  <p className="text-white font-bold text-[14px] mb-1">{m.title}</p>
                  <p className="text-white/45 text-[12.5px] leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── HERRAMIENTA A HERRAMIENTA ── */}
        {/* Enlaza las páginas /profesores/<slug> (data/landingsProfe.js): sin
            esto quedarían huérfanas. En inglés no existen. */}
        {lang !== 'en' && (
          <section className="pb-4">
            <h2 className="text-2xl sm:text-3xl font-black text-white text-center mb-2">
              {tr({ es: 'Cada herramienta, explicada', ca: 'Cada eina, explicada' })}
            </h2>
            <p className="text-white/45 text-sm text-center mb-8">
              {tr({ es: 'Qué hace, cómo se usa y preguntas frecuentes.', ca: 'Què fa, com es fa servir i preguntes freqüents.' })}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {LANDINGS_PROFE.map(l => (
                <Link key={l.slug} to={localPath(`/profesores/${l.slug}`)}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] hover:border-teal-400/40 hover:bg-white/[0.05] p-4 transition-colors">
                  <span className="text-2xl">{l.emoji}</span>
                  <p className="text-white font-bold text-sm mt-1">{tr(l.kicker)}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ── COMPARATIVA ── */}
        <section className="py-16 sm:py-20">
          <h2 className="text-2xl sm:text-3xl font-black text-white text-center mb-2">
            {tr({ es: 'Qué cambia respecto a una cuenta normal', en: 'What changes vs. a regular account', ca: 'Què canvia respecte a un compte normal' })}
          </h2>
          <p className="text-white/45 text-sm text-center mb-10">
            {tr({ es: 'Tus alumnos siguen jugando gratis, siempre.', en: 'Your students always keep playing for free.', ca: 'Els teus alumnes segueixen jugant gratis, sempre.' })}
          </p>
          <div className="max-w-2xl mx-auto rounded-2xl border border-white/10 overflow-hidden bg-white/[0.03]">
            <div className="grid grid-cols-[1fr_auto_auto] gap-3 px-5 py-3 bg-white/5 text-[11px] uppercase tracking-wider font-bold text-white/40">
              <span />
              <span className="w-16 text-center">{tr({ es: 'Gratis', en: 'Free', ca: 'Gratis' })}</span>
              <span className="w-20 text-center text-teal-300">{tr({ es: 'Profesor', en: 'Teacher', ca: 'Professor' })}</span>
            </div>
            {comparisonRows.map((row, i) => (
              <div key={row.label} className={`grid grid-cols-[1fr_auto_auto] gap-3 px-5 py-3.5 items-center ${i > 0 ? 'border-t border-white/5' : ''}`}>
                <span className="text-white/70 text-[13.5px]">{row.label}</span>
                <span className="w-16 text-center">{row.free ? <Acierto className="w-5 h-5 mx-auto" /> : <span className="text-white/20">—</span>}</span>
                <span className="w-20 text-center">{row.teacher ? <Acierto className="w-5 h-5 mx-auto" /> : <span className="text-white/20">—</span>}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── RECURSOS GRATIS, SIN CUENTA ── */}
        {/* Antes del formulario a propósito: dar algo utilizable sin
            registrarse convence más que pedir el alta primero, y el que
            imprime unas tarjetas y le funcionan en clase es el que luego
            vuelve a mirar el resto. */}
        <section className="pb-16 sm:pb-20">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-8 sm:px-10 sm:py-10 text-center">
            <span className="mx-auto w-14 h-14 rounded-2xl bg-teal-500/12 grid place-items-center mb-3 text-teal-300"><Impresora className="w-7 h-7" /></span>
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">
              {tr({
                es: 'Pruébalo sin registrarte: material para imprimir',
                en: 'Try it without signing up: printable material',
                ca: 'Prova-ho sense registrar-te: material per imprimir',
              })}
            </h2>
            <p className="text-white/55 text-[15px] leading-relaxed max-w-xl mx-auto mb-6">
              {tr({
                es: 'Tarjetas ya escritas y listas para recortar: eventos históricos, países y capitales, elementos químicos, orgánulos, órganos del cuerpo, planetas, cadena alimentaria y titulares verdaderos y falsos. Y en cada tema de ciencias, sus preguntas convertidas en fichas de repaso. No hace falta cuenta.',
                en: 'Cards already written and ready to cut out: historical events, countries and capitals, chemical elements, organelles, body organs, planets, the food chain, and real and fake headlines. Plus every science topic\'s questions turned into revision cards. No account needed.',
                ca: 'Targetes ja escrites i a punt per retallar: esdeveniments històrics, països i capitals, elements químics, orgànuls, òrgans del cos, planetes, cadena alimentària i titulars verdaders i falsos. I a cada tema de ciències, les seves preguntes convertides en fitxes de repàs. No cal compte.',
              })}
            </p>
            <Link to={localPath('/recursos')}
              className="inline-block px-6 py-3.5 rounded-xl border border-white/15 hover:border-white/35 text-white font-bold text-sm transition-colors">
              {tr({ es: 'Ver los recursos gratis →', en: 'See the free resources →', ca: 'Veure els recursos gratis →' })}
            </Link>
          </div>
        </section>

        {/* ── PRICING / FORMULARIO ── */}
        <section id="empezar" className="py-16 sm:py-20 scroll-mt-8">
          <div className="max-w-md mx-auto">
            <div className="flex items-start gap-3 mb-6 border border-amber-500/25 rounded-2xl px-5 py-4 bg-amber-500/[0.06]">
              <Matraz className="w-7 h-7 shrink-0" />
              <div>
                <p className="text-white font-black text-base leading-tight">
                  {tr({ es: 'Gratis y abierto a todos los profesores', en: 'Free and open to all teachers', ca: 'Gratis i obert a tots els professors' })}
                </p>
                <p className="text-white/45 text-xs mt-1">
                  {tr({
                    es: 'Sin tarjeta ni compromiso. Creas tu cuenta y la usas ya, entera. Nuestro equipo revisa cada alta: si todo está bien te lo confirmamos, y si falta algo te pediremos que lo corrijas.',
                    en: 'No card, no commitment. Create your account and use all of it straight away. Our team reviews every sign-up: if everything is fine we’ll confirm it, and if something is missing we’ll ask you to correct it.',
                    ca: 'Sense targeta ni compromís. Crees el teu compte i el fas servir ja, sencer. El nostre equip revisa cada alta: si tot està bé t’ho confirmem, i si falta alguna cosa et demanarem que la corregeixis.',
                  })}
                </p>
              </div>
            </div>

            {pideReto && (
              <div className="mb-4 rounded-2xl border border-amber-400/30 bg-amber-400/[0.07] px-4 py-3">
                <p className="text-white font-black text-sm">🏆 {tr({ es: 'Para crear retos, activa tu cuenta de profe', en: 'To create challenges, activate your teacher account', ca: 'Per crear reptes, activa el teu compte de profe' })}</p>
                <p className="text-white/60 text-xs mt-1">{user
                  ? tr({ es: 'Es tu misma cuenta: solo se le suma el panel de profe (clases, retos, notas). Puedes seguir usándola para jugar como siempre.', en: 'It’s the same account: it just gets the teacher dashboard (classes, challenges, grades). You can keep using it to play as usual.', ca: 'És el mateix compte: només s’hi suma el tauler de profe (classes, reptes, notes). El pots continuar fent servir per jugar com sempre.' })
                  : tr({ es: 'Necesitas una cuenta (gratis). Tus alumnos no: entran con el código.', en: 'You need a (free) account. Your students don’t: they join with the code.', ca: 'Necessites un compte (gratis). Els teus alumnes no: entren amb el codi.' })}</p>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Los datos con los que se valida la cuenta (ver solicitudesProfe.js) */}
              {user && (
                <input type="text" required minLength={2} maxLength={80} value={nombre || user.displayName || ''} onChange={e => setNombre(e.target.value)}
                  placeholder={tr({ es: 'Tu nombre', en: 'Your name', ca: 'El teu nom' })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-teal-500 transition-colors" />
              )}
              <input type="text" required minLength={2} maxLength={120} value={schoolName} onChange={e => setSchoolName(e.target.value)}
                placeholder={tr({ es: 'Centro y localidad', en: 'School and town', ca: 'Centre i localitat' })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-teal-500 transition-colors" />
              <select value={stage} onChange={e => setStage(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-teal-500 transition-colors">
                {STAGES.map(s => (
                  <option key={s.id} value={s.id} className="bg-[#0d0d1a]">{tr(s.label)}</option>
                ))}
              </select>
              {user && (
                <input type="text" maxLength={120} value={materias} onChange={e => setMaterias(e.target.value)}
                  placeholder={tr({ es: 'Qué das (ej. Física y Química, 3.º y 4.º ESO)', en: 'What you teach (e.g. Chemistry, Year 10)', ca: 'Què fas (ex. Física i Química, 3r i 4t ESO)' })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-teal-500 transition-colors" />
              )}

              {status === 'error' && (
                <p className="text-red-400 text-sm">
                  {tr({ es: 'Error al crear tu cuenta de profesor. Inténtalo de nuevo.', en: 'Error creating your teacher account. Please try again.', ca: 'Error en crear el teu compte de professor. Torna-ho a intentar.' })}
                </p>
              )}

              <button type="submit" disabled={status === 'sending'}
                className="w-full px-6 py-3.5 bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white font-bold text-sm rounded-xl transition-all hover:scale-[1.01] active:scale-[0.99]">
                {status === 'sending'
                  ? tr({ es: 'Un momento…', en: 'One moment…', ca: 'Un moment…' })
                  : !user
                  ? tr({ es: 'Iniciar sesión y empezar gratis', en: 'Sign in and start for free', ca: 'Iniciar sessió i començar gratis' })
                  : tr({ es: "Crear mi cuenta de profe →", en: "Create my teacher account →", ca: "Crear el meu compte de profe →" })}
              </button>
            </form>
          </div>
        </section>
      </div>

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </div>
  )
}
