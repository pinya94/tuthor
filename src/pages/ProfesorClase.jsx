import { useCallback, useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../lib/firebase'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { getClassWithStudents, setClassModules, setClassSeating, addClassPlaceholder, removeClassPlaceholder, linkClassPlaceholder } from '../lib/classes'
import { fichasDe, comoAlumno } from '../lib/roster'
import { TEACHER_MODULES, MODULE_IDS, enabledModuleIds, moduleEnabled } from '../lib/teacherModules'
import { getStatsAndCosmetics, formatTime } from '../lib/activity'
import { aggregateStudentStats, SUBJECTS } from '../lib/statsAggregation'
import { getClassAssignments, createAssignment, markManualCompletion, markMissed, markMissedBulk, tareaVencida, fechaCortaDeTarea } from '../lib/assignments'
import { moverLasDeClase } from '../lib/entregas'
import { GAMES } from '../lib/games'
import StudentSubjects from '../components/StudentSubjects'
import AulaPupitres from '../components/AulaPupitres'
import Asistencia from '../components/Asistencia'
import Agenda from '../components/Agenda'
import { desdeDiaISO } from '../lib/attendance'
import Notas from '../components/Notas'
import { notaDeCompletion } from '../lib/grades'
import { decimal } from '../lib/numeros'
import Observaciones from '../components/Observaciones'
import BoletinFamilias from '../components/BoletinFamilias'
import { CrearReto, FilaReto } from '../components/reto/RetosPanel'
import VideoRetos from '../components/VideoRetos'
import { retosDeClase } from '../lib/rankingClase'
import CorregirExamen from '../components/examenes/CorregirExamen'
import { listarExamenes, asignarExamen, autocorregir, preguntasCompletas } from '../lib/examenesProfesor'
import { puntosTotales, sinCalificar } from '../lib/examenModelo'
import { EXAMS, examGroupLabel } from '../lib/exams'
import { Acierto, Fallo, Mando, Bombilla, Libro, Moneda, Racha, Reloj, Lista, Pizarra } from '../components/Iconos'
import { IconoModulo, Ajustes, Chincheta, Grupo } from '../components/IconosProfesor'
import { hasTopics, topicIds, topicFormats, formatLevels, topicTask, catalogTaskLabel, catalogTaskRoute, examsCoveredByTopics, LEVELS } from '../lib/topicCatalog'
import { ARTE_JUEGOS, ArteJuego, slugDeRuta } from '../components/arte'
import { useAvisosClase } from '../context/AvisosClaseContext'

const sinEmojis = s => String(s || '').replace(/(?:\p{Extended_Pictographic}|\u{FE0F})+\s?/gu, '').trim()

function catalogLabel(task, lang) {
  return catalogTaskLabel(task, lang, { games: GAMES, exams: EXAMS, subjects: SUBJECTS })
}

// El nombre con el que una tarea aparece en la agenda. Es el mismo que usa la
// lista de Deberes (línea de abajo): en el calendario tiene que reconocerse
// como la tarea que se mandó, no como otra cosa con parecido nombre.
function tituloDeTarea(task, lang) {
  return task.kind === 'catalog' ? catalogLabel(task, lang) : (task.title || '')
}


// Cifra del resumen: icono sobre pastilla de color, como el progreso del
// alumno en la home.
function StatTile({ label, value, sub, Icono, fondo }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-white/[0.03] border border-white/[0.07] px-3 py-3">
      {Icono && (
        <span className={`shrink-0 w-10 h-10 rounded-xl ${fondo} grid place-items-center`}>
          <Icono className="w-6 h-6" />
        </span>
      )}
      <div className="min-w-0">
        <p className="text-white font-black text-xl leading-none tabular-nums">{value}</p>
        <p className="text-white/45 text-[11.5px] mt-1 leading-tight">{label}</p>
        {sub && <p className="text-white/30 text-[10.5px] mt-0.5 leading-tight">{sub}</p>}
      </div>
    </div>
  )
}

function ProgressBar({ value, max }) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0
  return (
    <div className="flex-1 bg-white/5 rounded-full h-1.5 min-w-[48px]">
      <div className="h-1.5 rounded-full bg-teal-500 transition-all" style={{ width: `${pct}%` }} />
    </div>
  )
}

async function loadStudent(uid, lang) {
  const [userSnap, stats] = await Promise.all([
    getDoc(doc(db, 'users', uid)),
    getStatsAndCosmetics(uid),
  ])
  const profile = userSnap.exists() ? userSnap.data() : {}
  return {
    uid,
    name: profile.name || profile.email || uid,
    ...aggregateStudentStats(stats, lang),
    coins: stats?.coins ?? 0,
    totalTime: stats?.totalTime ?? 0,
  }
}

