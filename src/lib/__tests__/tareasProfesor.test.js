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
  getDocs: async () => ({ docs: tareas.map(t => ({ id: t.id, ref: { ruta: `assignments/${t.id}` }, data: () => t })) }),
  updateDoc: async (ref, datos) => { escrituras.push({ ruta: ref.ruta, datos }) },
  serverTimestamp: () => 'ahora', deleteField: () => 'fuera',
  addDoc: vi.fn(), deleteDoc: vi.fn(), getDoc: vi.fn(), orderBy: vi.fn(),
}))
vi.mock('../firebase', () => ({ db: {}, auth: {} }))

const { getClassAssignments, recordAssignmentCompletion, submitQuiz } = await import('../assignments')

beforeEach(() => { consultas.length = 0; escrituras.length = 0; tareas = [] })

describe('las tareas de una clase', () => {
  it('se piden filtrando también por profesor: sin eso, las rules rechazan la consulta entera', async () => {
    await getClassAssignments('clase1', 'profe1')
    expect(consultas).toEqual([{ ruta: 'assignments', filtros: [
      { campo: 'classId', op: '==', valor: 'clase1' },
      { campo: 'teacherId', op: '==', valor: 'profe1' },
    ] }])
  })

  it('nadie las pide sin decir de qué profesor', () => {
    for (const f of ['pages/ProfesorClase.jsx', 'components/Notas.jsx']) {
      const t = readFileSync(new URL(`../../${f}`, import.meta.url), 'utf8')
      const llamadas = [...t.matchAll(/getClassAssignments\(([^)]*)\)/g)].map(m => m[1])
      expect(llamadas.length, f).toBeGreaterThan(0)
      for (const args of llamadas) expect(args.split(',').length, `${f}: getClassAssignments(${args})`).toBe(2)
    }
  })
})

describe('lo que se guarda al hacer una tarea', () => {
  const guardada = async (gameId, category, datos) => {
    tareas = [{ id: 't1', kind: 'catalog', gameId, category, completions: {} }]
    await recordAssignmentCompletion('ana', gameId, category, datos)
    return escrituras[0].datos['completions.ana']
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
    await submitQuiz('t1', 'ana', quiz, [0, 0, 0, 1])
    expect(escrituras[0].datos['completions.ana']).toMatchObject({ done: true, nota: 7.5, score: 75, passed: true })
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
  const guardados = ['pages', 'components'].flatMap(carpeta => {
    const dir = new URL(`../../${carpeta}/`, import.meta.url)
    return readdirSync(dir, { recursive: true }).filter(f => f.endsWith('.jsx')).flatMap(f => {
      const t = readFileSync(new URL(f, dir), 'utf8')
      return [...t.matchAll(/type: 'examen',\s*game: ('([^']+)'|\w+)/g)].map(m => ({ fichero: `${carpeta}/${f}`, id: m[2] ?? m[1], objeto: objetoDe(t, m.index) }))
    })
  })

  it('se encuentran los que hay (si cambia la forma de guardar, hay que mirar este test)', () => {
    expect(guardados.length).toBeGreaterThanOrEqual(20)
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
