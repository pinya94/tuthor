// Las entregas de las tareas: lo que ha hecho cada alumno y la nota que lleva.
//
// Antes iban dentro de la tarea (assignments/{id}.completions), y la tarea la
// lee toda la clase: cualquiera que supiera abrir la consola del navegador veía
// las respuestas y la nota de los demás. Ahora van en dos copias iguales, que se
// escriben en el mismo lote (o las dos o ninguna):
//
//   entregas/{taskId}              { teacherId, classId, completions: { uid: entrada } }
//                                  las de todos. Solo la lee su profesor, y le cuesta
//                                  una lectura por tarea, no una por alumno.
//   users/{uid}/entregas/{taskId}  la entrada de ese alumno. Solo la lee él.
//
// Las rules no dejan que la copia del alumno diga otra cosa que la del profesor.
//
// Quien use una tarea no nota el cambio: las funciones de assignments.js la
// devuelven con `completions` ya puesto (todas para el profesor, solo la suya
// para el alumno). Nadie más debe leer ni escribir `completions` a mano.
import { db } from './firebase'
import {
  doc, getDoc, getDocs, updateDoc, collection, query, where, writeBatch, runTransaction, deleteField,
} from 'firebase/firestore'

// ── Lo que quede en el sitio de antes ──────────────────────────────────────
// Hasta que se mueve (moverEntregas) puede haber una entrada en los dos sitios.
// Vale la nueva, salvo que la vieja sea la que está hecha: una entrega de verdad
// no la tapa nunca una que no lo es (una «falta», un «sin hacer»).
export function juntaEntrada(nueva, vieja) {
  if (nueva?.done) return nueva
  if (vieja?.done) return vieja
  return nueva ?? vieja
}

// La tarea como la ve su profesor. `enTarea`: de quién queda algo en el sitio de
// antes, para quitarlo cuando el profesor lo cambie (si no, «Hecha» volvería sola
// después de desmarcarla).
export function conEntregas(tarea, nuevas = {}) {
  const viejas = tarea.completions ?? {}
  const completions = { ...nuevas }
  for (const [uid, c] of Object.entries(viejas)) completions[uid] = juntaEntrada(nuevas[uid], c)
  return { ...tarea, completions, enTarea: Object.keys(viejas) }
}

// La tarea como la ve un alumno: con su entrega y ninguna otra.
export function conMiEntrega(tarea, uid, mia) {
  const c = juntaEntrada(mia, tarea.completions?.[uid])
  return { ...tarea, completions: c ? { [uid]: c } : {} }
}

// ── Leer ───────────────────────────────────────────────────────────────────
// Las rules se publican a mano, aparte de la web. Mientras no estén, leer el
// sitio nuevo se deniega y todo sigue como antes, dentro de la tarea. Cualquier
// otro fallo (la conexión) sí sube: un profesor no puede ver «sin entregar» a
// quien ha entregado.
let hayReglas = true
async function leer(promesa) {
  try {
    const r = await promesa
    hayReglas = true
    return r
  } catch (e) {
    if (e?.code !== 'permission-denied') throw e
    hayReglas = false
    return null
  }
}

// { taskId: { uid: entrada } } de una clase. El filtro por teacherId no sobra:
// las rules rechazan entera una consulta que no garantice que todas son suyas.
export async function entregasDeClase(classId, teacherId) {
  const snap = await leer(getDocs(query(collection(db, 'entregas'),
    where('classId', '==', classId), where('teacherId', '==', teacherId))))
  return Object.fromEntries((snap?.docs ?? []).map(d => [d.id, d.data().completions ?? {}]))
}

// { taskId: entrada } de un alumno
export async function misEntregas(uid) {
  const snap = await leer(getDocs(collection(db, 'users', uid, 'entregas')))
  return Object.fromEntries((snap?.docs ?? []).map(d => [d.id, d.data()]))
}

export async function miEntrega(taskId, uid) {
  const snap = await leer(getDoc(doc(db, 'users', uid, 'entregas', taskId)))
  return snap?.exists() ? snap.data() : undefined
}

// ── Escribir ───────────────────────────────────────────────────────────────
// Por cada alumno las rules miran otro documento, y un lote admite 20 miradas:
// de quince en quince no se llega nunca.
const POR_LOTE = 15

// `nuevas`: { uid: entrada }, o { uid: null } para dejarlo «sin decidir». Cada
// entrada se sustituye entera (por eso mergeFields y no merge, que mezclaría la
// nueva con lo que quedara de la vieja).
export async function guardaEntregas(tarea, nuevas) {
  const uids = Object.keys(nuevas)
  if (!hayReglas) {
    if (uids.length) await updateDoc(doc(db, 'assignments', tarea.id), enCompletions(uids, u => nuevas[u] ?? deleteField()))
    return
  }
  for (let i = 0; i < uids.length; i += POR_LOTE) {
    const tanda = uids.slice(i, i + POR_LOTE)
    const lote = writeBatch(db)
    pon(lote, tarea, tanda, nuevas)
    const sobran = tanda.filter(u => tarea.enTarea?.includes(u))
    if (sobran.length) lote.update(doc(db, 'assignments', tarea.id), enCompletions(sobran, () => deleteField()))
    await lote.commit()
  }
}

const enCompletions = (uids, valor) => Object.fromEntries(uids.map(u => [`completions.${u}`, valor(u)]))

// Las dos copias. `escritor`: un lote o una transacción.
function pon(escritor, tarea, uids, nuevas) {
  escritor.set(doc(db, 'entregas', tarea.id), {
    teacherId: tarea.teacherId,
    classId: tarea.classId,
    completions: Object.fromEntries(uids.map(u => [u, nuevas[u] ?? deleteField()])),
  }, { mergeFields: ['teacherId', 'classId', ...uids.map(u => `completions.${u}`)] })
  for (const u of uids) {
    const suya = doc(db, 'users', u, 'entregas', tarea.id)
    if (nuevas[u]) escritor.set(suya, nuevas[u])
    else escritor.delete(suya)
  }
}

// ── Mover lo que se guardó dentro de la tarea ──────────────────────────────
// Lo hace el panel del profesor al abrir la clase y, para todas de una vez, el
// botón de /admin. En transacciones: si un alumno entrega justo entonces, se
// repite contando con lo suyo. Devuelve cuántas entregas ha movido.
export async function moverEntregas(taskId) {
  let movidas = 0
  for (;;) {
    const [tanda, quedan] = await runTransaction(db, async tx => {
      const refTarea = doc(db, 'assignments', taskId)
      const [t, n] = await Promise.all([tx.get(refTarea), tx.get(doc(db, 'entregas', taskId))])
      const tarea = { ...t.data(), id: taskId }
      const viejas = tarea.completions ?? {}
      const nuevas = n.data()?.completions ?? {}
      const uids = Object.keys(viejas).slice(0, POR_LOTE)
      if (!uids.length) return [0, 0]
      const pasan = uids.filter(u => juntaEntrada(nuevas[u], viejas[u]) === viejas[u])
      if (pasan.length) pon(tx, tarea, pasan, viejas)
      tx.update(refTarea, enCompletions(uids, () => deleteField()))
      return [uids.length, Object.keys(viejas).length - uids.length]
    })
    movidas += tanda
    if (!quedan) return movidas
  }
}

// Las de una clase, de fondo. La que falle se queda donde estaba (se sigue
// leyendo) y se vuelve a intentar la próxima vez que se abra la clase.
export async function moverLasDeClase(tareas) {
  if (!hayReglas) return
  for (const t of tareas) {
    if (t.enTarea?.length) await moverEntregas(t.id).catch(() => {})
  }
}