// Una tarea asignada: progreso agregado + detalle por alumno al expandir.
// onToggleManual solo se usa para tareas de texto libre (el profesor marca
// a mano); las de catálogo se completan solas al jugar (recordAssignmentCompletion).
//
// "Falta" es un tercer estado, distinto de "hecha" y de "pendiente": lo pone
// el profesor para cerrar una tarea que un alumno no va a hacer ya, y vale
// para las dos clases de tarea (una de catálogo no se puede "marcar hecha"
// sin jugarla, pero sí cerrarse como falta). Sin esto, una tarea vencida con
// alumnos que nunca la hicieron se queda "pendiente" para siempre.
function TaskCard({ task, studentsByUid, lang, tr, onToggleManual, onToggleFalta, onMarkFaltaBulk, onCorregir }) {
  const [open, setOpen] = useState(false)
  const esV2 = task.kind === 'quiz' && task.quizV === 2
  const porCorregir = esV2 ? task.studentIds.filter(uid => task.completions?.[uid]?.done && task.completions[uid].pendientes > 0).length : 0
  // Las etiquetas del catálogo llevan emojis dentro ("🧭 Fuerza Neta"): aquí
  // el dibujo lo pone la miniatura del juego, así que se quitan.
  const label = task.kind === 'catalog' ? sinEmojis(catalogLabel(task, lang)) : task.title
  const slugArte = task.kind === 'catalog' ? slugDeRuta(catalogTaskRoute(task, { games: GAMES, exams: EXAMS })) : null
  const completions = task.completions || {}
  const total = task.studentIds.length
  const pendientes = task.studentIds.filter(uid => !completions[uid]?.done && !completions[uid]?.falta)
  // La barra de arriba mide RESUELTO (hecho + falta), no solo "hecho": una
  // tarea con todo el mundo cerrado como falta tiene que leerse como
  // terminada —nada pendiente que revisar—, no como un 0% que invite a
  // seguir mirándola.
  const resueltoCount = total - pendientes.length
  const vencida = tareaVencida(task.dueDate)

  return (
    <div className="border border-white/[0.08] rounded-xl overflow-hidden bg-white/[0.03]">
      <button type="button" onClick={() => setOpen(o => !o)}
        className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-white/5 transition-colors">
        {slugArte && ARTE_JUEGOS[slugArte] ? (
          <ArteJuego slug={slugArte} className="shrink-0 w-14 aspect-video rounded-md bg-white/[0.05]" />
        ) : (
          <span className="shrink-0 w-8 h-8 rounded-lg bg-white/[0.05] grid place-items-center">
            {task.kind === 'catalog' ? <Mando className="w-5 h-5" /> : task.kind === 'quiz' ? <Bombilla className="w-5 h-5" /> : <Chincheta className="w-5 h-5" />}
          </span>
        )}
        <div className="flex-1 min-w-[100px]">
          <p className="text-white font-semibold text-[13.5px] truncate">{label}</p>
          {porCorregir > 0 && (
            <p className="text-amber-300 text-[10.5px] font-bold mt-0.5">✎ {tr({ es: `${porCorregir} por corregir`, en: `${porCorregir} to mark`, ca: `${porCorregir} per corregir` })}</p>
          )}
          {task.dueDate && (
            <p className={`text-[10.5px] mt-0.5 ${vencida && pendientes.length > 0 ? 'text-amber-400/70 font-semibold' : 'text-white/35'}`}>
              {tr({ es: 'Vence', en: 'Due', ca: 'Venç' })} {fechaCortaDeTarea(task.dueDate, lang)}
            </p>
          )}
        </div>
        <ProgressBar value={resueltoCount} max={total} />
        <span className="text-white/45 text-[12px] font-semibold tabular-nums shrink-0 w-12 text-right">{resueltoCount}/{total}</span>
        <span className={`text-white/30 text-xs shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}>▾</span>
      </button>
      {open && (
        <div className="border-t border-white/10">
          {vencida && pendientes.length > 0 && (
            <div className="px-4 py-2 bg-amber-500/[0.06] border-b border-white/5 flex items-center justify-between gap-3">
              <p className="text-amber-400/80 text-[11.5px]">
                {tr({ es: `Vencida con ${pendientes.length} sin hacer.`, en: `Overdue with ${pendientes.length} not done.`, ca: `Vençuda amb ${pendientes.length} sense fer.` })}
              </p>
              <button type="button" onClick={() => onMarkFaltaBulk(task, pendientes)}
                className="shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-colors">
                {tr({ es: 'Marcar todos falta', en: 'Mark all missed', ca: 'Marcar tots falta' })}
              </button>
            </div>
          )}
          <div className="divide-y divide-white/5">
            {task.studentIds.map(uid => {
              const c = completions[uid]
              const nota = notaDeCompletion(c, task)
              const name = studentsByUid[uid]?.name || uid
              return (
                <div key={uid} className="flex items-center justify-between gap-3 px-4 py-2 pl-11">
                  <span className="text-white/60 text-[12.5px]">{name}</span>
                  {/* El booleano que se manda es el estado DESEADO, no el actual: el
                      botón que se ve cuando la tarea YA está hecha sirve para
                      desmarcarla (false) y el que se ve cuando no lo está, para
                      marcarla (true). Estuvieron cambiados y los dos botones no hacían
                      nada —pulsabas y se reescribía el estado en el que ya estabas—,
                      sin error en consola ni nada que ver. Los de falta, justo debajo,
                      siguen el mismo criterio: mirar los cuatro juntos al tocar esto. */}
                  {c?.done ? (
                    <span className="text-[12px] font-semibold">
                      {esV2 ? (
                        <span className="inline-flex items-center gap-2">
                          <span className={c.revisado ? 'text-white/70' : 'text-amber-300'}>{typeof c.nota === 'number' ? `${decimal(c.nota, lang)}/10${c.revisado ? '' : '*'}` : '—'}</span>
                          <button type="button" onClick={() => onCorregir(task, uid)}
                            className={`text-[11.5px] font-bold px-2 py-1 rounded-lg border transition-colors ${c.pendientes > 0 ? 'border-amber-500/50 text-amber-300 bg-amber-500/10 hover:bg-amber-500/20' : 'border-white/15 text-white/60 hover:bg-white/5'}`}>
                            {c.pendientes > 0 ? tr({ es: 'Corregir', en: 'Mark', ca: 'Corregir' }) : tr({ es: 'Revisar', en: 'Review', ca: 'Revisar' })}
                          </button>
                        </span>
                      ) : task.kind === 'catalog' || task.kind === 'quiz' ? (
                        <>
                          <span className={`inline-flex items-center gap-1 ${c.passed === false ? 'text-rose-300' : 'text-green-400'}`}>{c.passed === false ? <Fallo className="w-3.5 h-3.5" /> : <Acierto className="w-3.5 h-3.5" />}{c.passed === true ? tr({ es: 'Aprobado', en: 'Passed', ca: 'Aprovat' }) : c.passed === false ? tr({ es: 'Suspenso', en: 'Failed', ca: 'Suspès' }) : ''}</span>
                          {/* Los exámenes, con su nota; los juegos, con sus puntos */}
                          {nota !== null
                            ? <span className="text-white/70 ml-1.5 tabular-nums">{decimal(nota, lang)}/10</span>
                            : c.score != null && <span className="text-white/40 ml-1.5">{c.score} pts</span>}
                        </>
                      ) : (
                        <button type="button" onClick={() => onToggleManual(task, uid, false)}
                          className="inline-flex items-center gap-1 text-[11.5px] font-bold px-2 py-1 rounded-lg border text-green-400 border-green-500/30 bg-green-500/10 hover:bg-green-500/20 transition-colors">
                          <Acierto className="w-3.5 h-3.5" />{tr({ es: 'Hecha', en: 'Done', ca: 'Feta' })}
                        </button>
                      )}
                    </span>
                  ) : c?.falta ? (
                    <button type="button" onClick={() => onToggleFalta(task, uid, false)}
                      className="inline-flex items-center gap-1 text-[11.5px] font-bold px-2 py-1 rounded-lg border text-red-400 border-red-500/30 bg-red-500/10 hover:bg-red-500/20 transition-colors">
                      <Fallo className="w-3.5 h-3.5" />{tr({ es: 'Falta', en: 'Missed', ca: 'Falta' })}
                    </button>
                  ) : (
                    <div className="flex items-center gap-1.5">
                      {task.kind === 'text' && (
                        <button type="button" onClick={() => onToggleManual(task, uid, true)}
                          className="text-[11.5px] font-bold px-2 py-1 rounded-lg border text-white/40 border-white/10 hover:border-white/25 transition-colors">
                          {tr({ es: 'Marcar hecha', en: 'Mark done', ca: 'Marcar feta' })}
                        </button>
                      )}
                      <button type="button" onClick={() => onToggleFalta(task, uid, true)}
                        className="text-[11.5px] font-bold px-2 py-1 rounded-lg border text-white/30 border-white/10 hover:border-red-500/40 hover:text-red-400 transition-colors">
                        {tr({ es: 'Marcar falta', en: 'Mark missed', ca: 'Marcar falta' })}
                      </button>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

// Si no se ha podido leer lo que se ha mandado (tareas, o juegos y tests), se
// dice. Con la lista vacía a secas ponía «Todavía no has mandado nada», y el
// profesor lo daba por perdido.
function AvisoTareas({ onReintentar, tr }) {
  return (
    <div role="alert" className="flex items-center justify-between gap-3 rounded-xl border border-red-500/30 bg-red-500/[0.06] px-4 py-2.5 mb-4">
      <p className="text-red-300 text-[12.5px]">
        {tr({ es: 'No se ha podido cargar todo lo que has mandado a esta clase.', en: 'Could not load everything you have sent to this class.', ca: "No s'ha pogut carregar tot el que has enviat a aquesta classe." })}
      </p>
      <button type="button" onClick={onReintentar}
        className="shrink-0 text-[12px] font-bold px-3 py-1.5 rounded-lg border border-white/15 text-white/80 hover:bg-white/10 transition-colors">
        {tr({ es: 'Reintentar', en: 'Try again', ca: 'Torna-ho a provar' })}
      </button>
    </div>
  )
}

// La barra de pestañas. Solo enseña los módulos activos de ESTA clase, y el
// engranaje del final es lo único que aparece siempre: si un profesor apaga
// todo menos lo imprescindible, tiene que poder volver a encenderlo.
// "Más módulos" es un botón, no una pestaña más: lo que abre es la pantalla
// que enciende/apaga el resto (Notas, Asistencia, Observaciones, Boletín…),
// que están apagados por defecto. Como icono suelto (⚙️ diminuto en una
// esquina) nadie lo encontraba — de ahí el color de acento de la app y un
// texto que dice lo que hay detrás, en vez de esperar a que alguien
// adivine qué hace un engranaje.
const MAS_MODULOS = { es: 'Más módulos', en: 'More modules', ca: 'Més mòduls' }

function BarraModulos({ ids, tab, onTab, lang }) {
  return (
    <div className="grid grid-cols-3 sm:flex sm:flex-wrap sm:items-start gap-1.5 sm:gap-2 mb-6">
      {/* Todas a la vista, sin fila que se desplace (escondía las últimas).
          En el móvil, cuadrícula de tres: en fila salía una por línea y la
          clase empezaba dos pantallas más abajo. */}
      <div className="contents sm:flex sm:flex-wrap sm:items-center sm:gap-1.5 sm:flex-1 sm:min-w-0">
        {ids.map(id => {
          const m = TEACHER_MODULES[id]
          const activo = tab === id
          return (
            <button key={id} type="button" onClick={() => onTab(id)}
              className={`sm:shrink-0 min-w-0 flex flex-col sm:flex-row items-center gap-1 sm:gap-2 px-1 sm:pl-2 sm:pr-3.5 py-1.5 rounded-xl border text-[11.5px] sm:text-[13px] font-bold transition-colors ${
                activo
                  ? 'bg-teal-500/15 border-teal-400/50 text-white'
                  : 'bg-white/[0.03] border-white/[0.07] text-white/55 hover:text-white hover:border-white/20'
              }`}>
              <span className={`w-7 h-7 rounded-lg grid place-items-center ${activo ? 'bg-white/10' : 'bg-white/[0.04]'}`}>
                <IconoModulo id={id} className="w-[18px] h-[18px]" />
              </span>
              {m.label[lang] || m.label.es}
            </button>
          )
        })}
      </div>
      <button type="button" onClick={() => onTab('ajustes')}
        className={`sm:shrink-0 min-w-0 flex flex-col sm:flex-row items-center justify-center gap-1.5 px-1 sm:px-3 py-2 sm:py-2.5 rounded-xl text-[11.5px] sm:text-[12.5px] font-bold transition-colors ${
          tab === 'ajustes'
            ? 'bg-[#EDAE49] text-black'
            : 'bg-[#EDAE49]/15 text-[#EDAE49] border border-[#EDAE49]/40 hover:bg-[#EDAE49]/25'
        }`}>
        <Ajustes className="w-4 h-4" />{MAS_MODULOS[lang] || MAS_MODULOS.es}
      </button>
    </div>
  )
}

// Qué módulos ve esta clase. Los de núcleo salen bloqueados y explicando por
// qué: es menos frustrante que un interruptor que no responde.
function AjustesModulos({ clase, onSave, lang, tr }) {
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState('')

  async function alternar(id) {
    if (TEACHER_MODULES[id].nucleo) return
    const modules = Object.fromEntries(MODULE_IDS.map(m => [m, m === id ? !moduleEnabled(clase, m) : moduleEnabled(clase, m)]))
    setGuardando(true); setError('')
    try {
      await onSave(modules)
    } catch {
      setError(tr({ es: 'No se pudieron guardar los módulos.', en: 'Could not save the modules.', ca: "No s'han pogut desar els mòduls." }))
    }
    setGuardando(false)
  }

  return (
    <section>
      <h2 className="font-black text-[15px] uppercase tracking-wide text-white/50 mb-1">
        {tr({ es: 'Módulos de esta clase', en: 'Modules for this class', ca: "Mòduls d'aquesta classe" })}
      </h2>
      <p className="text-white/30 text-[12.5px] mb-4">
        {tr({
          es: 'Enciende solo lo que uses. Lo que apagues desaparece de las pestañas, pero no se borra: sus datos siguen ahí si vuelves a encenderlo.',
          en: 'Turn on only what you use. Anything you turn off leaves the tab bar but is not deleted: its data is still there if you turn it back on.',
          ca: "Encén només el que facis servir. El que apaguis desapareix de les pestanyes, però no s'esborra: les dades hi continuen si el tornes a encendre.",
        })}
      </p>

      {error && <p className="text-red-400 text-[12.5px] mb-3">{error}</p>}

      <div className="space-y-2">
        {MODULE_IDS.map(id => {
          const m = TEACHER_MODULES[id]
          const on = moduleEnabled(clase, id)
          return (
            <button key={id} type="button" onClick={() => alternar(id)} disabled={m.nucleo || guardando}
              className={`w-full text-left flex items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                m.nucleo ? 'border-white/10 bg-white/[0.02] cursor-default' : on
                  ? 'border-teal-500/40 bg-teal-500/[0.07] hover:bg-teal-500/10'
                  : 'border-white/10 bg-white/[0.02] hover:bg-white/5'
              }`}>
              <span className="shrink-0 w-10 h-10 rounded-xl bg-white/[0.05] grid place-items-center">
                <IconoModulo id={id} className="w-6 h-6" />
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-white font-bold text-[13.5px]">
                  {m.label[lang] || m.label.es}
                  {m.nucleo && (
                    <span className="text-white/30 font-semibold text-[11px] ml-2">
                      {tr({ es: 'siempre activo', en: 'always on', ca: 'sempre actiu' })}
                    </span>
                  )}
                </p>
                <p className="text-white/40 text-[12px] mt-0.5">{m.desc[lang] || m.desc.es}</p>
              </div>
              <span className={`shrink-0 mt-1 w-9 h-5 rounded-full border transition-colors relative ${
                on ? 'bg-teal-500 border-teal-400' : 'bg-white/5 border-white/15'
              }`}>
                <span className={`absolute top-0.5 w-3.5 h-3.5 rounded-full bg-white transition-all ${on ? 'left-[18px]' : 'left-0.5'}`} />
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default function ProfesorClase() {
  const { classId } = useParams()
  const { user } = useAuth()
  // Al abrir una clase, sus entregas dejan de contar como «nuevas» en la barra lateral
  const { marcarEntregasVistas } = useAvisosClase()
  useEffect(() => { marcarEntregasVistas() }, [marcarEntregasVistas])
  const { lang, tr, localPath } = useLang()
  const navigate = useNavigate()

  const [loading, setLoading] = useState(true)
  const [clase, setClase] = useState(null)
  const [students, setStudents] = useState([])
  const [error, setError] = useState('')

  const [assignments, setAssignments] = useState([])
  const [fallanTareas, setFallanTareas] = useState(false)
  const [showForm, setShowForm] = useState(false)
  // «＋ Mandar a la clase»: qué se está mandando (null = el menú cerrado)
  //   directo | casa → un reto (juego o test de Tuthor; con o sin cuenta, da igual)
  //   quiz | text    → una tarea de las de siempre (examen tuyo / tarea de fuera)
  const [mandar, setMandar] = useState(null)
  const [retosClase, setRetosClase] = useState(null) // null = aún sin leer
  const [fallanRetos, setFallanRetos] = useState(false)
  const [taskKind, setTaskKind] = useState('game') // 'game' | 'exam' | 'text' | 'quiz'
  const [taskGameId, setTaskGameId] = useState('') // kind 'game': id de GAMES
  const [taskExamSubject, setTaskExamSubject] = useState('') // kind 'exam': materia elegida
  const [taskTema, setTaskTema] = useState('') // kind 'exam': tema (materia del catálogo por tema)
  const [taskFormato, setTaskFormato] = useState('') // kind 'exam': formato/mecánica (con tema) o examId plano (sin tema)
  const [taskNivel, setTaskNivel] = useState('') // kind 'exam': nivel, si el formato lo usa
  const [taskTitle, setTaskTitle] = useState('')
  const [taskExamenId, setTaskExamenId] = useState('') // kind 'quiz': examen de la biblioteca
  const [biblioteca, setBiblioteca] = useState(null) // exámenes del profesor (se cargan al elegir «Examen propio»)
  const [corrigiendo, setCorrigiendo] = useState(null) // { taskId, uid }
  const [completas, setCompletas] = useState({}) // taskId → preguntas con soluciones (exámenes v2)
  const [taskTarget, setTaskTarget] = useState('all')
  const [taskStudentIds, setTaskStudentIds] = useState([])
  const [taskDueDate, setTaskDueDate] = useState('')
  const [creatingTask, setCreatingTask] = useState(false)
  const [taskError, setTaskError] = useState('')
  const [expandedStudent, setExpandedStudent] = useState(null)
  const [nuevaFicha, setNuevaFicha] = useState('')
  const [creandoFicha, setCreandoFicha] = useState(false)
  const [errorFicha, setErrorFicha] = useState('')
  const [vinculando, setVinculando] = useState(null) // id de la ficha que se está vinculando ahora mismo
  // La pestaña se elige al cargar la clase (loadClase), no aquí: hasta
  // entonces no se sabe qué módulos tiene activos.
  const [tab, setTab] = useState(() => { const t = new URLSearchParams(window.location.search).get('tab'); return t === 'retos' ? 'deberes' : t })
  // Actividades: los retos de la clase, para la lista junto a las tareas
  const uid = user?.uid
  const cargarRetos = useCallback(() => retosDeClase(classId, uid)
    .then(r => { setRetosClase(r); setFallanRetos(false) }, () => setFallanRetos(true)), [classId, uid])
  useEffect(() => { if (tab === 'deberes' && uid) cargarRetos() }, [tab, uid, cargarRetos])

  useEffect(() => {
    if (user === undefined) return
    if (!user) { navigate(localPath('/profesores'), { replace: true }); return }
    load()
  }, [user, classId])

  async function load() {
    setLoading(true)
    setError('')
    try {
      const c = await getClassWithStudents(classId)
      if (!c || c.teacherId !== user.uid) { navigate(localPath('/profesor'), { replace: true }); return }
      setClase(c)
      setTab(t => t ?? enabledModuleIds(c)[0] ?? 'ajustes')
      const list = await Promise.all((c.studentIds || []).map(uid => loadStudent(uid, lang)))
      setStudents(list)
      await loadAssignments()
    } catch {
      setError(tr({ es: 'No se pudo cargar la clase.', en: 'Could not load the class.', ca: 'No s\'ha pogut carregar la classe.' }))
    }
    setLoading(false)
  }

  async function guardarModulos(modules) {
    await setClassModules(classId, modules)
    setClase(c => ({ ...c, modules }))
    // Si el profesor apaga la pestaña en la que está, hay que sacarlo de ahí:
    // quedarse en una pestaña que ya no existe deja la página en blanco.
    setTab(t => (t === 'ajustes' || modules[t] !== false ? t : (enabledModuleIds({ modules })[0] ?? 'ajustes')))
  }

  async function guardarPlano(seating) {
    await setClassSeating(classId, seating)
    setClase(c => ({ ...c, seating }))
  }

  async function anadirFicha(e) {
    e.preventDefault()
    const nombre = nuevaFicha.trim()
    if (!nombre) return
    setCreandoFicha(true); setErrorFicha('')
    try {
      const id = await addClassPlaceholder(classId, nombre)
      setClase(c => ({ ...c, roster: { ...(c.roster || {}), [id]: { name: nombre } } }))
      setNuevaFicha('')
    } catch {
      setErrorFicha(tr({ es: 'No se pudo crear la ficha.', en: 'Could not create the placeholder.', ca: 'No s\'ha pogut crear la fitxa.' }))
    }
    setCreandoFicha(false)
  }

  async function quitarFicha(id) {
    const nombre = clase.roster?.[id]?.name ?? ''
    if (!window.confirm(tr({
      es: `¿Quitar a «${nombre}» de la clase? Sus faltas, sus notas y su sitio dejan de verse y no se pueden recuperar. Si ya tiene cuenta, usa «Vincular con…» y pasan a ella.`,
      en: `Remove “${nombre}” from the class? Their absences, grades and seat disappear and can’t be recovered. If they already have an account, use “Link to…” and everything moves there.`,
      ca: `Vols treure «${nombre}» de la classe? Les seves faltes, notes i lloc deixen de veure’s i no es poden recuperar. Si ja té compte, fes servir «Vincular amb…» i hi passen.`,
    }))) return
    const previa = clase.roster
    setClase(c => {
      const roster = { ...c.roster }
      delete roster[id]
      return { ...c, roster }
    })
    try {
      await removeClassPlaceholder(classId, id)
    } catch {
      setClase(c => ({ ...c, roster: previa }))
      setErrorFicha(tr({ es: 'No se pudo quitar la ficha.', en: 'Could not remove the placeholder.', ca: 'No s\'ha pogut treure la fitxa.' }))
    }
  }

  // El profesor empareja una ficha con un alumno real ya unido a la clase.
  // No optimista a propósito: mueve un curso entero de faltas y notas en el
  // servidor, así que aquí sí se espera a que confirme antes de quitar la
  // ficha de la pantalla.
  async function vincularFicha(id, targetUid) {
    setVinculando(id); setErrorFicha('')
    try {
      await linkClassPlaceholder(classId, id, targetUid)
      setClase(c => {
        const roster = { ...c.roster }
        delete roster[id]
        return { ...c, roster }
      })
      await load() // trae de vuelta el plano/asistencia/notas ya fusionados
    } catch {
      setErrorFicha(tr({ es: 'No se pudo vincular. ¿El alumno sigue en la clase?', en: "Could not link. Is the student still in the class?", ca: "No s'ha pogut vincular. L'alumne encara és a la classe?" }))
    }
    setVinculando(null)
  }

  async function loadAssignments() {
    let lista
    try {
      lista = await getClassAssignments(classId, user.uid)
      setAssignments(lista)
      setFallanTareas(false)
    } catch { setFallanTareas(true); return }
    // Exámenes v2: el alumno solo entrega respuestas, y la nota la pone este
    // panel. Las entregas que aún no la tienen se califican ahora.
    for (const t of lista.filter(t => t.kind === 'quiz' && t.quizV === 2 && Object.values(t.completions ?? {}).some(sinCalificar))) {
      try {
        const preguntas = await cargarCompletas(t)
        const nuevas = await autocorregir(t, preguntas)
        if (Object.keys(nuevas).length) {
          setAssignments(as => as.map(a => (a.id === t.id ? { ...a, completions: { ...a.completions, ...nuevas } } : a)))
        }
      } catch { /* se reintenta la próxima vez que se abra la clase */ }
    }
    // De fondo y lo último: a la vez que las notas, se pisarían la escritura
    moverLasDeClase(lista)
  }

  async function cargarCompletas(t) {
    if (completas[t.id]) return completas[t.id]
    const preguntas = await preguntasCompletas(t)
    setCompletas(m => ({ ...m, [t.id]: preguntas }))
    return preguntas
  }

  async function abrirCorreccion(t, uid) {
    try {
      await cargarCompletas(t)
      setCorrigiendo({ taskId: t.id, uid })
    } catch { /* sin soluciones no se puede corregir; el botón sigue ahí */ }
  }

  // Niveles disponibles para la combinación elegida ([] si el formato no usa
  // nivel, p.ej. ¿Quién es quién?) — el selector solo aparece si hay alguno.
  const nivelesDisponibles = (taskKind === 'exam' && taskTema && taskTema !== '__general__' && taskFormato)
    ? formatLevels(taskExamSubject, taskTema, taskFormato)
    : []

  function resolveCatalogChoice() {
    if (taskKind === 'game') return { gameId: taskGameId, category: null, level: null }
    // taskKind === 'exam'; '__general__' = examen plano de la materia, sin tema
    if (hasTopics(taskExamSubject) && taskTema && taskTema !== '__general__') {
      return topicTask(taskExamSubject, taskTema, taskFormato, taskNivel || null)
    }
    return { gameId: taskFormato, category: null, level: null }
  }

  async function handleCreateTask(e) {
    e.preventDefault()
    const isCatalog = taskKind === 'game' || taskKind === 'exam'
    const isQuiz = taskKind === 'quiz'
    const { gameId, category, level } = isCatalog ? resolveCatalogChoice() : { gameId: null, category: null, level: null }
    if (isCatalog && !gameId) return
    // Si el formato usa nivel, hay que elegirlo antes de asignar
    if (nivelesDisponibles.length > 0 && !taskNivel) return
    if (taskKind === 'text' && !taskTitle.trim()) return
    const examenElegido = isQuiz ? (biblioteca ?? []).find(e => e.id === taskExamenId) : null
    if (isQuiz && !examenElegido) return
    const targetIds = taskTarget === 'all' ? clase.studentIds : taskStudentIds
    if (!targetIds || targetIds.length === 0) return
    setCreatingTask(true)
    setTaskError('')
    try {
      if (isQuiz) {
        await asignarExamen(user.uid, { classId, className: clase.name }, examenElegido, { studentIds: targetIds, dueDate: taskDueDate ? desdeDiaISO(taskDueDate) : null })
      } else await createAssignment(user.uid, classId, clase.name, {
        kind: isCatalog ? 'catalog' : 'text',
        gameId,
        category,
        level,
        title: taskTitle.trim(),
        studentIds: targetIds,
        dueDate: taskDueDate ? desdeDiaISO(taskDueDate) : null,
      })
      setShowForm(false); setMandar(null)
      setTaskKind('game'); setTaskGameId(''); setTaskExamSubject(''); setTaskTema(''); setTaskFormato(''); setTaskNivel('')
      setTaskTitle(''); setTaskExamenId(''); setTaskTarget('all'); setTaskStudentIds([]); setTaskDueDate('')
      await loadAssignments()
    } catch {
      setTaskError(tr({ es: 'No se pudo crear la tarea. Inténtalo de nuevo.', en: 'Could not create the task. Please try again.', ca: 'No s\'ha pogut crear la tasca. Torna-ho a intentar.' }))
    }
    setCreatingTask(false)
  }

  async function handleToggleManual(task, uid, done) {
    try {
      await markManualCompletion(task, uid, done)
      await loadAssignments()
    } catch {
      setTaskError(tr({ es: 'No se pudo actualizar la tarea. Inténtalo de nuevo.', en: 'Could not update the task. Please try again.', ca: 'No s\'ha pogut actualitzar la tasca. Torna-ho a intentar.' }))
    }
  }

  async function handleToggleFalta(task, uid, missed) {
    try {
      await markMissed(task, uid, missed)
      await loadAssignments()
    } catch {
      setTaskError(tr({ es: 'No se pudo actualizar la tarea. Inténtalo de nuevo.', en: 'Could not update the task. Please try again.', ca: 'No s\'ha pogut actualitzar la tasca. Torna-ho a intentar.' }))
    }
  }

  async function handleMarkFaltaBulk(task, uids) {
    try {
      await markMissedBulk(task, uids)
      await loadAssignments()
    } catch {
      setTaskError(tr({ es: 'No se pudo actualizar la tarea. Inténtalo de nuevo.', en: 'Could not update the task. Please try again.', ca: 'No s\'ha pogut actualitzar la tasca. Torna-ho a intentar.' }))
    }
  }

  function toggleTaskStudent(uid) {
    setTaskStudentIds(ids => ids.includes(uid) ? ids.filter(x => x !== uid) : [...ids, uid])
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 min-h-[calc(100vh-4rem)]">
        <p className="text-red-400 text-sm">{error}</p>
        <Link to={localPath('/profesor')} className="text-white/40 hover:text-white/70 text-sm transition-colors">
          ← {tr({ es: 'Mis clases', en: 'My classes', ca: 'Les meves classes' })}
        </Link>
      </div>
    )
  }

  if (user === undefined || loading || !clase) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <p className="text-white/30 text-sm">{tr({ es: 'Cargando…', en: 'Loading…', ca: 'Carregant…' })}</p>
      </div>
    )
  }

  const studentsByUid = Object.fromEntries(students.map(s => [s.uid, s]))
  const totalTasks = assignments.length
  const avgCompletion = totalTasks > 0
    ? Math.round(assignments.reduce((acc, t) => {
        const total = t.studentIds.length || 1
        const done = t.studentIds.filter(uid => t.completions?.[uid]?.done).length
        return acc + done / total
      }, 0) / totalTasks * 100)
    : null
  const totalCoins = students.reduce((a, s) => a + (s.coins || 0), 0)

  // Alumnos reales + fichas sin cuenta, para Aula/Asistencia/Notas: ahí una
  // ficha es "un alumno más" (se sienta, se le pasa lista, se le pone nota).
  // `students` a secas se deja intacto para lo demás — en particular, para
  // asignar Deberes: una ficha no tiene cuenta con la que jugar un juego ni
  // examen, así que no debe poder elegirse como destinataria de una tarea.
  const fichas = clase ? fichasDe(clase).map(comoAlumno) : []
  const alumnosYFichas = [...students, ...fichas]

  return (
    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <Link to={localPath('/profesor')} className="inline-flex items-center gap-1 text-white/40 hover:text-white/70 text-sm mb-4 transition-colors">
        ← {tr({ es: 'Mis clases', en: 'My classes', ca: 'Les meves classes' })}
      </Link>

      {/* Panel sólido: sobre el fondo animado del sitio, esta página necesita
          leerse como un dashboard de datos, no fundirse con la escena. */}
      <div className="rounded-3xl bg-[#141b2e] border border-white/[0.08] shadow-xl shadow-black/30 p-5 sm:p-7">

      <div className="flex items-center justify-between gap-4 flex-wrap mb-5">
        <div className="flex items-center gap-3 min-w-0">
          <span className="shrink-0 w-12 h-12 rounded-2xl bg-teal-500/12 grid place-items-center">
            <Pizarra className="w-7 h-7" />
          </span>
          <h1 className="text-2xl font-black text-white truncate">{clase.name}</h1>
        </div>
        <span className="font-mono text-sm bg-black/30 border border-white/10 rounded-lg px-3 py-1.5 text-teal-300">
          {clase.code}
        </span>
      </div>

      {/* ── RESUMEN ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-8">
        {/* La clase real, no solo quien ha llegado a crearse una cuenta: una
            ficha sin cuenta ocupa un pupitre, se le pasa lista y se le ponen
            notas, así que cuenta como alumno. El desglose va debajo porque el
            profesor sí necesita saber a cuántos les falta vincular la cuenta. */}
        <StatTile Icono={Grupo} fondo="bg-sky-500/12" label={tr({ es: 'Alumnos', en: 'Students', ca: 'Alumnes' })}
          value={alumnosYFichas.length}
          sub={fichas.length > 0
            ? tr({
              es: `${students.length} con cuenta · ${fichas.length} sin cuenta`,
              en: `${students.length} with an account · ${fichas.length} without`,
              ca: `${students.length} amb compte · ${fichas.length} sense compte`,
            })
            : null} />
        <StatTile Icono={Libro} fondo="bg-blue-500/12" label={tr({ es: 'Tareas', en: 'Tasks', ca: 'Tasques' })} value={fallanTareas && !totalTasks ? '—' : totalTasks} />
        <StatTile Icono={Acierto} fondo="bg-green-500/12" label={tr({ es: 'Completado medio', en: 'Avg. completion', ca: 'Completat mitjà' })} value={avgCompletion == null ? '—' : `${avgCompletion}%`} />
        <StatTile Icono={Moneda} fondo="bg-amber-500/12" label={tr({ es: 'Monedas totales', en: 'Total coins', ca: 'Monedes totals' })} value={totalCoins.toLocaleString()} />
      </div>

      <BarraModulos ids={enabledModuleIds(clase)} tab={tab} onTab={setTab} lang={lang} />

      {((fallanTareas && (tab === 'deberes' || tab === 'agenda')) || (fallanRetos && tab === 'deberes')) && (
        <AvisoTareas tr={tr} onReintentar={() => { if (fallanTareas) loadAssignments(); if (fallanRetos) cargarRetos() }} />
      )}

      {tab === 'aula' && (
        <AulaPupitres clase={clase} students={alumnosYFichas} onSave={guardarPlano} lang={lang} tr={tr} />
      )}

      {tab === 'agenda' && (
        <Agenda classId={classId} assignments={assignments}
          etiquetaDeTarea={t => tituloDeTarea(t, lang)} lang={lang} tr={tr} />
      )}

      {tab === 'asistencia' && (
        <Asistencia classId={classId} students={alumnosYFichas} claseName={clase.name} lang={lang} tr={tr} />
      )}

      {tab === 'notas' && (
        <Notas classId={classId} teacherId={user.uid} students={alumnosYFichas} claseName={clase.name} lang={lang} tr={tr} />
      )}

      {tab === 'observaciones' && (
        <Observaciones classId={classId} students={alumnosYFichas} lang={lang} tr={tr} />
      )}

      {tab === 'boletin' && (
        <BoletinFamilias classId={classId} claseName={clase.name} students={alumnosYFichas} lang={lang} tr={tr} />
      )}

      {tab === 'ajustes' && (
        <AjustesModulos clase={clase} onSave={guardarModulos} lang={lang} tr={tr} />
      )}

      {/* ── DEBERES ── */}
      {tab === 'deberes' && (
      <section className="mb-8">
        <div className="flex items-center justify-between gap-3 mb-3">
          <h2 className="font-black text-white text-[15px] uppercase tracking-wide text-white/50">{tr({ es: 'Actividades', en: 'Activities', ca: 'Activitats' })}</h2>
          <button type="button" onClick={() => { setMandar(m => (m ? null : 'menu')); setShowForm(false) }}
            className="text-sm font-black px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white transition-colors">
            {mandar ? tr({ es: 'Cancelar', en: 'Cancel', ca: 'Cancel·lar' }) : `＋ ${tr({ es: 'Mandar a la clase', en: 'Send to the class', ca: 'Enviar a la classe' })}`}
          </button>
        </div>

        {/* Qué mandar: cuatro opciones y nada más. El profe no tiene que pensar
            en cuentas: un juego o test se manda con código y quien tiene cuenta
            en la clase entra solo; los demás, con su nombre. */}
        {mandar === 'menu' && (
          <div className="grid gap-2 sm:grid-cols-2 mb-4">
            {[
              ['directo', '📺', { es: 'Jugar ahora en la pizarra', en: 'Play now on the board', ca: 'Jugar ara a la pissarra' }, { es: 'Un juego o test en directo: cada uno responde en su móvil.', en: 'A game or quiz live: everyone answers on their phone.', ca: 'Un joc o test en directe: cadascú respon al mòbil.' }],
              ['casa', '🏠', { es: 'Para casa: un juego o test', en: 'For home: a game or quiz', ca: 'Per a casa: un joc o test' }, { es: 'Con fecha de entrega; ves la nota de cada uno.', en: 'With a due date; you see everyone’s mark.', ca: 'Amb data de lliurament; veus la nota de cadascú.' }],
              ['quiz', '📝', { es: 'Un examen tuyo', en: 'One of your exams', ca: 'Un examen teu' }, { es: 'De tu biblioteca, con corrección.', en: 'From your library, with marking.', ca: 'De la teva biblioteca, amb correcció.' }],
              ['text', '📄', { es: 'Una tarea de fuera', en: 'An outside task', ca: 'Una tasca de fora' }, { es: 'El libro, una ficha… la marcas tú.', en: 'The textbook, a worksheet… you tick it off.', ca: 'El llibre, una fitxa… la marques tu.' }],
            ].map(([id, emoji, titulo, desc]) => (
              <button key={id} type="button" onClick={() => {
                if (id === 'quiz' || id === 'text') {
                  setTaskKind(id); setShowForm(true); setMandar(id)
                  if (id === 'quiz' && biblioteca === null) listarExamenes(user.uid).then(setBiblioteca).catch(() => setBiblioteca([]))
                } else setMandar(id)
              }} className="text-left rounded-2xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] hover:border-teal-400/50 p-4 transition-colors">
                <span className="block text-white font-black">{emoji} {tr(titulo)}</span>
                <span className="block text-white/50 text-xs mt-1">{tr(desc)}</span>
              </button>
            ))}
            <details className="sm:col-span-2 rounded-xl bg-white/[0.03] px-3 py-2">
              <summary className="cursor-pointer text-white/50 text-xs font-bold">▶ {tr({ es: '¿Cómo funciona en directo? Míralo en 30 segundos', en: 'How does live mode work? See it in 30 seconds', ca: 'Com funciona en directe? Mira-ho en 30 segons' })}</summary>
              <div className="mt-3 max-w-2xl mx-auto"><VideoRetos /></div>
            </details>
          </div>
        )}
        {(mandar === 'directo' || mandar === 'casa') && (
          <div className="rounded-2xl bg-white/5 border border-white/10 p-4 mb-4">
            <p className="text-white font-black mb-3">{mandar === 'directo' ? `📺 ${tr({ es: 'Jugar ahora en la pizarra', en: 'Play now on the board', ca: 'Jugar ara a la pissarra' })}` : `🏠 ${tr({ es: 'Para casa', en: 'For home', ca: 'Per a casa' })}`}</p>
            <CrearReto uid={user.uid} classId={classId} nombreClase={clase.name} modoFijo={mandar === 'directo' ? 'directo' : 'deberes'} />
          </div>
        )}

        {showForm && (
          <form onSubmit={handleCreateTask} className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-4 space-y-3">
            <p className="text-white font-black">{taskKind === 'quiz' ? `📝 ${tr({ es: 'Un examen tuyo', en: 'One of your exams', ca: 'Un examen teu' })}` : `📄 ${tr({ es: 'Una tarea de fuera', en: 'An outside task', ca: 'Una tasca de fora' })}`}</p>
            <div className="hidden">
              <button type="button" onClick={() => setTaskKind('game')}
                className={`flex-1 text-xs font-bold py-2 rounded-lg border transition-colors ${taskKind === 'game' ? 'bg-teal-600 border-teal-600 text-white' : 'border-white/10 text-white/50'}`}>
                {tr({ es: 'Juego', en: 'Game', ca: 'Joc' })}
              </button>
              <button type="button" onClick={() => setTaskKind('exam')}
                className={`flex-1 text-xs font-bold py-2 rounded-lg border transition-colors ${taskKind === 'exam' ? 'bg-teal-600 border-teal-600 text-white' : 'border-white/10 text-white/50'}`}>
                {tr({ es: 'Examen', en: 'Exam', ca: 'Examen' })}
              </button>
              <button type="button" onClick={() => setTaskKind('text')}
                className={`flex-1 text-xs font-bold py-2 rounded-lg border transition-colors ${taskKind === 'text' ? 'bg-teal-600 border-teal-600 text-white' : 'border-white/10 text-white/50'}`}>
                {tr({ es: 'Texto libre', en: 'Text task', ca: 'Text lliure' })}
              </button>
              <button type="button" onClick={() => { setTaskKind('quiz'); if (biblioteca === null) listarExamenes(user.uid).then(setBiblioteca).catch(() => setBiblioteca([])) }}
                className={`flex-1 text-xs font-bold py-2 rounded-lg border transition-colors ${taskKind === 'quiz' ? 'bg-teal-600 border-teal-600 text-white' : 'border-white/10 text-white/50'}`}>
                {tr({ es: 'Examen propio', en: 'Your own exam', ca: 'Examen propi' })}
              </button>
            </div>

            {taskKind === 'game' && (
              <select value={taskGameId} onChange={e => setTaskGameId(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-teal-500 transition-colors">
                <option value="" className="bg-[#0d0d1a]">{tr({ es: '-- Elige un juego --', en: '-- Pick a game --', ca: '-- Tria un joc --' })}</option>
                {SUBJECTS.filter(s => s.gameIds.some(id => GAMES[id])).map(subj => (
                  <optgroup key={subj.id} label={subj.label[lang] || subj.label.es} className="bg-[#0d0d1a]">
                    {subj.gameIds.filter(id => GAMES[id]).map(id => (
                      <option key={id} value={id} className="bg-[#0d0d1a]">{GAMES[id].emoji} {GAMES[id].label[lang] || GAMES[id].label.es}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            )}

            {taskKind === 'exam' && (
              <div className="space-y-2">
                <select value={taskExamSubject} onChange={e => { setTaskExamSubject(e.target.value); setTaskTema(''); setTaskFormato(''); setTaskNivel('') }}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-teal-500 transition-colors">
                  <option value="" className="bg-[#0d0d1a]">{tr({ es: '-- Elige materia --', en: '-- Pick a subject --', ca: '-- Tria materia --' })}</option>
                  {SUBJECTS.filter(s => hasTopics(s.id) || s.examIds.some(id => EXAMS[id] && !EXAMS[id].retired)).map(subj => (
                    <option key={subj.id} value={subj.id} className="bg-[#0d0d1a]">{subj.emoji} {subj.label[lang] || subj.label.es}</option>
                  ))}
                </select>

                {taskExamSubject && hasTopics(taskExamSubject) && (
                  <select value={taskTema} onChange={e => { setTaskTema(e.target.value); setTaskFormato(''); setTaskNivel('') }}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-teal-500 transition-colors">
                    <option value="" className="bg-[#0d0d1a]">{tr({ es: '-- Elige tema --', en: '-- Pick a topic --', ca: '-- Tria tema --' })}</option>
                    {topicIds(taskExamSubject).map(temaId => {
                      const subj = SUBJECTS.find(s => s.id === taskExamSubject)
                      const lbl = subj?.examLabels[temaId]
                      return <option key={temaId} value={temaId} className="bg-[#0d0d1a]">{lbl?.[lang] || lbl?.es || temaId}</option>
                    })}
                    {SUBJECTS.find(s => s.id === taskExamSubject)?.examIds.some(id =>
                      EXAMS[id] && !EXAMS[id].retired && !examsCoveredByTopics(taskExamSubject).has(id)) && (
                      <option value="__general__" className="bg-[#0d0d1a]">{tr({ es: 'Examen general (sin tema)', en: 'General exam (no topic)', ca: 'Examen general (sense tema)' })}</option>
                    )}
                  </select>
                )}

                {/* Formato = mecánica. Solo los disponibles para ese tema. */}
                {taskExamSubject && hasTopics(taskExamSubject) && taskTema && taskTema !== '__general__' && (
                  <select value={taskFormato} onChange={e => { setTaskFormato(e.target.value); setTaskNivel('') }}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-teal-500 transition-colors">
                    <option value="" className="bg-[#0d0d1a]">{tr({ es: '-- Elige formato --', en: '-- Pick a format --', ca: '-- Tria format --' })}</option>
                    {topicFormats(taskExamSubject, taskTema).map(f => (
                      <option key={f.id} value={f.id} className="bg-[#0d0d1a]">{f.emoji} {f.label[lang] || f.label.es}</option>
                    ))}
                  </select>
                )}

                {/* Nivel: solo si el formato elegido lo usa, y solo los que tiene */}
                {nivelesDisponibles.length > 0 && (
                  <select value={taskNivel} onChange={e => setTaskNivel(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-teal-500 transition-colors">
                    <option value="" className="bg-[#0d0d1a]">{tr({ es: '-- Elige nivel --', en: '-- Pick a level --', ca: '-- Tria nivell --' })}</option>
                    {nivelesDisponibles.map(id => (
                      <option key={id} value={id} className="bg-[#0d0d1a]">{LEVELS[id].emoji} {LEVELS[id].label[lang] || LEVELS[id].label.es}</option>
                    ))}
                  </select>
                )}

                {taskExamSubject && (!hasTopics(taskExamSubject) || taskTema === '__general__') && (
                  <select value={taskFormato} onChange={e => setTaskFormato(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-teal-500 transition-colors">
                    <option value="" className="bg-[#0d0d1a]">{tr({ es: '-- Elige examen --', en: '-- Pick an exam --', ca: '-- Tria examen --' })}</option>
                    {(() => {
                      // Agrupación estándar: exámenes de la misma familia (ver
                      // examGroupLabel en exams.js) bajo un optgroup; sueltos primero.
                      // Se omiten los ya cubiertos por algún tema: se asignan
                      // por la vía tema→formato, no dos veces.
                      const cubiertos = examsCoveredByTopics(taskExamSubject)
                      const ids = SUBJECTS.find(s => s.id === taskExamSubject)?.examIds
                        .filter(id => EXAMS[id] && !EXAMS[id].retired && !cubiertos.has(id)) || []
                      const groups = new Map()
                      for (const id of ids) {
                        const g = examGroupLabel(id, lang) || ''
                        if (!groups.has(g)) groups.set(g, [])
                        groups.get(g).push(id)
                      }
                      const opt = id => (
                        <option key={id} value={id} className="bg-[#0d0d1a]">{EXAMS[id].emoji} {EXAMS[id].label[lang] || EXAMS[id].label.es}</option>
                      )
                      return [
                        ...(groups.get('') || []).map(opt),
                        ...[...groups.entries()].filter(([g]) => g !== '').map(([g, gIds]) => (
                          <optgroup key={g} label={g} className="bg-[#0d0d1a]">{gIds.map(opt)}</optgroup>
                        )),
                      ]
                    })()}
                  </select>
                )}
              </div>
            )}

            {taskKind === 'text' && (
              <input type="text" value={taskTitle} onChange={e => setTaskTitle(e.target.value)}
                placeholder={tr({ es: 'Ej. Traer el libro de texto', en: 'E.g. Bring the textbook', ca: 'Ex. Portar el llibre de text' })}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-teal-500 transition-colors" />
            )}

            {taskKind === 'quiz' && (
              <div className="space-y-2">
                <select value={taskExamenId} onChange={e => setTaskExamenId(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-teal-500 transition-colors">
                  <option value="" className="bg-[#0d0d1a]">{biblioteca === null ? '…' : tr({ es: '-- Elige un examen de tu biblioteca --', en: '-- Pick an exam from your library --', ca: '-- Tria un examen de la teva biblioteca --' })}</option>
                  {(biblioteca ?? []).map(e => (
                    <option key={e.id} value={e.id} className="bg-[#0d0d1a]">{e.titulo}{e.cursoEscolar ? ` · ${e.cursoEscolar}` : ''} · {e.preguntas.length} {tr({ es: 'preg.', en: 'q.', ca: 'preg.' })} · {puntosTotales(e.preguntas)} pt</option>
                  ))}
                </select>
                <p className="text-white/40 text-[12px]">
                  {tr({ es: 'Los exámenes se crean y se guardan en ', en: 'Exams are created and kept in ', ca: 'Els exàmens es creen i es desen a ' })}
                  <Link to={localPath('/profesor?tab=examenes')} className="text-teal-400 font-bold hover:underline">{tr({ es: 'Mis exámenes', en: 'My exams', ca: 'Els meus exàmens' })}</Link>
                  {tr({ es: ': test, numéricas, desarrollo, con imágenes y dibujos.', en: ': multiple choice, numeric, open questions, with images and drawings.', ca: ': test, numèriques, desenvolupament, amb imatges i dibuixos.' })}
                  {' '}<Link to={localPath('/profesor/examenes/nuevo')} className="text-teal-400 font-bold hover:underline">+ {tr({ es: 'Crear uno nuevo', en: 'Create a new one', ca: 'Crear-ne un de nou' })}</Link>
                </p>
              </div>
            )}

            <div className="flex gap-2">
              <button type="button" onClick={() => setTaskTarget('all')}
                className={`flex-1 text-xs font-bold py-2 rounded-lg border transition-colors ${taskTarget === 'all' ? 'bg-violet-600 border-violet-600 text-white' : 'border-white/10 text-white/50'}`}>
                {tr({ es: 'Toda la clase', en: 'Whole class', ca: 'Tota la classe' })}
              </button>
              <button type="button" onClick={() => setTaskTarget('some')}
                className={`flex-1 text-xs font-bold py-2 rounded-lg border transition-colors ${taskTarget === 'some' ? 'bg-violet-600 border-violet-600 text-white' : 'border-white/10 text-white/50'}`}>
                {tr({ es: 'Alumnos concretos', en: 'Specific students', ca: 'Alumnes concrets' })}
              </button>
            </div>

            {taskTarget === 'some' && (
              <div className="flex flex-wrap gap-2">
                {students.map(s => (
                  <button key={s.uid} type="button" onClick={() => toggleTaskStudent(s.uid)}
                    className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg border transition-colors ${
                      taskStudentIds.includes(s.uid) ? 'bg-violet-600/30 border-violet-500/50 text-white' : 'border-white/10 text-white/50'
                    }`}>
                    {s.name}
                  </button>
                ))}
              </div>
            )}

            <input type="date" value={taskDueDate} onChange={e => setTaskDueDate(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-teal-500 transition-colors" />

            {taskError && <p className="text-red-400 text-xs">{taskError}</p>}

            <button type="submit" disabled={creatingTask}
              className="w-full py-2.5 bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white font-bold text-sm rounded-xl transition-colors">
              {creatingTask ? tr({ es: 'Creando…', en: 'Creating…', ca: 'Creant…' }) : tr({ es: 'Asignar', en: 'Assign', ca: 'Assignar' })}
            </button>
          </form>
        )}

        {/* Todo lo mandado a la clase, en una lista: los retos (directo / para
            casa) y las tareas de siempre, de lo más nuevo a lo más viejo */}
        {(() => {
          const ms = x => x?.toMillis?.() ?? 0
          const items = [
            ...(retosClase ?? []).map(r => ({ key: `r-${r.codigo}`, t: ms(r.createdAt), r })),
            ...assignments.map(a => ({ key: `a-${a.id}`, t: ms(a.createdAt), a })),
          ].sort((x, y) => y.t - x.t)
          // «No has mandado nada» solo se dice cuando se ha podido leer todo
          if (!items.length) return fallanTareas || fallanRetos || !retosClase ? null : <p className="text-white/30 text-sm">{tr({ es: 'Todavía no has mandado nada a esta clase. Empieza con «＋ Mandar a la clase».', en: 'You haven’t sent anything to this class yet. Start with “＋ Send to the class”.', ca: 'Encara no has enviat res a aquesta classe. Comença amb «＋ Enviar a la classe».' })}</p>
          return (
            <div className="space-y-2">
              {items.map(it => (it.r ? <FilaReto key={it.key} r={it.r} /> : (
                <TaskCard key={it.key} task={it.a} studentsByUid={studentsByUid} lang={lang} tr={tr}
                  onToggleManual={handleToggleManual} onToggleFalta={handleToggleFalta} onMarkFaltaBulk={handleMarkFaltaBulk}
                  onCorregir={abrirCorreccion} />
              )))}
            </div>
          )
        })()}
        {corrigiendo && (() => {
          const t = assignments.find(a => a.id === corrigiendo.taskId)
          if (!t || !completas[t.id]) return null
          const entregados = t.studentIds.filter(uid => t.completions?.[uid]?.done)
          return (
            <CorregirExamen task={t} preguntas={completas[t.id]} alumnos={entregados} inicial={corrigiendo.uid}
              nombreDe={uid => studentsByUid[uid]?.name || uid}
              onCerrar={() => setCorrigiendo(null)}
              onGuardado={(uid, entrada) => setAssignments(as => as.map(a => (a.id === t.id ? { ...a, completions: { ...a.completions, [uid]: entrada } } : a)))} />
          )
        })()}
      </section>
      )}

      {/* ── ALUMNOS ── */}
      {tab === 'alumnos' && (
      <section>
        <h2 className="font-black text-[15px] uppercase tracking-wide text-white/50 mb-3">{tr({ es: 'Alumnos', en: 'Students', ca: 'Alumnes' })}</h2>

        {students.length === 0 ? (
          <p className="text-white/30 text-sm">
            {tr({
              es: 'Todavía no se ha unido ningún alumno. Comparte el código de arriba.',
              en: 'No students have joined yet. Share the code above.',
              ca: 'Encara no s\'hi ha unit cap alumne. Comparteix el codi de dalt.',
            })}
          </p>
        ) : (
          <div className="border border-white/[0.08] rounded-xl overflow-hidden bg-white/[0.03]">
            <div className="hidden sm:grid grid-cols-[1.6fr_1fr_1fr_1fr_1fr] gap-3 px-4 py-2 bg-white/[0.04] text-[10.5px] uppercase tracking-wider font-bold text-white/35 items-center">
              <span>{tr({ es: 'Alumno', en: 'Student', ca: 'Alumne' })}</span>
              <span className="flex justify-end" title={tr({ es: 'Monedas', en: 'Coins', ca: 'Monedes' })}><Moneda className="w-4 h-4" /></span>
              <span className="flex justify-end" title={tr({ es: 'Racha', en: 'Streak', ca: 'Ratxa' })}><Racha className="w-4 h-4" /></span>
              <span className="flex justify-end" title={tr({ es: 'Tiempo', en: 'Time', ca: 'Temps' })}><Reloj className="w-4 h-4" /></span>
              <span className="flex justify-end" title={tr({ es: 'Exámenes', en: 'Exams', ca: 'Exàmens' })}><Lista className="w-4 h-4" /></span>
            </div>
            {students.map((s, i) => {
              const isOpen = expandedStudent === s.uid
              return (
                <div key={s.uid} className={i > 0 ? 'border-t border-white/5' : ''}>
                  <button type="button" onClick={() => setExpandedStudent(isOpen ? null : s.uid)}
                    className="w-full grid grid-cols-[1.6fr_1fr_1fr] sm:grid-cols-[1.6fr_1fr_1fr_1fr_1fr] gap-2 sm:gap-3 px-4 py-3 items-center text-left hover:bg-white/5 transition-colors">
                    <span className="text-white font-semibold text-[13.5px] truncate">{s.name}</span>
                    <span className="flex items-center justify-end gap-1 text-white/60 text-[13px] tabular-nums"><Moneda className="w-3.5 h-3.5 sm:hidden" />{s.coins}</span>
                    <span className="flex items-center justify-end gap-1 text-white/60 text-[13px] tabular-nums"><Racha className="w-3.5 h-3.5 sm:hidden" />{s.streak}</span>
                    <span className="text-white/60 text-[13px] tabular-nums text-right hidden sm:block">{formatTime(s.totalTime)}</span>
                    <span className="text-white/60 text-[13px] tabular-nums text-right hidden sm:block">{s.examsTaken || 0}</span>
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-3">
                      <StudentSubjects subjectEntries={s.subjectEntries} lang={lang} tr={tr} />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}

        {/* Google no deja entrar en otras webs a las cuentas de centro de menores
            de 18 si el centro no las ha permitido (support.google.com/a/answer/13288950) */}
        <details className="mt-3 rounded-xl bg-white/[0.03] border border-white/10 px-4 py-2.5 text-[13px] text-white/65">
          <summary className="cursor-pointer font-bold text-white/80 select-none">{tr({ es: '¿Google no les deja entrar con la cuenta del centro?', en: 'Won’t Google let them in with their school account?', ca: 'Google no els deixa entrar amb el compte del centre?' })}</summary>
          <p className="mt-2 leading-relaxed">{tr({
            es: 'Es lo normal con menores de 18 años: Google bloquea las webs que el centro no ha permitido. Quien administra Google en el centro puede permitir Tuthor en la consola de administración, en «Aplicaciones pendientes de revisión», donde aparece cuando un alumno lo pide. Basta con «Con acceso restringido»: solo usamos el nombre, el correo y la foto.',
            en: 'That’s normal for under-18s: Google blocks any website the school hasn’t allowed. Whoever manages Google at your school can allow Tuthor in the Admin console, under “Apps pending review”, where it appears once a student asks for it. “Limited” access is enough: we only use the name, email and photo.',
            ca: 'És el normal amb menors de 18 anys: Google bloqueja els webs que el centre no ha permès. Qui administra Google al centre pot permetre Tuthor a la consola d’administració, a «Aplicacions pendents de revisió», on apareix quan un alumne ho demana. N’hi ha prou amb l’accés restringit: només fem servir el nom, el correu i la foto.',
          })}</p>
          <p className="mt-1.5 mb-1 leading-relaxed">{tr({
            es: 'Mientras tanto, los juegos y tests con código no piden cuenta: entran con su nombre.',
            en: 'In the meantime, games and quizzes with a code don’t need an account: they join with their name.',
            ca: 'Mentrestant, els jocs i tests amb codi no demanen compte: hi entren amb el seu nom.',
          })}</p>
        </details>

        {/* ── Fichas sin cuenta ──────────────────────────────────────────── */}
        <div className="mt-6">
          <h3 className="font-black text-[13px] uppercase tracking-wide text-white/40 mb-1">
            {tr({ es: 'Alumnos sin cuenta', en: 'Students without an account', ca: 'Alumnes sense compte' })}
          </h3>
          <p className="text-white/25 text-[11.5px] mb-3">
            {tr({
              es: 'Para quien todavía no tiene cuenta de Tuthor. Aparece ya en el aula, la asistencia y las notas. Cuando se registre y se una con el código de la clase, aparecerá en "Alumnos" y podrás vincular aquí su cuenta real: eres tú quien decide el emparejamiento, nunca el alumno.',
              en: 'For anyone who does not have a Tuthor account yet. They already show up in the classroom, attendance and grades. Once they register and join with the class code, they will appear under "Students" and you can link their real account here: you decide the match, never the student.',
              ca: 'Per a qui encara no té compte de Tuthor. Ja apareix a l\'aula, l\'assistència i les notes. Quan es registri i s\'uneixi amb el codi, apareixerà a "Alumnes" i podràs vincular aquí el seu compte real: tu decideixes l\'aparellament, mai l\'alumne.',
            })}
          </p>

          {errorFicha && <p className="text-red-400 text-[12.5px] mb-2">{errorFicha}</p>}

          {fichas.length > 0 && (
            <div className="border border-white/10 rounded-xl overflow-hidden bg-white/[0.02] mb-3 divide-y divide-white/5">
              {fichas.map(f => (
                <div key={f.uid} className="flex items-center gap-2 px-3 py-2">
                  <span className="flex-1 min-w-0 text-white/70 text-[12.5px] font-semibold truncate">{f.name}</span>
                  {students.length > 0 ? (
                    <select value="" disabled={vinculando === f.uid}
                      onChange={e => { if (e.target.value) vincularFicha(f.uid, e.target.value) }}
                      className="shrink-0 max-w-[160px] rounded-lg border border-white/10 bg-black/30 px-2 py-1.5 text-[12px] text-white/70 outline-none focus:border-teal-500 transition-colors disabled:opacity-40">
                      <option value="" className="bg-[#0d0d1a]">
                        {vinculando === f.uid
                          ? tr({ es: 'Vinculando…', en: 'Linking…', ca: 'Vinculant…' })
                          : tr({ es: 'Vincular con…', en: 'Link to…', ca: 'Vincular amb…' })}
                      </option>
                      {students.map(s => (
                        <option key={s.uid} value={s.uid} className="bg-[#0d0d1a]">{s.name}</option>
                      ))}
                    </select>
                  ) : (
                    <span className="shrink-0 text-white/25 text-[11px]">
                      {tr({ es: 'sin alumnos aún', en: 'no students yet', ca: 'sense alumnes encara' })}
                    </span>
                  )}
                  <button type="button" onClick={() => quitarFicha(f.uid)} disabled={vinculando === f.uid}
                    title={tr({ es: 'Quitar ficha', en: 'Remove placeholder', ca: 'Treure fitxa' })}
                    className="shrink-0 text-white/25 hover:text-red-400 disabled:opacity-30 px-1 transition-colors">✕</button>
                </div>
              ))}
            </div>
          )}

          <form onSubmit={anadirFicha} className="flex items-center gap-2">
            <input value={nuevaFicha} onChange={e => setNuevaFicha(e.target.value)} maxLength={80}
              placeholder={tr({ es: 'Nombre del alumno', en: "Student's name", ca: "Nom de l'alumne" })}
              className="flex-1 max-w-xs bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-white text-[13px] placeholder:text-white/25 focus:outline-none focus:ring-1 focus:ring-teal-400" />
            <button type="submit" disabled={creandoFicha || !nuevaFicha.trim()}
              className="shrink-0 text-[12.5px] font-bold px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 disabled:opacity-30 text-white transition-colors">
              + {tr({ es: 'Sin cuenta', en: 'No account', ca: 'Sense compte' })}
            </button>
          </form>
        </div>
      </section>
      )}

      </div>
    </div>
  )
}

