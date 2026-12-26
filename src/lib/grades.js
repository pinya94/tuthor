import { db } from './firebase'
import {
  doc, collection, setDoc, deleteDoc, getDocs, updateDoc, deleteField, serverTimestamp, query, orderBy,
} from 'firebase/firestore'
import { EXAMS } from './exams'
import { decimal, redondeaNota, sinPolvo } from './numeros'

// El cuaderno de notas de una clase — lógica pura (este fichero) + acceso a
// Firestore (al final).
//
// Una columna = una evaluación ("Examen tema 3", "Trabajo en grupo"), con un
// mapa uid → nota. Es el mismo patrón que la asistencia (un documento por
// "cosa que pasa", con un mapa de alumnos dentro) y por la misma razón: leer
// el cuaderno entero es UNA query a la subcolección, no una por alumno.
//
// A diferencia de la asistencia, aquí SÍ se guarda a todo el mundo con nota:
// "sin nota todavía" y "ha sacado un 0" son cosas distintas, así que la
// ausencia de la clave es lo primero y un 0 explícito lo segundo.
//
// Las notas de los exámenes de Tuthor SÍ se pueden traer aquí, pero no se
// mezclan solas: las trae el profesor con un botón, y llegan como una columna
// más que él puede editar o borrar. Este cuaderno sigue siendo suyo.
//
// La nota viene ya puesta en cada entrega (`nota`, sobre 10): la calcula
// notaSobre10() al terminar el examen, con lo que el propio examen dice de sí
// mismo. Los puntos de un juego no son una nota y se quedan fuera.

export const NOTA_MIN = 0
export const NOTA_MAX = 10
export const APROBADO = 5

// «No presentado». Se guarda y se ve como cualquier nota, pero no es un número:
// no entra en ninguna media (notaValida lo deja fuera). Quien lo cuente como un
// 0 tiene que poner un 0: eso lo decide el profesor, no el programa.
export const NP = 'NP'

export function notaValida(v) {
  return typeof v === 'number' && Number.isFinite(v) && v >= NOTA_MIN && v <= NOTA_MAX
}

// Lo que se guarda en una casilla: una nota o un NP
export const hayNota = v => v === NP || notaValida(v)

