// Las tareas que manda un profesor: que él las vea, y que la nota que se guarda
// al hacerlas sea la del examen. Los dos fallos de dic-2026 no daban ningún
// error: la lista salía vacía y en el cuaderno entraban dieces falsos.
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'

const consultas = []
const escrituras = []
let tareas = []
vi.mock('firebase/firestore', () => ({
  doc: (_db, ...ruta) => ({ ruta: ruta.join('/') }),
  collection: (_db, ...ruta) => ({ ruta: ruta.join('/') }),
  where: (campo, op, valor) => ({ campo, op, valor }),
  query: (col, ...filtros) => { consultas.push({ ruta: col.ruta, filtros }); return col },
  getDocs: async col => ({ docs: (col.ruta === 'assignments' ? tareas : []).map(t => ({ id: t.id, data: () => t })) }),
  getDoc: async () => ({ exists: () => false }),
  writeBatch: () => ({ set: (ref, datos) => { escrituras.push({ ruta: ref.ruta, datos }) }, commit: async () => {} }),
  serverTimestamp: () => 'ahora', deleteField: () => 'fuera',
  addDoc: vi.fn(), updateDoc: vi.fn(), deleteDoc: vi.fn(), runTransaction: vi.fn(), orderBy: vi.fn(),
}))
vi.mock('../firebase', () => ({ db: {}, auth: {} }))

const { getClassAssignments, recordAssignmentCompletion, submitQuiz } = await import('../assignments')
const { retosDeClase } = await import('../rankingClase')

beforeEach(() => { consultas.length = 0; escrituras.length = 0; tareas = [] })
// Lo que queda en la copia de esa alumna (la del profe es igual: entregas.test.js)
const entregaDeAna = () => escrituras.find(e => e.ruta === 'users/ana/entregas/t1')?.datos

describe('las tareas de una clase', () => {
  it('se piden filtrando también por profesor: sin eso, las rules rechazan la consulta entera', async () => {
    await getClassAssignments('clase1', 'profe1')
    const filtros = [
      { campo: 'classId', op: '==', valor: 'clase1' },
      { campo: 'teacherId', op: '==', valor: 'profe1' },
    ]
    expect(consultas).toEqual([{ ruta: 'assignments', filtros }, { ruta: 'entregas', filtros }])
  })

  it('los juegos y tests para casa, igual; el alumno solo dice su clase', async () => {
    const clase = { campo: 'classId', op: '==', valor: 'clase1' }
    await retosDeClase('clase1', 'profe1')
    await retosDeClase('clase1')
    expect(consultas).toEqual([
      { ruta: 'rankingsClase', filtros: [clase, { campo: 'teacherId', op: '==', valor: 'profe1' }] },
      { ruta: 'rankingsClase', filtros: [clase] },
    ])
  })

  it('nadie las pide sin decir de qué profesor', () => {
    for (const [f, funcion] of [['pages/ProfesorClase.jsx', 'getClassAssignments'], ['components/Notas.jsx', 'getClassAssignments'], ['pages/ProfesorClase.jsx', 'retosDeClase']]) {
      const t = readFileSync(new URL(`../../${f}`, import.meta.url), 'utf8')
      const llamadas = [...t.matchAll(new RegExp(`${funcion}\\(([^)]*)\\)`, 'g'))].map(m => m[1])
      expect(llamadas.length, `${f}: ${funcion}`).toBeGreaterThan(0)
      for (const args of llamadas) expect(args.split(',').length, `${f}: ${funcion}(${args})`).toBe(2)
    }
  })
})

describe('lo que se guarda al hacer una tarea', () => {
  const guardada = async (gameId, category, datos) => {
    tareas = [{ id: 't1', kind: 'catalog', gameId, category, completions: {} }]
    await recordAssignmentCompletion('ana', gameId, category, datos)
    return entregaDeAna()
  }

  it('un examen guarda su nota sobre 10, y no una escala que puede ser mentira', async () => {
    const c = await guardada('tabla-periodica', 'tabla-periodica', { score: 200, aciertos: 2, total: 10, passed: false, timeSpent: 30 })
    expect(c).toMatchObject({ done: true, nota: 2, score: 200, passed: false })
    expect(c).not.toHaveProperty('escala')
  })

  it('con el aprobado de ese examen: 13 de 14 en la línea del tiempo es un suspenso', async () => {
    const c = await guardada('linea-temporal', 'roma', { score: 130, aciertos: 13, total: 14, paraAprobar: 14, passed: false, timeSpent: 60 })
    expect(c).toMatchObject({ nota: 4.6, passed: false })
  })

  it('un juego queda hecho, con sus puntos y sin nota', async () => {
    expect(await guardada('numpath', null, { score: 350, passed: true, timeSpent: 60 })).toMatchObject({ done: true, nota: null, score: 350 })
  })

  it('un examen propio del profesor (los primeros, de hasta 10 preguntas) también la lleva', async () => {
    const quiz = [0, 1, 2, 3].map(() => ({ text: '¿?', options: ['a', 'b'], correctIndex: 0 }))
    await submitQuiz({ id: 't1', quiz }, 'ana', [0, 0, 0, 1])
    expect(entregaDeAna()).toMatchObject({ done: true, nota: 7.5, score: 75, passed: true })
  })
})

// La nota solo puede salir si cada examen dice cuántas ha acertado y de cuántas.
// Un examen nuevo que lo olvide no da error: sencillamente nunca tendría nota.
describe('todos los exámenes mandan aciertos y total al guardar', () => {
  // Una sola ronda (acierto o fallo, con más o menos pistas) y no se puede mandar como tarea
  const SIN_NOTA = ['diagnostico']

  const objetoDe = (t, i) => {
    let ini = i, nivel = 0
    while (t[ini] !== '{') ini--
    for (let j = ini; j < t.length; j++) {
      if (t[j] === '{') nivel++
      if (t[j] === '}' && --nivel === 0) return t.slice(ini, j + 1)
    }
  }
  // En lib solo está useExamen, el de los exámenes con pantalla propia
  const guardados = ['pages', 'components', 'lib'].flatMap(carpeta => {
    const dir = new URL(`../../${carpeta}/`, import.meta.url)
    return readdirSync(dir, { recursive: true }).filter(f => f.endsWith('.jsx') || f === 'useExamen.js').flatMap(f => {
      const t = readFileSync(new URL(f, dir), 'utf8')
      return [...t.matchAll(/type: 'examen',\s*game: ('([^']+)'|\w+)/g)].map(m => ({ fichero: `${carpeta}/${f}`, id: m[2] ?? m[1], objeto: objetoDe(t, m.index) }))
    })
  })

  it('se encuentran los que hay (si cambia la forma de guardar, hay que mirar este test)', () => {
    expect(guardados.length).toBeGreaterThanOrEqual(14)
    // Los de mapas, pistas, portadas y tabla periódica guardan a través de useExamen
    expect(guardados.map(g => g.fichero)).toContain('lib/useExamen.js')
    // Los que se hacen dentro de la página de un juego: NumPath no guardaba nada
    for (const id of ['numpath', 'matematicas', 'linea-temporal', 'juego-fechas']) expect(guardados.map(g => g.id)).toContain(id)
  })

  it.each(guardados.filter(g => !SIN_NOTA.includes(g.id)))('$fichero ($id)', ({ objeto }) => {
    // Música manda uno de los dos porcentajes (notas o ritmo) ya elegido
    if (objeto.includes('...final.paraNota')) return
    expect(objeto).toMatch(/\baciertos\b/)
    expect(objeto).toMatch(/\btotal\b/)
  })
})
