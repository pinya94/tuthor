import { useState, useEffect, useRef } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import GameEndScreen from '../components/GameEndScreen'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { EVENTOS_ROGUELIKE } from '../data/tuthorTimeEventos'
import SEOHead from '../components/SEOHead'
import { IconoIntro, NivelBarras, ComoSeJuega } from '../components/IntroJuego'
import { ArteJuego } from '../components/arte'
import { SelectorAnio, LineaEras, Agente } from '../components/tuthorTime/TuthorTimeUI'
import SelectorNivel from '../components/SelectorNivel'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import { NIVELES_HUD } from '../lib/nivelPartida'

const VIDA_BIXO = 120

const DIFS = {
  facil:   { label: 'Fácil', labelEn: 'Easy', labelCa: 'Fàcil',   emoji: '💚', agentes: 3, tiempoBase: 30, puedeRecuperar: true  },
  medio:   { label: 'Medio', labelEn: 'Medium', labelCa: 'Mitjà', emoji: '💛', agentes: 2, tiempoBase: 25, puedeRecuperar: true  },
  dificil: { label: 'Difícil', labelEn: 'Hard', labelCa: 'Difícil', emoji: '🔴', agentes: 1, tiempoBase: 20, puedeRecuperar: false },
}

const UPGRADE_INFO = {
  es: {
    recuperar_agente: { label: 'Recuperar agente',  emoji: '💉', desc: 'Un agente caído vuelve con el 60% de vida' },
    pista:            { label: 'Pistas temporales', emoji: '🗓️', desc: 'Los próximos 3 eventos muestran un rango aproximado del año' },
    mas_tiempo:       { label: '+8 segundos',        emoji: '⏱️', desc: 'Todos los niveles ganan 8 segundos adicionales de tiempo' },
    mas_vida:         { label: 'Salud completa',     emoji: '💊', desc: 'Todos los agentes recuperan toda su vida' },
    multiplicador:    { label: '×1.5 puntos',        emoji: '⭐', desc: 'Multiplica ×1.5 tu puntuación los próximos 3 niveles' },
  },
  en: {
    recuperar_agente: { label: 'Recover agent',     emoji: '💉', desc: 'A fallen agent returns with 60% health' },
    pista:            { label: 'Time hints',         emoji: '🗓️', desc: 'The next 3 events show an approximate year range' },
    mas_tiempo:       { label: '+8 seconds',          emoji: '⏱️', desc: 'All levels get 8 extra seconds of time' },
    mas_vida:         { label: 'Full health',         emoji: '💊', desc: 'All agents recover full health' },
    multiplicador:    { label: '×1.5 points',         emoji: '⭐', desc: 'Multiplies your score ×1.5 for the next 3 levels' },
  },
  ca: {
    recuperar_agente: { label: 'Recuperar agent',   emoji: '💉', desc: 'Un agent caigut torna amb el 60% de vida' },
    pista:            { label: 'Pistes temporals',   emoji: '🗓️', desc: 'Els pròxims 3 esdeveniments mostren un rang aproximat de l\'any' },
    mas_tiempo:       { label: '+8 segons',           emoji: '⏱️', desc: 'Tots els nivells guanyen 8 segons addicionals de temps' },
    mas_vida:         { label: 'Salut completa',      emoji: '💊', desc: 'Tots els agents recuperen tota la vida' },
    multiplicador:    { label: '×1.5 punts',          emoji: '⭐', desc: 'Multiplica ×1.5 la puntuació els pròxims 3 nivells' },
  },
}

