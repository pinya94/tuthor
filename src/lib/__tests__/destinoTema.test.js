// A dónde lleva cada tarea que un profesor puede mandar por tema (y cada
// actividad del temario, que usa los mismos enlaces). Si lleva a la página que no
// es, el alumno hace otra cosa y la tarea se queda pendiente para siempre.
import { describe, it, expect } from 'vitest'
import { destinoDeTema } from '../destinoTema'
import { TOPIC_CATALOG, topicIds, topicFormats, topicTask, topicRoute, formatLevels, temaPedido } from '../topicCatalog'
import { GAMES } from '../games'
import { examRoute } from '../exams'

// La página que guarda cada gameId. Todas salen de los registros menos estas cuatro.
const paginaDe = (gameId, tema) => ({
  matematicas: `/estudiar/matematicas/${tema}/jugar`,
  'matematicas-examen': `/estudiar/matematicas/${tema}/examen`,
  'linea-temporal': '/examen/linea-temporal',
  'juego-fechas': '/examen/historia',
}[gameId] ?? GAMES[gameId]?.route ?? examRoute(gameId))

const combinaciones = Object.keys(TOPIC_CATALOG).flatMap(materia => topicIds(materia).flatMap(tema =>
  topicFormats(materia, tema).flatMap(({ id: formato }) => {
    const niveles = formatLevels(materia, tema, formato)
    return (niveles.length ? niveles : [null]).map(nivel => ({ materia, tema, formato, nivel, gameId: topicTask(materia, tema, formato, nivel).gameId }))
  })))

describe('destinoDeTema', () => {
  it('cada combinación lleva a la página que hace esa tarea, y con su nivel', () => {
    expect(combinaciones.length).toBeGreaterThan(400)
    for (const { materia, tema, formato, nivel, gameId } of combinaciones) {
      const donde = topicRoute(materia, tema, formato, nivel), d = destinoDeTema(materia, tema, formato, { nivel })
      const [pagina, pide] = d?.ruta.split('?') ?? []
      expect(pagina, donde).toBe(paginaDe(gameId, tema))
      if (nivel) expect(new URLSearchParams(pide).get('nivel'), donde).toBe(nivel)
    }
  })

  // El enlace que copia el profe es la dirección de la página: si el tema no va
  // ahí, a la clase le llega otro examen (31 de los 33 de Historia, dic-2026).
  it('las páginas que sirven para varios temas reciben el suyo; los exámenes, en la dirección', () => {
    // Un examen propio (su category es él mismo) es el mismo en todos sus temas
    const destinos = combinaciones.filter(c => topicTask(c.materia, c.tema, c.formato, c.nivel).category !== c.gameId)
      .map(c => ({ ...c, ...destinoDeTema(c.materia, c.tema, c.formato, c) }))
    const temasDe = {}
    for (const { ruta, tema } of destinos) (temasDe[ruta.split('?')[0]] ??= new Set()).add(tema)
    const deVarios = destinos.filter(d => temasDe[d.ruta.split('?')[0]].size > 1)
    for (const { materia, tema, formato, nivel, ruta, state } of deVarios) {
      const donde = `${materia}/${tema}/${formato}`
      if (state) expect(Object.values(state), donde).toContain(tema) // un juego
      else expect(temaPedido(ruta.split('?')[1], materia, formato), donde).toEqual({ tema, nivel })
    }
    const examenes = new Set(deVarios.filter(d => !d.state).map(d => d.ruta.split('?')[0]))
    expect([...examenes].sort()).toEqual(['/examen/coordenadas-test', '/examen/geografia', '/examen/geomapa', '/examen/historia', '/examen/linea-temporal', '/examen/portadas', '/juegos/numpath'])
  })

  it('lo que no existe no lleva a ningún sitio', () => {
    expect(destinoDeTema('lengua', 'no-existe', 'test')).toBe(null)
    expect(destinoDeTema('historia', 'roma', 'no-existe')).toBe(null)
  })
})
