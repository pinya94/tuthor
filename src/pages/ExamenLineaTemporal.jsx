import { useState } from 'react'
import { IconoIntro } from '../components/IntroJuego'
import { useLocation } from 'react-router-dom'
import { EVENTOS_HISTORIA, EXAMENES_HISTORIA, getCorrectPos } from '../data/historiaEvents'
import { useLang } from '../context/LangContext'
import PortadaExamen from '../components/PortadaExamen'
import EnviarClase from '../components/EnviarClase'
import PageMeta from '../components/PageMeta'
import QuizSchema from '../components/QuizSchema'
import { skillsFor } from '../data/exerciseSkills'
import DondeVuelve from '../components/DondeVuelve'
import ExamenColocar from '../components/ExamenColocar'
import { reglasLineaTiempo } from '../lib/grades'
import { temaPedido } from '../lib/topicCatalog'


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
              { icon: '🏆', title: winAt ? (tr({ es: `Coloca ${winAt} bien → Apruebas`, en: `Place ${winAt} correctly → Pass`, ca: `Col·loca’n ${winAt} bé → Aproves` })) : (tr({ es: 'Llega al final con alguna vida → Apruebas', en: 'Reach the end with a life left → Pass', ca: 'Arriba al final amb alguna vida → Aproves' })), desc: totalEvents ? (tr({ es: `Hay ${totalEvents} eventos en este examen.`, en: `${totalEvents} events in this exam.`, ca: `Hi ha ${totalEvents} esdeveniments en aquest examen.` })) : '' },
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

// ── JUEGO ──────────────────────────────────────────────────────────────────────
// El tema y el nivel van en la dirección; sin ellos, los Grandes hitos. Otro tema
// u otro nivel es otro examen: la key lo empieza de cero.
export default function ExamenLineaTemporal() {
  const { search, state } = useLocation()
  const { tema, nivel } = temaPedido(search, 'historia', 'linea-temporal')
  return <Examen key={`${tema}-${nivel}`} categoria={tema} nivel={nivel} backPath={state?.backPath} />
}

function Examen({ categoria, nivel, backPath }) {
  const { tr, lang, localPath, lt } = useLang()
  const en = lang === 'en'

  const allEvents = EVENTOS_HISTORIA.filter(e =>
    e.categoria === (categoria || 'primaria') &&
    (!nivel || !e.nivel || e.nivel.includes(nivel))
  )

  const { vidas: maxLives, hasta, aprobar } = reglasLineaTiempo(nivel, allEvents.length)
  // En ESO y Bachillerato no hace falta decir cuántas: basta con llegar al final
  const winAt = nivel === 'primaria' ? aprobar : null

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

  const [vez, setVez] = useState(0) // 0, la portada; luego, cada intento

  const titulo = tr({ es: 'Examen Línea del Tiempo — Historia', en: 'Timeline Exam — History', ca: 'Examen Línia del Temps — Història' })
  const pageMeta = <PageMeta
    title={titulo}
    description={tr({
      es: 'Ordena los eventos históricos cronológicamente. Examen de línea del tiempo interactivo en Tuthor.',
      en: 'Sort historical events chronologically. Interactive timeline exam on Tuthor.',
      ca: 'Ordena els fets històrics cronològicament. Examen de línia del temps interactiu a Tuthor.',
    })}
    path="/examen/linea-temporal" lang={lang} />
  const quizSchema = <QuizSchema
    teaches={skillsFor('linea-temporal', lang)}
    name={titulo}
    description={tr({ es: 'Ordena los eventos históricos cronológicamente. Examen interactivo.', en: 'Sort historical events chronologically. Interactive timeline exam.', ca: 'Ordena els fets històrics cronològicament. Examen interactiu.' })}
    path="/examen/linea-temporal" lang={lang}
    subject={tr({ es: 'Historia', en: 'History', ca: 'Història' })}
    level="secondary" />

  if (!vez) return (
    <div className="relative z-10">
      {pageMeta}{quizSchema}
      <Intro config={{ ...config, totalEvents: allEvents.length }} totalEvents={allEvents.length} onStart={() => setVez(1)} />
    </div>
  )

  const volver = localPath(backPath || (categoria ? `/estudiar/historia/${categoria}` : '/estudiar/historia'))

  return (
    <ExamenColocar key={vez} id="linea-temporal" tema={categoria} emoji={config.emoji} meta={<>{pageMeta}{quizSchema}</>}
      titulo={winAt ? `${config.label} · ${tr({ es: `se aprueba con ${winAt}`, en: `${winAt} to pass`, ca: `s’aprova amb ${winAt}` })}` : config.label}
      mazo={() => [...allEvents].sort(() => Math.random() - 0.5)} posicion={getCorrectPos} vidas={maxLives} hasta={hasta}
      actividad={n => ({
        type: 'examen', game: 'linea-temporal', category: categoria,
        score: n * 10, aciertos: n, total: hasta, paraAprobar: aprobar,
        coinsEarned: Math.min(n * 10, 200), passed: n >= aprobar,
      })}
      salir={{ to: volver }} onRepetir={() => setVez(n => n + 1)} acciones={[{ label: <DondeVuelve to={volver} />, to: volver }]} />
  )
}
