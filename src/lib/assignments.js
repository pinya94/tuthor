import { db } from './firebase'
import {
  doc, getDoc, collection, addDoc, serverTimestamp, query, where, getDocs,
} from 'firebase/firestore'
import { taskMatchesPlay } from './topicCatalog'
import { conEntregas, conMiEntrega, entregasDeClase, misEntregas, miEntrega, guardaEntregas } from './entregas'
import { corregirQuiz } from './quiz'
import { notaSobre10 } from './grades'
import { diaISO, desdeDiaISO } from './attendance'

// ── La fecha de entrega, en un solo sitio ────────────────────────────────────
// Tres pantallas hablan de ella: la lista del profesor, la del alumno y el
// calendario. Cada una tenía su copia de "¿qué día es esto?" y "¿está
// vencida?", y una copia se arregló sin las otras: durante un rato el profesor
// veía la tarea como pendiente el jueves y el alumno la veía en rojo el mismo
// jueves. Vive aquí, con las tareas, y no en ninguna de las tres.

// El día ('YYYY-MM-DD') de una fecha de entrega, venga como Timestamp de
// Firestore o como el texto que da el <input type="date">. Del texto NO se
// hace new Date(): 'new Date("2026-03-12")' es medianoche UTC y al oeste de
// Greenwich eso ya es el día 11.
export function diaDeTarea(dueDate) {
  if (!dueDate) return null
  if (typeof dueDate === 'string') return dueDate.slice(0, 10)
  const d = dueDate?.toDate ? dueDate.toDate() : new Date(dueDate)
  return Number.isNaN(d.getTime()) ? null : diaISO(d)
}

// Vencida = su día YA PASÓ, no "su medianoche ya pasó". Comparando instantes,
// una tarea guardada como el jueves a las 00:00 UTC —la 01:00 en España— se
// daba por vencida a las nueve de la mañana del propio jueves, el día en que
// justamente tocaba hacerla.
export function tareaVencida(dueDate) {
  const dia = diaDeTarea(dueDate)
  return dia != null && dia < diaISO()
}

// "12 mar", el formato corto de las dos listas de tareas.
export function fechaCortaDeTarea(dueDate, lang) {
  const dia = diaDeTarea(dueDate)
  if (!dia) return ''
  const locale = lang === 'en' ? 'en-GB' : lang === 'ca' ? 'ca-ES' : 'es-ES'
  return desdeDiaISO(dia).toLocaleDateString(locale, { day: 'numeric', month: 'short' })
}

// Las queries solo filtran por igualdad (== o array-contains) y nunca llevan
// orderBy: combinar un filtro de igualdad con un orderBy en otro campo exige un
// índice compuesto que este proyecto no despliega (ver getTeacherClasses en
// src/lib/classes.js para el mismo patrón). El orden se hace siempre en el
// cliente.
function sortByCreatedAtDesc(docs) {
  return docs.sort((a, b) => (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0))
}

// Modelo uniforme materia → tema → formato → nivel (src/lib/topicCatalog.js):
//   gameId    el juego/examen con el que se hace
//   category  el tema (lo que la página guarda en saveActivity → completa sola)
//   level     el nivel, si el formato lo usa; solo para enrutar al destino
// Sin tema (category null) la tarea se completa jugando ese gameId, sin más.
//
// 'quiz' es la cuarta clase: un examen propio del profesor (src/lib/quiz.js),
// con las preguntas metidas en la propia tarea en vez de referenciar un
// gameId del catálogo. title sirve de nombre visible, igual que en 'text'.
//
// `completions` nace vacío y se queda así: las entregas van aparte, donde cada
// alumno solo ve la suya (src/lib/entregas.js).
export async function createAssignment(teacherId, classId, className, { kind, gameId, title, studentIds, dueDate, category, level, quiz }) {
  await addDoc(collection(db, 'assignments'), {
    teacherId, classId, className,
    kind,
    gameId: kind === 'catalog' ? gameId : null,
    category: kind === 'catalog' ? (category || null) : null,
    level: kind === 'catalog' ? (level || null) : null,
    title: kind === 'text' || kind === 'quiz' ? title : null,
    quiz: kind === 'quiz' ? quiz : null,
    studentIds,
    dueDate: dueDate || null,
    createdAt: serverTimestamp(),
    completions: {},
  })
}

// Las tareas de una clase, para su profesor. El filtro por teacherId no sobra:
// las rules solo dejan leer a cada profesor las suyas, y Firestore rechaza
// ENTERA una consulta que no garantice eso. Filtrando solo por clase, a los
// profesores les salía «Todavía no has mandado nada»; a las cuentas de
// administración, que lo leen todo, no, y por eso no se vio.
export async function getClassAssignments(classId, teacherId) {
  const [snap, entregas] = await Promise.all([
    getDocs(query(collection(db, 'assignments'), where('classId', '==', classId), where('teacherId', '==', teacherId))),
    entregasDeClase(classId, teacherId),
  ])
  return sortByCreatedAtDesc(snap.docs.map(d => conEntregas({ id: d.id, ...d.data() }, entregas[d.id])))
}