const TUI = {
  es: {
    titulo: 'Tuthor Time', desc: 'Viaja en el tiempo enviando agentes al año correcto',
    volver: '← Volver', empezar: '¡Empezar run!', clasico: '¿Prefieres el modo clásico? →',
    agentes: 'Agentes', tiempoPorEvento: 'Tiempo por evento', recuperacion: 'Recuperación',
    si: 'Sí', no: 'No', puntuacion: 'Puntuación',
    puntosDesc: 'Precisión × tiempo restante', mejoras: 'Mejoras', mejorasDesc: 'Cada 3 niveles elige una mejora',
    comoFunciona: 'Cómo funciona',
    paso1: 'Envía tu agente al año del evento histórico',
    paso2: 'Cuanto más cerca estés, menos vida pierde el agente',
    paso3: 'Si un agente pierde toda su vida, muere',
    paso4: 'Cada 3 niveles elige una mejora permanente',
    nivel: 'Nivel', tiempo: 'Tiempo', agente: 'Agente',
    evento: 'Evento', enviarAgente: 'Enviar agente',
    perfecto: '¡PERFECTO!', tarde: 'Demasiado tarde', temprano: 'Demasiado pronto', tiempoAgotado: '¡Tiempo agotado!',
    gameOver: '💀 Game over →', siguienteMision: 'Siguiente misión →',
    eligeMejora: 'Elige una mejora', nivelSuperado: 'superado',
    fin: 'Fin de la run', mejorRacha: 'Mejor racha', eventosCompletados: 'Eventos',
    compartir: '📤 Compartir', nuevaRun: 'Nueva run', menu: 'Menú',
  },
  en: {
    titulo: 'Tuthor Time', desc: 'Travel through time by sending agents to the correct year',
    volver: '← Back', empezar: 'Start run!', clasico: 'Prefer classic mode? →',
    agentes: 'Agents', tiempoPorEvento: 'Time per event', recuperacion: 'Recovery',
    si: 'Yes', no: 'No', puntuacion: 'Score',
    puntosDesc: 'Accuracy × remaining time', mejoras: 'Upgrades', mejorasDesc: 'Every 3 levels pick an upgrade',
    comoFunciona: 'How it works',
    paso1: 'Send your agent to the year of the historical event',
    paso2: 'The closer you get, the less health the agent loses',
    paso3: 'If an agent loses all health, they die',
    paso4: 'Every 3 levels pick a permanent upgrade',
    nivel: 'Level', tiempo: 'Time', agente: 'Agent',
    evento: 'Event', enviarAgente: 'Send agent',
    perfecto: 'PERFECT!', tarde: 'Too late', temprano: 'Too early', tiempoAgotado: 'Time is up!',
    gameOver: '💀 Game over →', siguienteMision: 'Next mission →',
    eligeMejora: 'Pick an upgrade', nivelSuperado: 'cleared',
    fin: 'Run over', mejorRacha: 'Best streak', eventosCompletados: 'Events',
    compartir: '📤 Share', nuevaRun: 'New run', menu: 'Menu',
  },
  ca: {
    titulo: 'Tuthor Time', desc: 'Viatja en el temps enviant agents a l\'any correcte',
    volver: '← Tornar', empezar: 'Començar run!', clasico: 'Prefereixes el mode clàssic? →',
    agentes: 'Agents', tiempoPorEvento: 'Temps per esdeveniment', recuperacion: 'Recuperació',
    si: 'Sí', no: 'No', puntuacion: 'Puntuació',
    puntosDesc: 'Precisió × temps restant', mejoras: 'Millores', mejorasDesc: 'Cada 3 nivells tria una millora',
    comoFunciona: 'Com funciona',
    paso1: 'Envia el teu agent a l\'any de l\'esdeveniment històric',
    paso2: 'Com més a prop, menys vida perd l\'agent',
    paso3: 'Si un agent perd tota la vida, mor',
    paso4: 'Cada 3 nivells tria una millora permanent',
    nivel: 'Nivell', tiempo: 'Temps', agente: 'Agent',
    evento: 'Esdeveniment', enviarAgente: 'Enviar agent',
    perfecto: 'PERFECTE!', tarde: 'Massa tard', temprano: 'Massa aviat', tiempoAgotado: 'S\'ha acabat el temps!',
    gameOver: '💀 Game over →', siguienteMision: 'Següent missió →',
    eligeMejora: 'Tria una millora', nivelSuperado: 'superat',
    fin: 'Fi de la run', mejorRacha: 'Millor ratxa', eventosCompletados: 'Esdeveniments',
    compartir: '📤 Compartir', nuevaRun: 'Nova run', menu: 'Menú',
  },
}

// Mecánica fiel al BIXO original:
// El agente viaja al año enviado y ESPERA hasta que ocurra el evento.
// Vida gastada = evento.año - añoEnviado
// Si añoEnviado > evento.año → llegó tarde, falla
// Si espera > vida restante del agente → muere
function calcularViaje(añoEnviado, añoEvento, vidaAgente) {
  if (añoEnviado > añoEvento) {
    return { resultado: 'TARDE', vidaGastada: 0, espera: 0 }
  }
  const espera = añoEvento - añoEnviado
  if (espera > vidaAgente) {
    return { resultado: 'MUERTO', vidaGastada: vidaAgente, espera }
  }
  return {
    resultado: espera === 0 ? 'PERFECTO' : 'ÉXITO',
    vidaGastada: espera,
    espera,
  }
}

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Ordenar eventos: primero fáciles, luego medios, luego difíciles — con algo de mezcla
function ordenarEventos(eventos) {
  const faciles  = shuffle(eventos.filter(e => e.dificultad === 'fácil'))
  const medios   = shuffle(eventos.filter(e => e.dificultad === 'medio'))
  const dificiles = shuffle(eventos.filter(e => e.dificultad === 'difícil'))
  // Intercalar: los 4 primeros son fáciles, luego alternamos
  return [...faciles.slice(0, 4), ...shuffle([...faciles.slice(4), ...medios, ...dificiles])]
}

function getUpgradeOpts(difId, agentes) {
  const hasMuertos = agentes.some(a => a.muerto)
  const pool = Object.keys(UPGRADE_INFO.es).filter(u => {
    if (u === 'recuperar_agente' && (!DIFS[difId].puedeRecuperar || !hasMuertos)) return false
    return true
  })
  return shuffle(pool).slice(0, 3)
}

function pista(año) {
  let margen
  if (año < 0)         margen = 100
  else if (año < 1500) margen = 50
  else if (año < 1900) margen = 30
  else if (año < 1970) margen = 15
  else                 margen = 8
  return { desde: año - margen, hasta: año + margen }
}