// Del texto de un input a lo que se guarda. null = "bórrala", no "es cero": el
// profesor borra el campo para decir "no hay nota", nunca para decir "un 0".
//
// undefined = "esto no es una nota" («siete», «75», «-1»). No se guarda NADA y
// quien llama lo tiene que decir en pantalla: antes un 75 por error se quedaba
// en 10 y un «NP» desaparecía, y el profesor no se enteraba.
//
// Dos decimales, que es como se califica: con uno, un 4,95 era un 5 y aprobaba.
export function parseNota(texto) {
  const t = String(texto ?? '').trim().replace(/[,'’]/, '.') // 7,5 · 7.5 · 7'5
  if (t === '') return null
  if (/^n[\s./]*p\.?$/i.test(t)) return NP
  const n = Number(t)
  return notaValida(n) ? redondeaNota(n) : undefined
}

// Una nota o una media, escrita: con coma en castellano y catalán, y dos
// decimales si hacen falta. Es la única forma de enseñarlas (cuaderno, hoja en
// papel y boletín): con un decimal, un 4,95 suspenso salía «5.0».
export function textoNota(v, lang) {
  if (v === NP) return NP
  return notaValida(v) ? decimal(redondeaNota(v), lang) : ''
}

// ── Del examen a la nota ─────────────────────────────────────────────────────
// Cada examen manda cuántas ha acertado, de cuántas y con cuántas se aprueba.
// El 5 cae donde ESE examen pone el aprobado: casi todos aprueban con la mitad
// y es una regla de tres, pero «De menor a mayor» pide 7 de 10 y los de vidas,
// llegar al final con alguna. Sin eso, 6 de 10 sería SUSPENSO en la pantalla
// del alumno y un 6 en este cuaderno.
const unDecimal = n => Math.round(n * 10) / 10

export function notaSobre10(aciertos, total, paraAprobar = total / 2) {
  if (![aciertos, total, paraAprobar].every(Number.isFinite) || total <= 0) return null
  const bien = Math.min(Math.max(aciertos, 0), total)
  // Un suspenso no puede redondear a 5: 4,96 es un 4,9
  if (bien < paraAprobar) return Math.min(unDecimal((APROBADO * bien) / paraAprobar), APROBADO - 0.1)
  if (paraAprobar >= total) return NOTA_MAX
  return unDecimal(APROBADO + ((NOTA_MAX - APROBADO) * (bien - paraAprobar)) / (total - paraAprobar))
}

// Los exámenes de colocar cartas (línea del tiempo, ciclos) se acaban al perder
// las vidas: se aprueba llegando al final con alguna, y con la mitad bien si las
// cartas son pocas. Antes pedían todas, y con un solo fallo ya no se podía
// aprobar aunque quedaran dos vidas. `tope`: bastan esas, por muchas que haya.
export const paraAprobarConVidas = (cartas, vidas, tope = Infinity) =>
  Math.min(tope, Math.max(Math.ceil(cartas / 2), cartas - (vidas - 1)))

// La línea del tiempo de historia: la primera carta sale puesta y no cuenta. En
// Primaria hay cinco vidas y se acaba al colocar diez, aunque queden más.
export function reglasLineaTiempo(nivel, eventos) {
  const primaria = nivel === 'primaria', vidas = primaria ? 5 : 3
  const cartas = Math.max(0, eventos - 1), hasta = primaria ? Math.min(10, cartas) : cartas
  return { vidas, hasta, aprobar: paraAprobarConVidas(cartas, vidas, hasta) }
}

// ── Traer al cuaderno una tarea de Tuthor ────────────────────────────────────
// Un profesor manda "Examen de la célula" a 25 alumnos, Tuthor lo corrige y
// guarda la nota de cada uno… y hasta ahora el profesor tecleaba esas 25 notas
// a mano en este cuaderno. Eso es trabajo administrativo puro, y de los pocos
// que Tuthor SÍ puede quitar: es el único que tiene los datos, porque es el
// único que corrige.
//
// Un examen del profesor con desarrollo sin corregir lleva `revisado: false`:
// su nota es provisional (el desarrollo cuenta 0) y no se trae todavía.
export function notaDeCompletion(completion, tarea) {
  if (!completion?.done || completion.revisado === false) return null
  if ('nota' in completion) return notaValida(completion.nota) ? completion.nota : null
  return notaDeEntregaAntigua(completion, tarea)
}

// Entregas de antes de guardar la nota (dic-2026): solo traen `score` y una marca
// `escala: 100` ("esto es un porcentaje") que se ponía a TODAS y solo era verdad
// en una parte. En estos exámenes `score` eran los aciertos × 100: un 2 de 10
// guardaba 200 y en el cuaderno entraba un 10.
const ACIERTOS_POR_100 = new Set([
  'geografia-examen', 'geomapa-examen', 'geomapa-espana-examen', 'geomapa-eeuu-examen',
  'portadas-examen', 'tabla-periodica', 'punto-equilibrio', 'matematicas-examen',
])

// Donde `score` eran puntos (línea del tiempo, fechas, cálculo mental, música y
// todos los juegos) no hay forma de saber la nota, y no se adivina: poner un 10
// donde había un 1 es mucho peor que dejarla en blanco. Tampoco si lo que sale
// contradice el aprobado o suspenso que vio el alumno.
function notaDeEntregaAntigua({ escala, score, passed }, tarea) {
  if (escala !== 100 || !Number.isFinite(score)) return null
  const id = tarea?.gameId
  const esPorcentaje = tarea?.kind === 'quiz' || (!!EXAMS[id] && id !== 'musica')
  if (!esPorcentaje) return null
  const nota = unDecimal(Math.min(Math.max(score / (ACIERTOS_POR_100.has(id) ? 100 : 10), NOTA_MIN), NOTA_MAX))
  return typeof passed === 'boolean' && passed === suspenso(nota) ? null : nota
}

// Las notas de una tarea listas para una columna: { uid: nota }. Quien no la
// haya hecho no aparece, que en este cuaderno es "sin nota" y no un cero.
export function notasDeTarea(tarea) {
  const values = {}
  for (const [uid, completion] of Object.entries(tarea?.completions ?? {})) {
    const nota = notaDeCompletion(completion, tarea)
    if (nota !== null) values[uid] = nota
  }
  return values
}

// Cuántas notas saldrían de una tarea, para poder decirlo ANTES de crear la
// columna: "Examen de la célula · 23 notas" es lo que deja decidir si vale la
// pena traerla o si todavía falta gente por hacerla.
export const cuantasNotasTiene = tarea => Object.keys(notasDeTarea(tarea)).length

// Lo que cambia al traer una tarea a su columna (sin columna, todo es nuevo). Solo
// entran las `nuevas`, de quien no tenía nota ({ uid: nota }). En `distintas` ([uid,
// la del cuaderno, la de la tarea]) manda el cuaderno, que el profesor corrige a
// mano: se enseñan y no se tocan.
export function novedadesDeTarea(columna, tarea) {
  const nuevas = {}, distintas = []
  for (const [uid, nota] of Object.entries(notasDeTarea(tarea))) {
    const puesta = columna?.values?.[uid]
    if (!hayNota(puesta)) nuevas[uid] = nota
    else if (puesta !== nota) distintas.push([uid, puesta, nota])
  }
  return { nuevas, distintas }
}

// ── Ponderaciones ────────────────────────────────────────────────────────────
// Cada columna pesa lo que diga su `peso`; si no lo trae, 1. Antes la media era
// la media aritmética de las columnas, y para casi cualquier profesor eso es
// otra nota distinta de la suya: "exámenes 60%, libreta 20%, actitud 20%" no se
// puede expresar contando todo igual, así que el cuaderno daba un número que
// había que volver a calcular aparte.
//
// El peso es RELATIVO (×1, ×2, ×3), no un porcentaje que deba sumar 100. Así
// añadir una columna a mitad de trimestre no obliga a retocar las demás, que es
// justo cuando se añaden. El porcentaje real se calcula y se enseña al lado.
export const PESO_POR_DEFECTO = 1
export const PESO_MAX = 10

export function pesoValido(v) {
  return typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= PESO_MAX
}

export const pesoDe = columna => (pesoValido(columna?.peso) ? columna.peso : PESO_POR_DEFECTO)

// Peso 0 = "esta no cuenta para la media": una nota informativa, o un examen
// que el departamento decidió no contar. Es distinto de borrar la columna — la
// nota sigue a la vista, simplemente no pesa.
export function porcentajeDeColumna(columnas, colId) {
  const total = columnas.reduce((suma, c) => suma + pesoDe(c), 0)
  if (total <= 0) return 0
  return (pesoDe(columnas.find(c => c.id === colId)) / total) * 100
}

export function promedioColumna(columna) {
  const notas = Object.values(columna?.values ?? {}).filter(notaValida)
  if (!notas.length) return null
  return sinPolvo(notas.reduce((a, b) => a + b, 0) / notas.length)
}

// Media ponderada del alumno. Solo entran las columnas donde tiene nota, así
// que el reparto se hace entre lo que ha hecho: a quien le falta el examen que
// pesa 3, la media no se le hunde — se calcula con el resto. Es lo contrario de
// tratar la falta como un cero, que es una decisión del profesor y no del
// programa.
export function promedioAlumno(columnas, uid) {
  let suma = 0
  let pesos = 0
  for (const c of columnas) {
    const nota = c.values?.[uid]
    if (!notaValida(nota)) continue
    const peso = pesoDe(c)
    if (peso <= 0) continue
    suma += nota * peso
    pesos += peso
  }
  return pesos > 0 ? sinPolvo(suma / pesos) : null
}

export const suspenso = nota => typeof nota === 'number' && nota < APROBADO

// ── Firestore ────────────────────────────────────────────────────────────────
const columnasRef = classId => collection(db, 'classes', classId, 'gradeColumns')

export async function getGradeColumns(classId) {
  // orderBy(createdAt) y no el orden de sortByCreatedAtDesc de otras listas:
  // las columnas de un cuaderno se leen de izquierda a derecha en el orden en
  // que se crearon, como en cualquier cuaderno de notas en papel.
  const snap = await getDocs(query(columnasRef(classId), orderBy('createdAt', 'asc')))
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

// trimestre es opcional ('1'/'2'/'3', o null si el profesor no quiere
// clasificarla): sirve para organizar el propio cuaderno cuando hay muchas
// columnas a lo largo del curso, filtrando por trimestre en Notas.jsx. Se
// preselecciona con trimestreDe() (src/lib/report.js) al crear la columna,
// pero es solo una sugerencia — el profesor la cambia si no encaja.
export async function createGradeColumn(classId, name, trimestre = null, id = null) {
  const ref = id ? doc(columnasRef(classId), id) : doc(columnasRef(classId))
  await setDoc(ref, {
    name, trimestre: trimestre || null, values: {}, createdAt: serverTimestamp(), updatedAt: serverTimestamp(),
  })
  return ref.id
}

export async function renameGradeColumn(classId, colId, name) {
  await updateDoc(doc(columnasRef(classId), colId), { name, updatedAt: serverTimestamp() })
}

export async function setColumnTrimestre(classId, colId, trimestre) {
  await updateDoc(doc(columnasRef(classId), colId), { trimestre: trimestre || null, updatedAt: serverTimestamp() })
}

// El peso se guarda como número; pesoDe() se encarga de que una columna que no
// lo traiga (todas las de antes de esta función) valga 1 y siga contando igual
// que siempre. Así no hace falta migrar nada.
export async function setColumnPeso(classId, colId, peso) {
  await updateDoc(doc(columnasRef(classId), colId), { peso, updatedAt: serverTimestamp() })
}

// Crea la columna de una tarea con sus notas ya dentro. Son dos escrituras y
// no una a propósito: firestore.rules exige que una columna nazca con
// `values == {}` (para que nadie pueda crear un cuaderno entero de golpe), así
// que se crea vacía y se rellena con un único update. Dos escrituras siguen
// siendo muchísimo menos que las 25 que hacía el profesor tecleando.
//
// La de una tarea lleva el `id` de la tarea: así se sabe que ya está en el
// cuaderno y la segunda vez se actualiza. Antes salía otra columna igual y la nota
// contaba dos veces en la media.
export async function crearColumnaConNotas(classId, nombre, trimestre, values, id = null) {
  const colId = await createGradeColumn(classId, nombre, trimestre, id)
  await updateDoc(doc(columnasRef(classId), colId), { values, updatedAt: serverTimestamp() })
  return colId
}

// Varias notas de una vez en una columna que ya existe; las demás no se tocan
export async function setGrades(classId, colId, values) {
  await updateDoc(doc(columnasRef(classId), colId), {
    ...Object.fromEntries(Object.entries(values).map(([uid, nota]) => [`values.${uid}`, nota])),
    updatedAt: serverTimestamp(),
  })
}

export async function setGrade(classId, colId, uid, nota) {
  // Borrar una nota es updateDoc con deleteField(), no reescribir todo el
  // mapa: dos profesores no deberían poder pisarse notas de otros alumnos por
  // guardar el documento entero a la vez.
  await updateDoc(doc(columnasRef(classId), colId), {
    [`values.${uid}`]: nota === null ? deleteField() : nota,
    updatedAt: serverTimestamp(),
  })
}

export async function deleteGradeColumn(classId, colId) {
  await deleteDoc(doc(columnasRef(classId), colId))
}
