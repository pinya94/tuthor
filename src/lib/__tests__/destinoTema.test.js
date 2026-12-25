// A dónde lleva cada tarea que un profesor puede mandar por tema (y cada
// actividad del temario, que usa los mismos enlaces). Si lleva a la página que no
// es, el alumno hace otra cosa y la tarea se queda pendiente para siempre.
import { describe, it, expect } from 'vitest'
import { destinoDeTema } from '../destinoTema'
import { TOPIC_CATALOG, topicIds, topicFormats, topicTask, topicRoute, formatLevels } from '../topicCatalog'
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
      expect(d?.ruta, donde).toBe(paginaDe(gameId, tema))
      if (nivel) expect(d.state.nivel, donde).toBe(nivel)
    }
  })

  it('las páginas que sirven para varios temas reciben el suyo', () => {
    const temaQueRecibe = { portadas: 'categoria', 'linea-temporal': 'categoria', 'quien-es-quien': 'pool', 'por-que-paso': 'tema', pistas: 'region' }
    for (const { materia, tema, formato } of combinaciones.filter(c => c.formato in temaQueRecibe)) {
      expect(destinoDeTema(materia, tema, formato).state[temaQueRecibe[formato]], `${materia}/${tema}/${formato}`).toBe(tema)
    }
    expect(destinoDeTema('historia', 'roma', 'juego-fechas').state.examen.id).toBe('roma')
    expect(destinoDeTema('matematicas', 'restas', 'numpath').state).toMatchObject({ modoExamen: true, ops: ['-'] })
    expect(destinoDeTema('geografia', 'asia', 'mapa', { lang: 'en' }).state).toEqual({ region: 'asia', titulo: 'Asia' })
  })

  it('lo que no existe no lleva a ningún sitio', () => {
    expect(destinoDeTema('lengua', 'no-existe', 'test')).toBe(null)
    expect(destinoDeTema('historia', 'roma', 'no-existe')).toBe(null)
  })
})
