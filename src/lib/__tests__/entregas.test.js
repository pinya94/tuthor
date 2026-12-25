// Las entregas son respuestas y notas de menores: hasta dic-2026 iban dentro de
// la tarea y cualquier compañero las podía leer. Aquí se vigila que no vuelvan.
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'

let sinReglas = false
let lotes = []
const directas = []
const denegado = () => Object.assign(new Error('no'), { code: 'permission-denied' })
vi.mock('firebase/firestore', () => ({
  doc: (_db, ...ruta) => ruta.join('/'),
  collection: (_db, ...ruta) => ruta.join('/'),
  query: col => col, where: vi.fn(),
  getDocs: async () => { if (sinReglas) throw denegado(); return { docs: [] } },
  getDoc: async () => { if (sinReglas) throw denegado(); return { exists: () => false } },
  updateDoc: async (ruta, datos) => { directas.push({ ruta, datos }) },
  writeBatch: () => {
    const lote = { puestas: {}, opciones: {}, borradas: [], cambiadas: {}, escrito: false }
    lotes.push(lote)
    return {
      set: (ruta, datos, op) => { lote.puestas[ruta] = datos; lote.opciones[ruta] = op },
      update: (ruta, datos) => { lote.cambiadas[ruta] = datos },
      delete: ruta => { lote.borradas.push(ruta) },
      commit: async () => { lote.escrito = true },
    }
  },
  deleteField: () => 'FUERA', runTransaction: vi.fn(),
}))
vi.mock('../firebase', () => ({ db: {} }))
const { runTransaction } = await import('firebase/firestore')
const { juntaEntrada, conEntregas, conMiEntrega, guardaEntregas, misEntregas, moverEntregas, moverLasDeClase } = await import('../entregas')

const TAREA = { id: 't1', teacherId: 'profe', classId: 'c1' }
const hecha = { done: true, nota: 8 }
const falta = { done: false, falta: true }

beforeEach(async () => { lotes = []; directas.length = 0; sinReglas = false; await misEntregas('ana') })

describe('leer', () => {
  it('un alumno recibe su entrega y ninguna otra', () => {
    const t = { ...TAREA, completions: { ana: hecha, luis: { done: true, respuestas: { p1: 'lo de Luis' } } } }
    expect(conMiEntrega(t, 'ana', undefined).completions).toEqual({ ana: hecha })
    expect(conMiEntrega(t, 'marta', undefined).completions).toEqual({})
    expect(conMiEntrega({ ...TAREA, completions: {} }, 'ana', hecha).completions).toEqual({ ana: hecha })
  })

  it('una entrega hecha no la tapa una falta, esté en el sitio que esté', () => {
    expect(juntaEntrada(falta, hecha)).toBe(hecha)
    expect(juntaEntrada(hecha, falta)).toBe(hecha)
    expect(juntaEntrada({ done: true, nota: 9 }, hecha).nota).toBe(9)
    expect(juntaEntrada(falta, undefined)).toBe(falta)
    expect(juntaEntrada(undefined, falta)).toBe(falta)
    expect(juntaEntrada(undefined, undefined)).toBe(undefined)
  })

  it('el profesor ve las de los dos sitios, y se sabe cuáles están en el de antes', () => {
    const t = conEntregas({ ...TAREA, completions: { ana: hecha, luis: falta } }, { luis: hecha, marta: falta })
    expect(t.completions).toEqual({ ana: hecha, luis: hecha, marta: falta })
    expect(t.enTarea).toEqual(['ana', 'luis'])
  })
})

describe('escribir', () => {
  it('las dos copias, iguales y en el mismo lote; en la tarea, nada', async () => {
    await guardaEntregas(TAREA, { ana: hecha })
    expect(lotes).toHaveLength(1)
    expect(lotes[0].escrito).toBe(true)
    expect(lotes[0].puestas).toEqual({
      'entregas/t1': { teacherId: 'profe', classId: 'c1', completions: { ana: hecha } },
      'users/ana/entregas/t1': hecha,
    })
    expect(lotes[0].cambiadas).toEqual({})
    expect(directas).toEqual([])
  })

  it('cada entrada se cambia entera, sin tocar las de los demás', async () => {
    await guardaEntregas(TAREA, { ana: hecha })
    expect(lotes[0].opciones['entregas/t1']).toEqual({ mergeFields: ['teacherId', 'classId', 'completions.ana'] })
  })

  it('«sin decidir» la quita de los dos sitios', async () => {
    await guardaEntregas(TAREA, { ana: null })
    expect(lotes[0].puestas).toEqual({ 'entregas/t1': { teacherId: 'profe', classId: 'c1', completions: { ana: 'FUERA' } } })
    expect(lotes[0].borradas).toEqual(['users/ana/entregas/t1'])
  })

  it('y de la tarea, si estaba en el sitio de antes: si no, volvería sola', async () => {
    await guardaEntregas({ ...TAREA, enTarea: ['ana', 'luis'] }, { ana: { done: false }, marta: falta })
    expect(lotes[0].cambiadas).toEqual({ 'assignments/t1': { 'completions.ana': 'FUERA' } })
  })

  it('una clase entera va en lotes de quince, que es lo que admiten las rules', async () => {
    const uids = Array.from({ length: 34 }, (_, i) => `u${i}`)
    await guardaEntregas(TAREA, Object.fromEntries(uids.map(u => [u, falta])))
    expect(lotes.map(l => Object.keys(l.puestas['entregas/t1'].completions).length)).toEqual([15, 15, 4])
    expect(lotes.flatMap(l => Object.keys(l.puestas['entregas/t1'].completions))).toEqual(uids)
  })

  it('con las rules nuevas aún sin publicar, sigue yendo donde iba', async () => {
    sinReglas = true
    await misEntregas('ana')
    await guardaEntregas(TAREA, { ana: hecha, luis: null })
    expect(lotes).toEqual([])
    expect(directas).toEqual([{ ruta: 'assignments/t1', datos: { 'completions.ana': hecha, 'completions.luis': 'FUERA' } }])
  })
})

