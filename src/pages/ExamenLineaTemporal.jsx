import { useState, useRef } from 'react'
import { IconoIntro } from '../components/IntroJuego'
import { useNavigate, useLocation } from 'react-router-dom'
import { EVENTOS_HISTORIA, EXAMENES_HISTORIA, getCorrectPos } from '../data/historiaEvents'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import PortadaExamen from '../components/PortadaExamen'
import EnviarClase from '../components/EnviarClase'
import { saveActivity } from '../lib/activity'
import PageMeta from '../components/PageMeta'
import QuizSchema from '../components/QuizSchema'
import { skillsFor } from '../data/exerciseSkills'
import CoinsAnimation from '../components/CoinsAnimation'
import TimelineBoard from '../components/TimelineBoard'

const MAX_LIVES_PRIMARIA = 5
const WIN_AT_PRIMARIA    = 10
const MAX_LIVES_EXAM     = 3


// ── INTRO ──────────────────────────────────────────────────────────────────────
function Intro({ config, totalEvents, onStart }) {
  const { tr } = useLang()
  const { lives, winAt, label, descripcion } = config
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-8">
      <div className="max-w-md w-full">
        <PortadaExamen id="linea-temporal" path="/examen/linea-temporal" arte="linea-temporal" soloMateria titulo={label}
          sub={{ es: "Línea del Tiempo", en: "Timeline", ca: "Línia del Temps" }}
          datos={[{ es: `${totalEvents} acontecimientos`, en: `${totalEvents} events`, ca: `${totalEvents} esdeveniments` }, { es: "Sin reloj", en: "No timer", ca: "Sense rellotge" }]} />
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 space-y-4">
          <p className="text-white/60 text-sm leading-relaxed">{descripcion}</p>
          <div className="border-t border-white/10 pt-4 space-y-3">
            {[
              { icon: '📋', title: tr({ es: 'Coloca cada carta en su posición', en: 'Place each card in position', ca: 'Col·loca cada carta al seu lloc' }), desc: tr({ es: 'El año está oculto. Decide si va antes o después de los que ya tienes.', en: 'The year is hidden. Decide if it goes before or after.', ca: 'L’any està amagat. Decideix si va abans o després dels que ja tens.' }) },
              { icon: '❤️', title: `${lives} ${tr({ es: 'vidas', en: 'lives', ca: 'vides' })}`, desc: tr({ es: 'Cada error te cuesta una vida.', en: 'Each mistake costs a life.', ca: 'Cada error et costa una vida.' }) },
              { icon: '🏆', title: winAt ? (tr({ es: `Coloca ${winAt} bien → Apruebas`, en: `Place ${winAt} correctly → Pass`, ca: `Col·loca’n ${winAt} bé → Aproves` })) : (tr({ es: 'Coloca todos bien → Apruebas', en: 'Place all correctly → Pass', ca: 'Col·loca’ls tots bé → Aproves' })), desc: totalEvents ? (tr({ es: `Hay ${totalEvents} eventos en este examen.`, en: `${totalEvents} events in this exam.`, ca: `Hi ha ${totalEvents} esdeveniments en aquest examen.` })) : '' },
            ].map(r => (
              <div key={r.title} className="flex items-start gap-3">
                <IconoIntro emoji={r.icon} className="w-5 h-5" />
                <div>
                  <p className="text-white font-bold text-sm">{r.title}</p>
                  {r.desc && <p className="text-white/40 text-xs mt-0.5">{r.desc}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
        <button onClick={onStart} className="w-full bg-[#EDAE49] hover:bg-amber-300 text-black font-bold py-4 rounded-xl transition-colors text-lg">
          {tr({ es: 'Empezar →', en: 'Start →', ca: 'Començar →' })}
        </button>
        <EnviarClase ancho className="mt-3" />
      </div>
    </div>
  )
}

// ── RESULTADO ─────────────────────────────────────────────────────────────────
function Resultado({ placed, lives, config, onRepetir, onSalir }) {
  const { tr } = useLang()
  const { winAt, totalEvents } = config
  const maxAchievable = Math.max(0, totalEvents - 1) // uno se coloca solo de ancla y no cuenta
  const target = winAt ?? maxAchievable
  const aprobado = placed >= target

  let nota, notaColor
  if (!aprobado)          { nota = tr({ es: 'SUSPENSO', en: 'FAIL', ca: 'SUSPÈS' });              notaColor = 'text-red-400' }
  else if (placed >= maxAchievable) { nota = tr({ es: 'SOBRESALIENTE', en: 'OUTSTANDING', ca: 'EXCEL·LENT' }); notaColor = 'text-amber-300' }
  else if (placed >= target * 1.3) { nota = tr({ es: 'NOTABLE', en: 'GOOD', ca: 'NOTABLE' });      notaColor = 'text-blue-400' }
  else                    { nota = tr({ es: 'APROBADO', en: 'PASS', ca: 'APROVAT' });              notaColor = 'text-green-400' }

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-8">
      <div className="max-w-md w-full">
        <div className="text-center mb-6">
          <p className="text-white/40 text-xs uppercase tracking-widest mb-2">{tr({ es: 'Resultado', en: 'Result', ca: 'Resultat' })}</p>
          <h1 className={`text-4xl font-black mb-1 ${notaColor}`}>{nota}</h1>
          <p className="text-white/40 text-sm">
            {aprobado
              ? (tr({ es: `Has colocado ${placed} de ${totalEvents} eventos correctamente`, en: `You placed ${placed} of ${totalEvents} events correctly`, ca: `Has col·locat bé ${placed} de ${totalEvents} esdeveniments` }))
              : (tr({ es: `Solo ${placed} de ${target} necesarios`, en: `Only ${placed} of ${target} needed`, ca: `Només ${placed} de ${target} necessaris` }))}
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { val: placed, label: tr({ es: 'Colocadas', en: 'Placed', ca: 'Col·locades' }), emoji: '✅' },
            { val: target, label: tr({ es: 'Para aprobar', en: 'To pass', ca: 'Per aprovar' }), emoji: '🎯' },
            { val: lives, label: tr({ es: 'Vidas restantes', en: 'Lives left', ca: 'Vides restants' }), emoji: '❤️' },
          ].map(s => (
            <div key={s.label} className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
              <span className="flex justify-center mb-1"><IconoIntro emoji={s.emoji} className="w-5 h-5" /></span>
              <p className="text-xl font-black text-white">{s.val}</p>
              <p className="text-white/40 text-xs mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-3">
          <button onClick={onRepetir} className="w-full bg-[#EDAE49] hover:bg-amber-300 text-black font-bold py-3 rounded-xl transition-colors">
            {tr({ es: 'Repetir ↺', en: 'Retry ↺', ca: 'Repetir ↺' })}
          </button>
          <button onClick={onSalir} className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 font-medium py-3 rounded-xl transition-colors">
            {tr({ es: 'Volver', en: 'Back', ca: 'Tornar' })}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── JUEGO ──────────────────────────────────────────────────────────────────────
export default function ExamenLineaTemporal() {
  const navigate   = useNavigate()
  const location   = useLocation()
  const { user }   = useAuth()
  const { tr, lang, localPath, lt } = useLang()
  const en = lang === 'en'
  const { categoria, nivel, backPath } = location.state || {}

  const allEvents = EVENTOS_HISTORIA.filter(e =>
    e.categoria === (categoria || 'primaria') &&
    (!nivel || !e.nivel || e.nivel.includes(nivel))
  )

  // Configuración según nivel. El primer evento (shuffled[0]) se coloca solo
  // como ancla inicial y NUNCA cuenta en `placed` — el máximo alcanzable de
  // verdad es allEvents.length-1, no allEvents.length. `winAt` no puede pedir
  // más que eso (p. ej. Prehistoria en Primaria solo tiene unos pocos eventos:
  // pedir más de los que se pueden colocar de verdad deja el examen en
  // SUSPENSO permanente aunque se acierte todo, que es justo el bug reportado).
  const maxAchievable = Math.max(0, allEvents.length - 1)
  const isPrimaria = nivel === 'primaria'
  const maxLives   = isPrimaria ? MAX_LIVES_PRIMARIA : MAX_LIVES_EXAM
  const winAt      = isPrimaria ? Math.min(WIN_AT_PRIMARIA, maxAchievable) : null // null = colocar todos los alcanzables

  const CONFIGS = en ? {
    primaria: { label: 'Great Milestones', emoji: '🌍', descripcion: 'The most important moments that changed the world. Perfect for revising key milestones of universal history.', lives: maxLives, winAt },
    wwii:     { label: 'World War II', emoji: '⚔️', descripcion: 'From the start of the conflict to the surrender of Japan. Master the chronology of the greatest conflict in history.', lives: maxLives, winAt },
    gce:      { label: 'Spanish Civil War', emoji: '⚔️', descripcion: 'From the Second Republic to Franco. Sort the events that marked three years of civil war.', lives: maxLives, winAt },
    roma:     { label: 'Ancient Rome', emoji: '🏛️', descripcion: 'From the founding of Rome to the fall of the Western Empire. Master the history of Roman civilisation.', lives: maxLives, winAt },
    usa:      { label: 'American Independence', emoji: '🦅', descripcion: 'From the Boston Tea Party to the American Constitution. Sort the events of the first modern democracy.', lives: maxLives, winAt },
    antigua:  { label: 'Antiquity', emoji: '🏛️', descripcion: 'From the invention of writing to the fall of Rome. Sort the milestones of Mesopotamia, Egypt and Greece.', lives: maxLives, winAt },
    franquismo:   { label: 'Francoism & Transition', emoji: '🕊️', descripcion: 'From Franco\'s victory in the Civil War to his death. Sort the events of 36 years of dictatorship.', lives: maxLives, winAt },
    prehistoria:  { label: 'Prehistory', emoji: '🦴', descripcion: 'From fire to writing: sort the first steps of humanity, from the Palaeolithic to the Neolithic.', lives: maxLives, winAt },
    'edad-media': { label: 'The Middle Ages', emoji: '🏰', descripcion: 'From the fall of Rome to the conquest of Granada. Sort the milestones of a thousand years of history.', lives: maxLives, winAt },
    'edad-moderna': { label: 'The Early Modern Period', emoji: '⛵', descripcion: 'From the discovery of America to the French Revolution. Sort the events that shaped the modern world.', lives: maxLives, winAt },
    'revolucion-francesa': { label: 'The French Revolution and Napoleon', emoji: '⚜️', descripcion: 'From the storming of the Bastille to Waterloo. Sort the stages of the revolution and the empire.', lives: maxLives, winAt },
    'revolucion-industrial': { label: 'The Industrial Revolution', emoji: '🏭', descripcion: 'From the steam engine to the assembly line. Sort the inventions and changes of two centuries.', lives: maxLives, winAt },
    'primera-guerra-mundial': { label: 'World War I', emoji: '🎖️', descripcion: 'From the alliances and Sarajevo to Versailles. Sort the events of the Great War.', lives: maxLives, winAt },
    'guerra-fria': { label: 'The Cold War', emoji: '🚀', descripcion: 'From the Iron Curtain to the end of the USSR. Sort forty years of tension between two blocs.', lives: maxLives, winAt },
    entreguerras: { label: 'Between the Wars', emoji: '📉', descripcion: 'From Versailles to the invasion of Poland. Put the crash, the dictatorships and the road to war in order.', lives: maxLives, winAt },
    ciencia: { label: 'History of Science', emoji: '🔬', descripcion: 'From Archimedes to DNA. Put the great discoveries in order.', lives: maxLives, winAt },
    'espana-xix': { label: 'Spain in the 19th Century', emoji: '🎩', descripcion: 'From the 2 May uprising to the Disaster of 1898. Put constitutions, wars and kings in order.', lives: maxLives, winAt },
  } : {
    primaria: { label: 'Grandes Hitos', emoji: '🌍', descripcion: 'Los momentos más importantes que cambiaron el mundo. Ideal para repasar los hitos clave de la historia universal.', lives: maxLives, winAt },
    wwii:     { label: 'Segunda Guerra Mundial', emoji: '⚔️', descripcion: 'Desde el inicio del conflicto hasta la rendición de Japón. Domina la cronología del mayor conflicto de la historia.', lives: maxLives, winAt },
    gce:      { label: 'Guerra Civil Española', emoji: '⚔️', descripcion: 'De la Segunda República al franquismo. Ordena los eventos que marcaron tres años de guerra fratricida.', lives: maxLives, winAt },
    roma:     { label: 'Antigua Roma', emoji: '🏛️', descripcion: 'Desde la fundación de Roma hasta la caída del Imperio de Occidente. Domina la historia de la civilización romana.', lives: maxLives, winAt },
    usa:      { label: 'Independencia Americana', emoji: '🦅', descripcion: 'Del motín del té a la Constitución americana. Ordena los eventos de la primera democracia moderna.', lives: maxLives, winAt },
    antigua:  { label: 'Edad Antigua', emoji: '🏛️', descripcion: 'De la invención de la escritura a la caída de Roma. Ordena los hitos de Mesopotamia, Egipto y Grecia.', lives: maxLives, winAt },
    franquismo:   { label: 'Franquismo y Transición', emoji: '🕊️', descripcion: 'De la victoria de Franco en la Guerra Civil a su muerte. Ordena los eventos de 36 años de dictadura.', lives: maxLives, winAt },
    prehistoria:  { label: 'Prehistoria', emoji: '🦴', descripcion: 'Del fuego a la escritura: ordena los primeros pasos de la humanidad, del Paleolítico al Neolítico.', lives: maxLives, winAt },
    'edad-media': { label: 'Edad Media', emoji: '🏰', descripcion: 'De la caída de Roma a la conquista de Granada. Ordena los hitos de mil años de historia.', lives: maxLives, winAt },
    'edad-moderna': { label: 'Edad Moderna', emoji: '⛵', descripcion: 'Del descubrimiento de América a la Revolución Francesa. Ordena los eventos que dieron forma al mundo moderno.', lives: maxLives, winAt },
    'revolucion-francesa': { label: 'Revolución Francesa y Napoleón', emoji: '⚜️', descripcion: 'De la toma de la Bastilla a Waterloo. Ordena las etapas de la revolución y del imperio.', lives: maxLives, winAt },
    'revolucion-industrial': { label: 'Revolución Industrial', emoji: '🏭', descripcion: 'De la máquina de vapor a la cadena de montaje. Ordena los inventos y cambios de dos siglos.', lives: maxLives, winAt },
    'primera-guerra-mundial': { label: 'Primera Guerra Mundial', emoji: '🎖️', descripcion: 'De las alianzas y Sarajevo a Versalles. Ordena los hechos de la Gran Guerra.', lives: maxLives, winAt },
    'guerra-fria': { label: 'Guerra Fría', emoji: '🚀', descripcion: 'Del telón de acero al fin de la URSS. Ordena cuarenta años de tensión entre dos bloques.', lives: maxLives, winAt },
    entreguerras: { label: 'Entreguerras', emoji: '📉', descripcion: 'De Versalles a la invasión de Polonia. Ordena el crac, las dictaduras y el camino a la guerra.', lives: maxLives, winAt },
    ciencia: { label: 'Historia de la ciencia', emoji: '🔬', descripcion: 'De Arquímedes al ADN. Ordena los grandes descubrimientos.', lives: maxLives, winAt },
    'espana-xix': { label: 'España en el siglo XIX', emoji: '🎩', descripcion: 'Del 2 de mayo al Desastre del 98. Ordena constituciones, guerras y reyes.', lives: maxLives, winAt },
  }

  // Los textos en catalán son los del registro de exámenes
  const enCa = lang === 'ca' && EXAMENES_HISTORIA.find(e => e.id === (categoria || 'primaria'))
  const config = { ...(CONFIGS[categoria] || CONFIGS.primaria), ...(enCa && { label: lt(enCa, 'nombre'), descripcion: lt(enCa, 'descripcion') }) }

  const [fase, setFase]       = useState('intro')
  const [timeline, setTL]     = useState([])
  const [pending, setPending] = useState([])
  const [current, setCurrent] = useState(null)
  const [lives, setLives]     = useState(maxLives)
  const [placed, setPlaced]   = useState(0)
  const [phase, setPhase]     = useState('placing')
  const [coinsToShow, setCoinsToShow] = useState(0)
  const [chosenSlot, setChosenSlot]   = useState(null)
  const [correctSlot, setCorrectSlot] = useState(null)
  const [wasCorrect, setWasCorrect]   = useState(null)
  const startRef = useRef(null)

  const pageMeta = <PageMeta
    title={en ? 'Timeline Exam — History' : 'Examen Línea del Tiempo — Historia'}
    description={en ? 'Sort historical events chronologically. Interactive timeline exam on Tuthor.' : 'Ordena los eventos históricos cronológicamente. Examen de línea del tiempo interactivo en Tuthor.'}
    path="/examen/linea-temporal" lang={lang} />
  const quizSchema = <QuizSchema
    teaches={skillsFor('linea-temporal', lang)}
    name={en ? 'Timeline Exam — History' : 'Examen Línea del Tiempo — Historia'}
    description={en ? 'Sort historical events chronologically. Interactive timeline exam.' : 'Ordena los eventos históricos cronológicamente. Examen interactivo.'}
    path="/examen/linea-temporal" lang={lang}
    subject={en ? 'History' : 'Historia'}
    level="secondary" />

  function startGame() {
    const shuffled = [...allEvents].sort(() => Math.random() - 0.5)
    setTL([shuffled[0]])
    setPending(shuffled.slice(2))
    setCurrent(shuffled[1])
    setLives(maxLives); setPlaced(0)
    setFase('jugando'); setPhase('placing')
    setChosenSlot(null); setCorrectSlot(null); setWasCorrect(null)
    startRef.current = Date.now()
  }

  function placeCard(slot) {
    if (phase !== 'placing' || !current) return
    const correct = getCorrectPos(current, timeline)
    setChosenSlot(slot); setCorrectSlot(correct); setPhase('revealing')
    const ok = slot === correct
    setWasCorrect(ok)

    let newTL = timeline, newLives = lives, newPlaced = placed
    if (ok) {
      newTL = [...timeline]; newTL.splice(slot, 0, current)
      setTL(newTL)
      newPlaced = placed + 1; setPlaced(newPlaced)
    } else {
      newLives = lives - 1; setLives(newLives)
    }

    // ¿Condición de victoria?
    const target = winAt ?? maxAchievable
    const won    = newPlaced >= target

    setTimeout(() => {
      if (won || newLives <= 0 || pending.length === 0) {
        const timeSpent = startRef.current ? Math.round((Date.now() - startRef.current) / 1000) : 0
        const passed    = newPlaced >= target
        const coins     = Math.min(newPlaced * 10, 200)
        setCoinsToShow(coins)
        if (user) saveActivity(user.uid, {
          type: 'examen', game: 'linea-temporal', category: categoria,
          score: newPlaced * 10, aciertos: newPlaced, total: target, paraAprobar: target,
          coinsEarned: coins, passed, timeSpent,
        }).catch(() => {})
        setFase('resultado'); return
      }
      setCurrent(pending[0]); setPending(p => p.slice(1))
      setPhase('placing'); setChosenSlot(null); setCorrectSlot(null); setWasCorrect(null)
    }, 2000)
  }

  if (fase === 'intro') return (
    <div className="relative z-10">
      {pageMeta}{quizSchema}
      <Intro config={{ ...config, totalEvents: allEvents.length }} totalEvents={allEvents.length} onStart={startGame} />
    </div>
  )

  if (fase === 'resultado') return (
    <div className="relative z-10">
      {pageMeta}{quizSchema}
      <Resultado
        placed={placed} lives={lives}
        config={{ ...config, totalEvents: allEvents.length }}
        onRepetir={startGame}
        onSalir={() => navigate(localPath(backPath || '/estudiar/historia'))}
      />
      {coinsToShow > 0 && <CoinsAnimation coins={coinsToShow} />}
    </div>
  )

  const target   = winAt ?? maxAchievable
  const progress = Math.round((placed / target) * 100)

  return (
    <div className="relative z-10 flex flex-col" style={{ height: 'calc(100dvh - 4rem)' }}>
      {pageMeta}{quizSchema}
      {/* HEADER */}
      <div className="flex items-center justify-between px-4 sm:px-8 py-2 shrink-0 border-b border-white/10 bg-black/20">
        <div className="flex items-center gap-1">
          {Array.from({ length: maxLives }).map((_, i) => (
            <span key={i} className={`text-xl transition-all ${i < lives ? '' : 'opacity-20 grayscale'}`}>❤️</span>
          ))}
        </div>
        <div className="text-center">
          <p className="text-white font-black text-base leading-none">{placed}/{target}</p>
          <p className="text-white/30 text-xs">{tr({ es: 'colocadas', en: 'placed', ca: 'col·locades' })}</p>
        </div>
        <div className="text-right">
          <p className="text-white/50 text-sm font-semibold">{pending.length + 1} {tr({ es: 'restantes', en: 'remaining', ca: 'restants' })}</p>
          <div className="w-16 h-1.5 bg-white/10 rounded-full mt-1 ml-auto overflow-hidden">
            <div className="h-full bg-[#EDAE49] rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      <TimelineBoard
        current={current} timeline={timeline} phase={phase} wasCorrect={wasCorrect}
        chosenSlot={chosenSlot} correctSlot={correctSlot} onPlace={placeCard}
        lt={lt} lang={lang} accent="amber"
      />
    </div>
  )
}