// Para la pantalla del alumno que responde un examen propio: una tarea
// suelta por su id (con su entrega, si la hay), en vez de la lista entera.
export async function getAssignment(taskId, uid) {
  const [snap, mia] = await Promise.all([getDoc(doc(db, 'assignments', taskId)), miEntrega(taskId, uid)])
  return snap.exists() ? conMiEntrega({ id: snap.id, ...snap.data() }, uid, mia) : null
}

// Las tareas de un alumno, cada una con su entrega y ninguna otra.
export async function getStudentAssignments(uid) {
  const [snap, mias] = await Promise.all([
    getDocs(query(collection(db, 'assignments'), where('studentIds', 'array-contains', uid))),
    misEntregas(uid),
  ])
  return sortByCreatedAtDesc(snap.docs.map(d => conMiEntrega({ id: d.id, ...d.data() }, uid, mias[d.id])))
}

// Finalización manual (solo tareas de texto libre): la marca el profesor.
export async function markManualCompletion(task, uid, done) {
  await guardaEntregas(task, { [uid]: done ? { done: true, completedAt: serverTimestamp() } : { done: false } })
}

// "Falta": el profesor cierra una tarea que un alumno no ha hecho y no va a
// hacer ya, para que deje de contar como pendiente para siempre. A
// diferencia de markManualCompletion, vale para las DOS clases de tarea —de
// texto y de catálogo—: un juego no se puede "marcar hecho" sin jugarlo,
// pero sí se puede cerrar como falta si el plazo pasó.
//
// Desmarcar borra la entrada entera (null), no la pone a false: así vuelve a
// "sin decidir todavía" en vez de a un tercer estado ambiguo.
const falta = () => ({ done: false, falta: true, markedAt: serverTimestamp() })
export async function markMissed(task, uid, missed) {
  await guardaEntregas(task, { [uid]: missed ? falta() : null })
}

// Lo mismo para varios alumnos a la vez: los que siguen pendientes de una
// tarea vencida.
export async function markMissedBulk(task, uids) {
  await guardaEntregas(task, Object.fromEntries(uids.map(uid => [uid, falta()])))
}

// Finalización automática al jugar: llamada fire-and-forget desde
// saveActivity (src/lib/activity.js). Una sola query (array-contains, sin
// segundo filtro) para no arriesgarse con índices; el match se decide en JS
// con taskMatchesPlay (topicCatalog.js) ya que el nº de tareas por alumno es
// pequeño. Esa función sabe qué formatos pueden decir el tema jugado y
// cuáles no (tracksTopic), así que aquí no se duplica esa regla.
//
// La nota sobre 10 sale de `aciertos`, `total` y, si no se aprueba con la mitad,
// `paraAprobar`. `score` va en la escala de cada juego (puntos, aciertos × 100,
// porcentaje…): sirve para enseñarlo, nunca como nota. Sin aciertos ni total
// —un juego— la nota es null y al cuaderno no va nada.
export async function recordAssignmentCompletion(uid, gameId, category, { score, passed, timeSpent, aciertos, total, paraAprobar }) {
  const snap = await getDocs(query(collection(db, 'assignments'), where('studentIds', 'array-contains', uid)))
  // La entrega se lee solo de las tareas de este juego: casi siempre, ninguna.
  const deEsteJuego = await Promise.all(snap.docs.map(d => ({ id: d.id, ...d.data() }))
    .filter(t => taskMatchesPlay(t, { gameId, category }))
    .map(async t => conMiEntrega(t, uid, await miEntrega(t.id, uid))))
  // Solo tareas aún no hechas: repetir un juego ya completado no debe
  // volver a anunciar "tarea completada" en la pantalla final.
  const matches = deEsteJuego.filter(t => !t.completions[uid]?.done)
  const nota = notaSobre10(aciertos, total, paraAprobar)
  await Promise.all(matches.map(t => guardaEntregas(t, {
    [uid]: {
      done: true,
      nota,
      score: score ?? null,
      passed: passed ?? null,
      timeSpent: timeSpent || 0,
      completedAt: serverTimestamp(),
    },
  })))
  // Para el aviso de GameEndScreen ("✅ Tarea de 3º ESO A completada")
  return matches.map(t => ({ className: t.className }))
}

// El alumno envía su intento de un examen propio del profesor. La corrección
// (corregirQuiz, en quiz.js) es la MISMA función que usa la vista previa del
// profesor al crear el examen, así que no hay dos criterios de "aprobado" que
// puedan desincronizarse. Escribe solo su propia entrega, que es justo lo
// único que las rules dejan tocar a un alumno.
export async function submitQuiz(task, uid, respuestas) {
  const { aciertos, total, score, passed } = corregirQuiz(task.quiz, respuestas)
  await guardaEntregas(task, {
    [uid]: { done: true, nota: notaSobre10(aciertos, total), score, passed, respuestas, completedAt: serverTimestamp() },
  })
  return { score, passed }
}