function formatAño(a) {
  return a < 0 ? `${Math.abs(a)} a.C.` : String(a)
}

// ── Contador animado de años ───────────────────────────────────────────────
function YearCounter({ añoEnviado, añoEvento, vidaAntesViaje, resultado, esTiempo, lang }) {
  const en = lang === 'en'
  const [current, setCurrent] = useState(esTiempo ? añoEvento : añoEnviado)
  const [done, setDone]       = useState(esTiempo || resultado === 'PERFECTO')

  useEffect(() => {
    if (esTiempo || resultado === 'PERFECTO' || añoEnviado === añoEvento) {
      setDone(true)
      return
    }
    const distance  = Math.abs(añoEvento - añoEnviado)
    const direction = añoEvento > añoEnviado ? 1 : -1
    const ANIM_MS   = 1500
    const step      = Math.max(1, Math.ceil(distance / 80))
    const totalSteps = Math.ceil(distance / step)
    const ms        = Math.max(18, Math.round(ANIM_MS / totalSteps))

    const id = setInterval(() => {
      setCurrent(prev => {
        const next = prev + direction * step
        const reached = direction > 0 ? next >= añoEvento : next <= añoEvento
        if (reached) { clearInterval(id); setDone(true); return añoEvento }
        return next
      })
    }, ms)
    return () => clearInterval(id)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const yearsElapsed = Math.abs(current - añoEnviado)
  const agenteDead   = yearsElapsed >= vidaAntesViaje

  let color
  if (resultado === 'TARDE')                         color = 'text-red-400'
  else if (agenteDead)                               color = 'text-red-400'
  else if (done && resultado === 'PERFECTO')         color = 'text-green-400'
  else if (done)                                     color = 'text-amber-300'
  else                                               color = 'text-white'

  const t3 = (ca, en_, es) => lang === 'ca' ? ca : lang === 'en' ? en_ : es
  const label = esTiempo
    ? t3('Any de l\'esdeveniment', 'Year of the event', 'Año del evento')
    : done ? t3('Any de l\'esdeveniment', 'Year of the event', 'Año del evento') : resultado === 'TARDE' ? t3('L\'agent arriba…', 'The agent arrives…', 'El agente llega…') : t3('L\'agent espera…', 'The agent waits…', 'El agente espera…')

  return (
    <div className="text-center py-4">
      <p className="text-white/30 text-[10px] uppercase tracking-widest mb-2">{label}</p>
      <div className={`text-7xl font-black tabular-nums leading-none transition-colors duration-150 ${color}`}>
        {formatAño(current)}
      </div>
      {done && (
        <p className={`text-xs mt-2 font-semibold ${color}`}>
          {resultado === 'PERFECTO' && t3('✓ Arribada exacta — 0 anys d\'espera', '✓ Exact arrival — 0 years of waiting', '✓ Llegada exacta — 0 años de espera')}
          {resultado === 'TARDE'    && t3('✗ Has arribat després de l\'esdeveniment', '✗ You arrived after the event', '✗ Llegaste después del evento')}
          {resultado === 'MUERTO'   && t3(`💀 Vida esgotada després de ${vidaAntesViaje} anys`, `💀 Health exhausted after ${vidaAntesViaje} years`, `💀 Vida agotada tras ${vidaAntesViaje} años`)}
          {resultado === 'ÉXITO'    && t3(`${Math.abs(añoEvento - añoEnviado)} anys d'espera`, `${Math.abs(añoEvento - añoEnviado)} years of waiting`, `${Math.abs(añoEvento - añoEnviado)} años de espera`)}
          {resultado === 'TIEMPO'   && t3('Temps esgotat', 'Time is up', 'Tiempo agotado')}
        </p>
      )}
    </div>
  )
}

function AgentBar({ agente, activo, lang }) {
  const pct = agente.muerto ? 0 : Math.max(0, (agente.vida / VIDA_BIXO) * 100)
  const barColor = pct > 60 ? 'bg-green-400' : pct > 30 ? 'bg-yellow-400' : 'bg-red-400'
  return (
    <div className={`flex items-center gap-2 transition-opacity ${activo ? 'opacity-100' : 'opacity-40'}`}>
      <Agente muerto={agente.muerto} className="w-6 h-6 shrink-0" />
      <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${barColor}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-xs text-white/50 w-14 text-right tabular-nums">
        {agente.muerto ? (lang === 'ca' ? 'Caigut' : lang === 'en' ? 'Dead' : 'Caído') : `${agente.vida}/${VIDA_BIXO}`}
      </span>
    </div>
  )
}

export default function TuthorTimeRoguelike() {
  const navigate = useNavigate()
  const { lang, localPath, tr, lt } = useLang()
  const { user } = useAuth()
  const tu = TUI[lang] || TUI.es
  const dl = d => lang === 'en' ? (d.labelEn || d.label) : lang === 'ca' ? (d.labelCa || d.label) : d.label
  const upgrades = UPGRADE_INFO[lang] || UPGRADE_INFO.es
  const [fase, setFase] = useState('intro')
  const [difId, setDifId] = useState('medio')
  const [nivel, setNivel] = useState(1)
  const [saved, setSaved] = useState(false)
  const startRef = useRef(null)
  const [agentes, setAgentes] = useState([])
  const agenteActivo = agentes.findIndex(a => !a.muerto)
  const [eventos, setEventos] = useState([])
  const [eventoIdx, setEventoIdx] = useState(0)
  // El año se escribe con el teclado propio: cifras + si es antes de Cristo.
  const [digitos, setDigitos] = useState('')
  const [ac, setAc] = useState(false)
  const [timeLeft, setTimeLeft] = useState(30)
  const [feedback, setFeedback] = useState(null)
  const [scoreTotal, setScoreTotal] = useState(0)
  const [bonusTiempo, setBonusTiempo] = useState(0)
  const [pistasRestantes, setPistasRestantes] = useState(0)
  const [scoreMult, setScoreMult] = useState(1)
  const [multRestantes, setMultRestantes] = useState(0)
  const [upgradeOpts, setUpgradeOpts] = useState([])
  const [levelKey, setLevelKey] = useState(0)

  const timerRef = useRef(null)
  const tiempoRef = useRef(null)

  const dif = DIFS[difId]
  const evento = eventos[eventoIdx]
  const tiempoNivel = Math.max(5, dif.tiempoBase - (nivel - 1) + bonusTiempo)

  function iniciarPartida(selectedDif) {
    const d = DIFS[selectedDif]
    const initAgentes = Array.from({ length: d.agentes }, () => ({
      vida: VIDA_BIXO, muerto: false,
    }))
    setDifId(selectedDif)
    setEventos(ordenarEventos(EVENTOS_ROGUELIKE))
    setEventoIdx(0)
    setNivel(1)
    setAgentes(initAgentes)
    setScoreTotal(0)
    setBonusTiempo(0)
    setPistasRestantes(0)
    setScoreMult(1)
    setMultRestantes(0)
    setFeedback(null)
    setDigitos(''); setAc(false)
    setSaved(false)
    startRef.current = Date.now()
    setFase('jugando')
    setLevelKey(k => k + 1)
  }

  // Timer
  useEffect(() => {
    if (fase !== 'jugando') return
    setTimeLeft(tiempoNivel)
    tiempoRef.current = tiempoNivel

    timerRef.current = setInterval(() => {
      tiempoRef.current -= 1
      setTimeLeft(tiempoRef.current)
      if (tiempoRef.current <= 0) {
        clearInterval(timerRef.current)
        registrarRespuesta(null) // timeout
      }
    }, 1000)

    return () => clearInterval(timerRef.current)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [levelKey])

  useEffect(() => {
    if (fase !== 'resultado' || scoreTotal <= 0 || saved || !user) return
    setSaved(true)
    const timeSpent = startRef.current ? Math.round((Date.now() - startRef.current) / 1000) : 0
    saveActivity(user.uid, {
      type: 'juego', game: 'tuthor-time-roguelike', category: difId,
      score: scoreTotal, passed: nivel >= 5, timeSpent,
      coinsEarned: computeCoins('tuthor-time-roguelike', { score: scoreTotal }),
      userName: user.displayName, userPhoto: user.photoURL,
    }).catch(() => {})
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fase])

  function registrarRespuesta(añoEnviado) {
    clearInterval(timerRef.current)
    const esTiempo = añoEnviado === null
    const t = tiempoRef.current

    const next = agentes.map(a => ({ ...a }))
    const idx = next.findIndex(a => !a.muerto)

    let vidaGastada = 0
    let resultado = 'ÉXITO'
    let espera = 0
    let pts = 0
    let vidaAntesViaje = 0

    if (idx >= 0 && !next[idx].muerto) {
      vidaAntesViaje = next[idx].vida
      if (esTiempo) {
        vidaGastada = next[idx].vida
        resultado = 'TIEMPO'
      } else {
        const viaje = calcularViaje(añoEnviado, evento.año, next[idx].vida)
        resultado = viaje.resultado
        vidaGastada = resultado === 'TARDE' ? next[idx].vida : viaje.vidaGastada
        espera = viaje.espera

        if (resultado !== 'TARDE') {
          const base = Math.max(0, 1000 - espera * 7)
          const timeBonus = resultado === 'PERFECTO' ? 2 : 1 + (t / tiempoNivel)
          pts = Math.round(base * timeBonus * scoreMult)
        }
      }

      next[idx].vida -= vidaGastada
      if (next[idx].vida <= 0) {
        next[idx].vida = 0
        next[idx].muerto = true
      }
    }

    const allDead = next.every(a => a.muerto)
    setAgentes(next)
    setScoreTotal(s => s + pts)
    setFeedback({
      resultado, vidaGastada, espera, pts,
      añoEnviado, esTiempo,
      evento: { ...evento },
      allDead, vidaAntesViaje,
    })
    setFase('feedback')
  }

  function handleGuess() {
    const year = digitos ? (ac ? -1 : 1) * parseInt(digitos, 10) : NaN
    if (isNaN(year)) return
    registrarRespuesta(year)
  }

  function siguienteNivel() {
    const newNivel = nivel + 1
    setNivel(newNivel)
    setEventoIdx(i => i + 1)
    setFeedback(null)
    setDigitos(''); setAc(false)

    if (multRestantes > 0) {
      const nm = multRestantes - 1
      setMultRestantes(nm)
      if (nm === 0) setScoreMult(1)
    }
    if (pistasRestantes > 0) setPistasRestantes(p => p - 1)

    if (newNivel % 3 === 1 && newNivel > 1) {
      setUpgradeOpts(getUpgradeOpts(difId, agentes))
      setFase('mejora')
    } else {
      setFase('jugando')
      setLevelKey(k => k + 1)
    }
  }

  function aplicarUpgrade(upgrade) {
    switch (upgrade) {
      case 'recuperar_agente':
        setAgentes(prev => {
          const next = [...prev]
          const idx = next.findIndex(a => a.muerto)
          if (idx >= 0) next[idx] = { vida: Math.floor(VIDA_BIXO * 0.6), muerto: false }
          return next
        })
        break
      case 'pista':
        setPistasRestantes(3)
        break
      case 'mas_tiempo':
        setBonusTiempo(b => b + 8)
        break
      case 'mas_vida':
        setAgentes(prev => prev.map(() => ({ vida: VIDA_BIXO, muerto: false })))
        break
      case 'multiplicador':
        setScoreMult(1.5)
        setMultRestantes(3)
        break
    }
    setFase('jugando')
    setLevelKey(k => k + 1)
  }

  useArranqueDirecto(() => iniciarPartida(difId))

  // ── INTRO ──────────────────────────────────────────────────────────────────
  if (fase === 'intro') {
    const d = DIFS[difId]
    return (
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-8">
        <SEOHead
          title={tr({
            es: "Tuthor Time — juego de fechas y cronología",
            en: "Tuthor Time — dates and chronology game",
            ca: "Tuthor Time — joc de dates i cronologia",
          })}
          description={tr({
            es: "Sitúa cada evento histórico en su año enviando allí a tus agentes temporales. Cuanto más cerca caes del año real, menos vida gastas: acercarse también puntúa.",
            en: "Place each historical event in its year by sending your time agents there. The closer you land to the real year, the less health you lose: getting close counts too.",
            ca: "Situa cada esdeveniment històric al seu any enviant-hi els teus agents temporals. Com més a prop caus de l'any real, menys vida gastes: acostar-s'hi també puntua.",
          })}
          path="/juegos/tuthor-time"
        />
        <div className="max-w-md w-full">
          <Link to={localPath('/juegos')}
            className="text-center text-white/30 hover:text-white/60 text-sm mb-6 flex items-center gap-1 transition-colors">
            {tu.volver}
          </Link>
          <div className="text-center mb-6">
            <ArteJuego slug="tuthor-time" className="w-full max-w-[240px] mx-auto aspect-video block mb-3" />
            <h1 className="text-3xl font-black text-white mb-1">{tu.titulo}</h1>
            <p className="text-white/40 text-sm">{tu.desc}</p>
          </div>

          {/* Selector de dificultad */}
          <div className="flex gap-2 p-1 bg-white/5 border border-white/10 rounded-xl mb-5 w-fit mx-auto">
            {Object.entries(DIFS).map(([id, d], i) => (
              <button key={id} onClick={() => setDifId(id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  difId === id ? 'bg-white/15 text-white shadow-sm' : 'text-white/40 hover:text-white/70'
                }`}>
                <NivelBarras clave={id} i={i} />{dl(d)}
              </button>
            ))}
          </div>

          {/* Stats de la dificultad */}

          {/* Cómo funciona */}

          <button onClick={() => iniciarPartida(difId)}
            className="w-full py-4 bg-[#EDAE49] hover:bg-amber-400 text-black font-black text-lg rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-amber-500/30">
            {tu.empezar}
          </button>
          <ComoSeJuega>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-5 space-y-2.5 text-sm">
            {(lang === 'ca' ? [
              ['🕵️', 'Agents',   `${d.agentes} agent${d.agentes > 1 ? 's' : ''} · ${d.puedeRecuperar ? `recuperable${d.agentes > 1 ? 's' : ''} amb millora` : `no recuperable${d.agentes > 1 ? 's' : ''}`}`],
              ['⏱️', 'Temps',    `${d.tiempoBase}s per missió (−1s per nivell, mín. 5s)`],
              ['💀', 'Vida',     `${VIDA_BIXO} anys per agent`],
              ['📅', 'Mecànica', 'Arribes tard o temps esgotat → l\'agent mor'],
              ['🎁', 'Millores', 'Cada 3 missions tria una millora permanent'],
            ] : lang === 'en' ? [
              ['🕵️', 'Agents',    `${d.agentes} agent${d.agentes > 1 ? 's' : ''} · ${d.puedeRecuperar ? 'recoverable with upgrade' : 'not recoverable'}`],
              ['⏱️', 'Time',      `${d.tiempoBase}s per mission (−1s per level, min. 5s)`],
              ['💀', 'Health',    `${VIDA_BIXO} years per agent`],
              ['📅', 'Mechanic',  'Arrive late or time runs out → agent dies'],
              ['🎁', 'Upgrades',  'Every 3 missions pick a permanent upgrade'],
            ] : [
              ['🕵️', 'Agentes',  `${d.agentes} agente${d.agentes > 1 ? 's' : ''} · ${d.puedeRecuperar ? `recuperable${d.agentes > 1 ? 's' : ''} con mejora` : `no recuperable${d.agentes > 1 ? 's' : ''}`}`],
              ['⏱️', 'Tiempo',   `${d.tiempoBase}s por misión (−1s por nivel, mín. 5s)`],
              ['💀', 'Vida',     `${VIDA_BIXO} años por agente`],
              ['📅', 'Mecánica', 'Llegas tarde o tiempo agotado → agente muere'],
              ['🎁', 'Mejoras',  'Cada 3 misiones elige una mejora permanente'],
            ]).map(([e, k, v]) => (
              <div key={k} className="flex items-start justify-between gap-4">
                <span className="text-white/40 shrink-0 inline-flex items-center gap-1.5"><IconoIntro emoji={e} />{k}</span>
                <span className="text-white font-semibold text-right">{v}</span>
              </div>
            ))}
          </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-6">
            <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-3">{tu.comoFunciona}</p>
            <div className="space-y-2">
              {(lang === 'ca' ? [
                ['📅', 'Envies l\'agent a l\'any en què creus que va passar l\'esdeveniment'],
                ['⏳', 'Arriba abans i espera — cada any d\'espera consumeix vida'],
                ['💀', 'Arribar tard o esgotar el temps mata l\'agent'],
                ['🎯', 'Any exacte = 0 vida gastada = puntuació màxima'],
              ] : lang === 'en' ? [
                ['📅', 'Send the agent to the year you think the event happened'],
                ['⏳', 'Arrives early and waits — each year of waiting costs health'],
                ['💀', 'Arriving late or running out of time kills the agent'],
                ['🎯', 'Exact year = 0 health lost = maximum score'],
              ] : [
                ['📅', 'Envías al agente al año en que crees que ocurrió el evento'],
                ['⏳', 'Llega antes y espera — cada año de espera consume vida'],
                ['💀', 'Llegar tarde o agotar el tiempo mata al agente'],
                ['🎯', 'Año exacto = 0 vida gastada = puntuación máxima'],
              ]).map(([e, t]) => (
                <div key={t} className="flex items-start gap-3 text-sm text-white/50">
                  <IconoIntro emoji={e} />
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </div>
          </ComoSeJuega>
          <Link to={localPath('/juegos/tuthor-time/clasico')}
            className="block text-center w-full py-3 mt-3 text-white/30 hover:text-white/60 text-sm transition-colors">
            {tu.clasico}
          </Link>
        </div>
      </div>
    )
  }

  // ── JUGANDO ────────────────────────────────────────────────────────────────
  // Pensado para el móvil: arriba lo justo (agentes, tiempo), la misión en una
  // tarjeta y debajo el selector de año con su teclado, que no tapa nada.
  if (fase === 'jugando' && evento) {
    const timerPct = (timeLeft / tiempoNivel) * 100
    const timerColor = timerPct > 50 ? 'bg-green-400' : timerPct > 25 ? 'bg-yellow-400' : 'bg-red-500'
    const pistaInfo = pistasRestantes > 0 ? pista(evento.año) : null
    const añoEscrito = digitos ? (ac ? -1 : 1) * parseInt(digitos, 10) : null

    return (
      <div className="relative z-10 flex flex-col items-center px-4 pt-4 pb-6">
        <div className="w-full max-w-md flex flex-col gap-3">

          {/* Cabecera: nivel, misión y puntos */}
          <div className="flex items-center justify-between gap-2">
            <SelectorNivel niveles={NIVELES_HUD} nivel={difId} onCambiar={iniciarPartida} />
            <p className="text-right leading-tight">
              <span className="block text-white font-black tabular-nums">{scoreTotal.toLocaleString()} <span className="text-white/40 text-xs font-bold">pts</span></span>
              <span className="block text-white/60 text-xs font-bold">{tr({ es: `Misión ${nivel}`, en: `Mission ${nivel}`, ca: `Missió ${nivel}` })}</span>
            </p>
          </div>

          {/* Agentes y tiempo */}
          <div className="rounded-2xl bg-[#141b2e] border border-white/[0.08] p-3 space-y-2">
            {agentes.map((ag, i) => (
              <AgentBar key={i} agente={ag} activo={i === agenteActivo && !ag.muerto} lang={lang} />
            ))}
            <div className="flex items-center gap-2 pt-1">
              <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all duration-1000 ${timerColor}`} style={{ width: `${timerPct}%` }} />
              </div>
              <span className="text-white/60 text-xs font-bold tabular-nums w-8 text-right">{timeLeft}s</span>
            </div>
          </div>

          {(multRestantes > 0 || pistasRestantes > 0) && (
            <div className="flex gap-2 flex-wrap">
              {multRestantes > 0 && <span className="text-xs font-bold bg-yellow-500/15 text-yellow-300 px-2.5 py-1 rounded-full">×1.5 pts · {multRestantes}</span>}
              {pistasRestantes > 0 && <span className="text-xs font-bold bg-sky-500/15 text-sky-300 px-2.5 py-1 rounded-full">{tr({ es: 'Pista', en: 'Hint', ca: 'Pista' })} · {pistasRestantes}</span>}
            </div>
          )}

          {/* La misión */}
          <div className="rounded-2xl bg-[#141b2e] border border-white/[0.08] p-4">
            <h2 className="text-lg sm:text-xl font-black text-white leading-snug mb-1">{lt(evento, 'nombre')}</h2>
            <p className="text-white/55 text-sm leading-relaxed">{lt(evento, 'descripcion')}</p>
            {pistaInfo && (
              <p className="mt-3 text-sky-200 text-xs bg-sky-500/10 rounded-lg px-3 py-2">
                {tr({ es: 'Entre', en: 'Between', ca: 'Entre' })} <strong>{formatAño(pistaInfo.desde)}</strong> {tr({ es: 'y', en: 'and', ca: 'i' })} <strong>{formatAño(pistaInfo.hasta)}</strong>
              </p>
            )}
            {nivel === 1 && (
              <p className="mt-2 text-amber-200/90 text-xs">
                {tr({ es: '¿En qué año pasó? Manda al agente a ese año o un poco antes: si llega tarde, lo pierdes.', en: 'What year was it? Send the agent to that year or a little earlier: arrive late and you lose them.', ca: 'En quin any va passar? Envia l’agent a aquell any o una mica abans: si arriba tard, el perds.' })}
              </p>
            )}
            {/* Dónde cae el año que estás escribiendo */}
            <LineaEras año={añoEscrito} etiquetaAño={añoEscrito != null ? formatAño(añoEscrito) : ''} tr={tr} />
          </div>

          <SelectorAnio digitos={digitos} ac={ac} onDigitos={setDigitos} onAc={setAc} onEnviar={handleGuess} tr={tr} />
          <Link to={localPath('/juegos')} className="inline-block text-center text-white/40 hover:text-white text-sm mt-1">{tr({ es: '← Salir', en: '← Exit', ca: '← Sortir' })}</Link>
        </div>
      </div>
    )
  }

  // ── FEEDBACK ───────────────────────────────────────────────────────────────
  if (fase === 'feedback' && feedback) {
    const { resultado, vidaGastada, espera, pts, añoEnviado, esTiempo, evento: ev, allDead, vidaAntesViaje } = feedback

    const t3 = (ca, en_, es) => lang === 'ca' ? ca : lang === 'en' ? en_ : es
    const badgeMap = {
      PERFECTO: { text: t3('Arribada perfecta!', 'Perfect arrival!', '¡Llegada perfecta!'), color: 'text-green-400' },
      ÉXITO:    { text: espera <= 5 ? t3('Molt a prop!', 'Very close!', '¡Muy cerca!') : espera <= 20 ? t3('Bon intent', 'Good try', 'Buen intento') : t3('Lluny…', 'Far…', 'Lejos…'), color: espera <= 5 ? 'text-green-300' : espera <= 20 ? 'text-yellow-300' : 'text-orange-400' },
      TARDE:    { text: t3('Has arribat tard!', 'You arrived late!', '¡Llegaste tarde!'), color: 'text-red-400' },
      MUERTO:   { text: t3('L\'agent ha caigut', 'The agent has fallen', 'El agente ha caído'), color: 'text-red-500' },
      TIEMPO:   { text: t3('Temps esgotat', 'Time is up', 'Tiempo agotado'), color: 'text-red-400' },
    }
    const badge = badgeMap[resultado] || badgeMap['ÉXITO']

    return (
      <div className="relative z-10 flex flex-col items-center px-4 pt-6 pb-8">
        <div className="w-full max-w-md">
          <div className="bg-[#141b2e] rounded-2xl p-5 sm:p-6 border border-white/[0.08] text-center">

            <div className={`text-2xl font-bold mb-1 ${badge.color}`}>{badge.text}</div>
            <h3 className="text-white/80 text-base font-semibold mb-2">{lt(ev, 'nombre')}</h3>

            <YearCounter
              añoEnviado={añoEnviado ?? ev.año}
              añoEvento={ev.año}
              vidaAntesViaje={vidaAntesViaje}
              resultado={resultado}
              esTiempo={esTiempo}
              lang={lang}
            />

            {/* Tu año y el real, sobre las eras: se ve de un vistazo cuánto te has ido */}
            <LineaEras año={esTiempo ? null : añoEnviado} real={ev.año}
              etiquetaAño={tr({ es: 'Tú', en: 'You', ca: 'Tu' })} etiquetaReal={formatAño(ev.año)} tr={tr} />

            <div className="grid grid-cols-3 gap-2 mb-5">
              <div className="bg-white/5 rounded-xl p-3">
                <div className="text-white/40 text-xs mb-1">{lang === 'ca' ? 'Enviat a' : lang === 'en' ? 'Sent to' : 'Enviado a'}</div>
                <div className="text-white font-bold">{esTiempo ? '—' : formatAño(añoEnviado)}</div>
              </div>
              <div className="bg-white/5 rounded-xl p-3">
                <div className="text-white/40 text-xs mb-1">{lang === 'ca' ? 'Espera' : lang === 'en' ? 'Wait' : 'Espera'}</div>
                <div className={`font-bold ${resultado === 'TARDE' ? 'text-red-400' : resultado === 'PERFECTO' ? 'text-green-400' : 'text-white'}`}>
                  {resultado === 'TARDE' ? (lang === 'ca' ? 'Tard' : lang === 'en' ? 'Late' : 'Tarde') : resultado === 'TIEMPO' ? '—' : `${espera} ${lang === 'ca' ? 'anys' : lang === 'en' ? 'yrs' : 'años'}`}
                </div>
              </div>
              <div className="bg-white/5 rounded-xl p-3">
                <div className="text-white/40 text-xs mb-1">{lang === 'ca' ? 'Vida perduda' : lang === 'en' ? 'Health lost' : 'Vida perdida'}</div>
                <div className={`font-bold ${vidaGastada === 0 ? 'text-green-400' : vidaGastada > 60 ? 'text-red-400' : 'text-yellow-400'}`}>
                  {vidaGastada === 0 ? (lang === 'ca' ? 'Cap' : lang === 'en' ? 'None' : 'Ninguna') : `−${vidaGastada}`}
                </div>
              </div>
            </div>

            {pts > 0 && (
              <div className="text-yellow-300 font-bold text-xl mb-4">+{pts.toLocaleString()} pts</div>
            )}

            <div className="space-y-2 mb-5">
              {agentes.map((ag, i) => (
                <AgentBar key={i} agente={ag} activo={i === agenteActivo && !ag.muerto} lang={lang} />
              ))}
            </div>

            {allDead ? (
              <button
                onClick={() => setFase('resultado')}
                className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 rounded-xl transition"
              >
                {tu.gameOver}
              </button>
            ) : (
              <button
                onClick={siguienteNivel}
                className="w-full bg-white text-black font-bold py-3 rounded-xl hover:bg-white/90 transition"
              >
                {tu.siguienteMision}
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  // ── MEJORA ─────────────────────────────────────────────────────────────────
  if (fase === 'mejora') {
    return (
      <div className="relative z-10 flex flex-col items-center px-4 pt-6 pb-8">
        <div className="w-full max-w-md">
          <div className="bg-[#141b2e] rounded-2xl p-5 sm:p-6 border border-white/[0.08]">
            <div className="text-center mb-6">
              <div className="text-4xl mb-2">🎁</div>
              <h2 className="text-2xl font-bold text-white">{lang === 'ca' ? `Missió ${nivel - 1} superada!` : lang === 'en' ? `Mission ${nivel - 1} cleared!` : `¡Misión ${nivel - 1} superada!`}</h2>
              <p className="text-white/50 text-sm mt-1">{lang === 'ca' ? 'Tria una millora per continuar' : lang === 'en' ? 'Pick an upgrade to continue' : 'Elige una mejora para continuar'}</p>
            </div>
            <div className="space-y-3">
              {upgradeOpts.map(u => {
                const info = upgrades[u]
                return (
                  <button
                    key={u}
                    onClick={() => aplicarUpgrade(u)}
                    className="w-full bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl p-4 text-left transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{info.emoji}</span>
                      <div>
                        <div className="text-white font-bold">{info.label}</div>
                        <div className="text-white/50 text-xs mt-0.5">{info.desc}</div>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ── RESULTADO ──────────────────────────────────────────────────────────────
  if (fase === 'resultado') {
    const shareText = `He llegado al nivel ${nivel} con ${scoreTotal.toLocaleString()} pts en Tuthor Time ⏳ — ¿puedes superarme? https://tuthor.es/juegos/tuthor-time`
    return (
      <GameEndScreen
        game="tuthor-time-roguelike"
        emoji="💀"
        title={`${tu.fin} · ${lang === 'ca' ? 'Tots els agents han caigut en el temps' : lang === 'en' ? 'All agents have fallen through time' : 'Todos los agentes han caído en el tiempo'}`}
        score={scoreTotal}
        stats={[{ label: lang === 'ca' ? 'Missions' : lang === 'en' ? 'Missions' : 'Misiones', value: nivel, emoji: '🕰️' }]}
        shareText={shareText}
        onPlayAgain={() => iniciarPartida(difId)}
        playAgainLabel={tu.nuevaRun}
        secondaryActions={[
          { label: lang === 'ca' ? 'Canviar dificultat' : lang === 'en' ? 'Change difficulty' : 'Cambiar dificultad', onClick: () => setFase('intro') },
          { label: lang === 'ca' ? 'Prefereixes entrenar sense pressió? → Mode clàssic' : lang === 'en' ? 'Prefer to practise without pressure? → Classic mode' : '¿Prefieres entrenar sin presión? → Modo clásico', onClick: () => navigate(localPath('/juegos/tuthor-time/clasico')) },
        ]}
        user={user} lang={lang}
      />
    )
  }

  return null
}
