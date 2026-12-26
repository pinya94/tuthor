// A qué página lleva cada combinación materia → tema → formato (→ nivel). Los
// exámenes que sirven para varios temas llevan el suyo en la dirección
// (temaEnDireccion.js); los juegos lo reciben en location.state.
//
// La usa ExamenTema.jsx, la página puente de las tareas de clase y del temario.
// Está aparte para que un test recorra TODAS las combinaciones: hasta diciembre
// de 2026, la tarea «¿Por Qué Pasó?» abría la Línea del Tiempo y la de «Examen de
// práctica», el índice de Matemáticas. El alumno no podía completarlas.
import { examRoute } from './exams'
import { GAMES } from './games'
import { nivelPedido, topicTask, resolveFormat } from './topicCatalog'
import { conTema } from './temaEnDireccion'

// { ruta, state }, o null si la combinación no lleva a ningún sitio. Sin `state`,
// la dirección lo dice todo: se puede copiar y abrir en otro sitio.
export function destinoDeTema(materia, tema, formato, { nivel: pedido } = {}) {
  const nivel = nivelPedido(materia, tema, formato, pedido)

  // 1. Las páginas que esperan el tema a su manera. Van PRIMERO: varias
  //    tienen además una ruta en los registros, y las reglas de abajo las
  //    llevarían allí sin decirles qué tema es.
  const propio = {
    matematicas: {
      'examen-practica': () => [conTema(`/estudiar/matematicas/${tema}/examen`, null, nivel)],
      numpath: () => [conTema('/juegos/numpath', tema, nivel)],
      // MatematicasPractica: con el nivel, es el examen (guarda `${tema}-${nivel}`)
      acercate: () => [conTema(`/estudiar/matematicas/${tema}/jugar`, null, nivel)],
    },
    historia: {
      'quien-es-quien': () => ['/juegos/quien-es-quien', { pool: tema }],
      portadas: () => [conTema('/examen/portadas', tema)],
      'juego-fechas': () => [conTema('/examen/historia', tema, nivel)],
      'linea-temporal': () => [conTema('/examen/linea-temporal', tema, nivel)],
    },
  }[materia]?.[formato]
  if (propio) { const [ruta, state] = propio(); return { ruta, state } }

  const fmt = resolveFormat(materia, tema, formato)
  const gameId = fmt && topicTask(materia, tema, formato)?.gameId

  // 2. Materias basadas en exámenes: la combinación ES un examen del registro,
  //    con su propia ruta. Los compartidos entre temas llevan cuál les toca.
  const examen = gameId && examRoute(gameId)
  if (examen) return { ruta: fmt.compartido ? conTema(examen, tema) : examen }

  // 3. Formatos que son un juego: a su página, con el tema. Un juego nuevo que
  //    declare su formato en el catálogo y lea location.state.tema no necesita
  //    tocar este fichero.
  const juego = gameId && GAMES[gameId]
  return juego ? { ruta: juego.route, state: { tema } } : null
}
