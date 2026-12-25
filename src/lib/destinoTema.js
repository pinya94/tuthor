// A qué página lleva cada combinación materia → tema → formato (→ nivel) y con
// qué location.state, que es como cada página de destino recibe su tema.
//
// La usa ExamenTema.jsx, la página puente de las tareas de clase y del temario.
// Está aparte para que un test recorra TODAS las combinaciones: hasta diciembre
// de 2026, la tarea «¿Por Qué Pasó?» abría la Línea del Tiempo y la de «Examen de
// práctica», el índice de Matemáticas. El alumno no podía completarlas.
import { EXAMENES_HISTORIA } from '../data/historiaEvents'
import { MODOS } from './mathEngine'
import { examRoute } from './exams'
import { GAMES } from './games'
import { SUBJECTS } from './statsAggregation'
import { defaultLevel, formatLevels, topicTask, resolveFormat } from './topicCatalog'

// null si la combinación no lleva a ningún sitio.
export function destinoDeTema(materia, tema, formato, { nivel: pedido, lang = 'es' } = {}) {
  // El nivel pedido solo vale si el formato lo admite para ese tema.
  const nivel = formatLevels(materia, tema, formato).includes(pedido) ? pedido : defaultLevel(materia, tema, formato)

  // 1. Las páginas que esperan el tema con otro nombre. Van PRIMERO: varias
  //    tienen además una ruta en los registros, y las reglas de abajo las
  //    llevarían allí sin decirles qué tema es.
  const propio = {
    matematicas: {
      'examen-practica': () => [`/estudiar/matematicas/${tema}/examen`, { nivel }],
      numpath: () => ['/juegos/numpath', { modoExamen: true, ops: MODOS[tema]?.ops, nivel }],
      // MatematicasPractica en modo examen (guarda `${tema}-${nivel}`)
      acercate: () => [`/estudiar/matematicas/${tema}/jugar`, { nivel, modoExamen: true }],
    },
    historia: {
      'quien-es-quien': () => ['/juegos/quien-es-quien', { pool: tema }],
      portadas: () => ['/examen/portadas', { categoria: tema }],
      'juego-fechas': () => ['/examen/historia', { examen: EXAMENES_HISTORIA.find(ex => ex.id === tema) || EXAMENES_HISTORIA[0], nivel }],
      'linea-temporal': () => ['/examen/linea-temporal', { categoria: tema, nivel }],
    },
  }[materia]?.[formato]
  if (propio) { const [ruta, state] = propio(); return { ruta, state } }

  const fmt = resolveFormat(materia, tema, formato)
  const gameId = fmt && topicTask(materia, tema, formato)?.gameId

  // 2. Materias basadas en exámenes: la combinación ES un examen del registro,
  //    con su propia ruta. Los compartidos entre temas reciben cuál les toca.
  const examen = gameId && examRoute(gameId)
  if (examen) {
    const nombre = SUBJECTS.find(s => s.id === materia)?.examLabels[tema]
    return { ruta: examen, state: fmt.stateKey ? { [fmt.stateKey]: tema, titulo: nombre?.[lang] || nombre?.es || tema } : {} }
  }

  // 3. Formatos que son un juego: a su página, con el tema. Un juego nuevo que
  //    declare su formato en el catálogo y lea location.state.tema no necesita
  //    tocar este fichero.
  const juego = gameId && GAMES[gameId]
  return juego ? { ruta: juego.route, state: { tema } } : null
}