describe('mover lo que se guardó dentro de la tarea', () => {
  // Una transacción de mentira sobre estos documentos: apunta lo que se escribe
  const conDocs = docs => {
    const hecho = { puestas: {}, cambiadas: {} }
    const tx = {
      get: async ruta => ({ data: () => docs[ruta] }),
      set: (ruta, datos) => { hecho.puestas[ruta] = datos },
      update: (ruta, datos) => { hecho.cambiadas[ruta] = datos },
      delete: vi.fn(),
    }
    runTransaction.mockReset().mockImplementation((_db, fn) => fn(tx))
    return hecho
  }

  it('pasa la vieja, pero nunca encima de una ya entregada en su sitio', async () => {
    const hecho = conDocs({
      'assignments/t1': { ...TAREA, completions: { ana: hecha, luis: { done: true, nota: 3 } } },
      'entregas/t1': { completions: { ana: falta, luis: { done: true, nota: 9 } } },
    })
    expect(await moverEntregas('t1')).toBe(2)
    expect(hecho.puestas).toEqual({
      'entregas/t1': { teacherId: 'profe', classId: 'c1', completions: { ana: hecha } },
      'users/ana/entregas/t1': hecha,
    })
    expect(hecho.cambiadas).toEqual({ 'assignments/t1': { 'completions.ana': 'FUERA', 'completions.luis': 'FUERA' } })
  })

  it('una tarea que falle no para a las demás de la clase', async () => {
    const hecho = conDocs({ 'assignments/t2': { ...TAREA, completions: { luis: falta } } })
    runTransaction.mockRejectedValueOnce(denegado())
    await moverLasDeClase([{ id: 't1', enTarea: ['ana'] }, { id: 't2', enTarea: ['luis'] }, { id: 't3', enTarea: [] }])
    expect(Object.keys(hecho.puestas)).toEqual(['entregas/t2', 'users/luis/entregas/t2'])
    expect(runTransaction).toHaveBeenCalledTimes(2) // en la tercera no hay nada que mover
  })
})

describe('nadie más las guarda dentro de la tarea', () => {
  const raiz = new URL('../../', import.meta.url)
  const leer = f => readFileSync(new URL(f, raiz), 'utf8')

  it('`completions.<uid>` solo se escribe en entregas.js', () => {
    const malos = readdirSync(raiz, { recursive: true })
      .filter(f => /\.jsx?$/.test(f) && !f.includes('__tests__') && !f.endsWith('entregas.js'))
      .filter(f => /[`'"]completions\./.test(leer(f)))
    expect(malos).toEqual([])
  })

  it('las rules: las de todos, solo su profesor; la de cada uno, solo él', () => {
    const r = leer('../firestore.rules')
    const bloque = r.slice(r.indexOf('// ── Entregas de cada tarea'), r.indexOf('// ── Biblioteca de exámenes'))
    expect(bloque).toContain('allow list: if isAdmin() || (request.auth != null && esElProfe(resource.data.teacherId));')
    expect(bloque.match(/allow (get|list|read)/g)).toEqual(['allow get', 'allow list'])
    const suya = r.slice(r.indexOf('match /users/{uid} {'), r.indexOf('// ── Códigos de acceso del hijo'))
    const copia = suya.slice(suya.indexOf('match /entregas/{taskId}'))
    expect(copia.match(/allow (?:get|list|read)[^;]*;/g)).toEqual(['allow read: if isOwner(uid) || isAdmin();'])
    expect(copia).toContain('request.resource.data == d.completions[uid]')
  })
})
