// Ranking general «Top de hoy» y «Top del mes» (fase 3 de la portada de
// juegos, nov-2026). Cuenta PUNTOS = las monedas que da cada partida
// (computeCoins, que ya iguala los juegos entre sí), nunca el tiempo jugado:
// decisión del usuario, para no premiar estar enganchado.
//
// Nombre: con cuenta, solo el NOMBRE DE PILA («Marc»), nunca apellidos ni foto
// (dic-2026; antes salía el nombre entero de Google). Sin cuenta, un APODO
// AUTOMÁTICO fijo («Erizo Veloz 42»).
// Quien juega sin cuenta suma con una sesión anónima de Firebase
// (sumarComoInvitado; AuthContext la sigue tratando como «sin cuenta»).
//
// Firestore: rankings/{periodo}/entries/{uid} = { apodo, puntos, updatedAt, nombre? }
// con periodo 'd-AAAA-MM-DD' (día) o 'm-AAAA-MM' (mes), en hora de España.
// Las rules solo dejan sumar 0-500 por escritura y una cada 15 s.
import { doc, setDoc, updateDoc, deleteField, getDocs, getDoc, collection, query, orderBy, limit, where, getCountFromServer, increment, serverTimestamp } from 'firebase/firestore'
import { signInAnonymously } from 'firebase/auth'
import { db, auth } from './firebase'
import { apodoDe, nombreDePila } from './apodoAuto'

export { ANIMALES, ADJETIVOS, apodoDe, apodoTexto, nombreDePila, enRanking } from './apodoAuto'

// Fecha en España (el «hoy» del ranking no cambia a la 1:00 por UTC)
export function fechaEspana(d = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d)
}
export function periodos(d = new Date()) {
  const f = fechaEspana(d)
  return { hoy: `d-${f}`, mes: `m-${f.slice(0, 7)}` }
}

const entrada = (periodo, uid) => doc(db, 'rankings', periodo, 'entries', uid)
const entradas = periodo => collection(db, 'rankings', periodo, 'entries')

// Última partida sumada como invitado en esta visita
let sumadaInvitado = null

// Pone el nombre de pila en la fila que ya sumó como invitado
async function ponerNombre(uid, nombre) {
  if (!nombreDePila(nombre)) return
  const { hoy, mes } = periodos()
  const datos = { nombre: nombreDePila(nombre), updatedAt: serverTimestamp() }
  await Promise.all([hoy, mes].map(per => updateDoc(entrada(per, uid), datos).catch(() => {})))
}

// Suma los puntos de una partida al día y al mes. No crítico: si falla
// (sin red, demasiado seguido), la partida ya está guardada igual.
export async function sumarAlRanking(uid, puntos, nombre = null) {
  const p = Math.min(Math.max(0, Math.round(puntos || 0)), 500)
  if (!uid || p <= 0) return
  const { hoy, mes } = periodos()
  // Acaba de registrarse y esta misma partida ya la sumó como invitado (la
  // cuenta conserva el uid): solo se le pone el nombre, sin sumar dos veces.
  const s = sumadaInvitado
  if (s && s.uid === uid && s.puntos === p && !auth.currentUser?.isAnonymous && Date.now() - s.cuando < 180000) {
    sumadaInvitado = null
    return ponerNombre(uid, nombre)
  }
  // deleteField: borra el nombre entero que guardaban las filas antiguas
  const datos = { apodo: apodoDe(uid), puntos: increment(p), updatedAt: serverTimestamp(), nombre: nombreDePila(nombre) ?? deleteField() }
  await Promise.all([hoy, mes].map(per => setDoc(entrada(per, uid), datos, { merge: true }).catch(() => {})))
}

// Invitado: abre (o reutiliza) la sesión anónima y suma con apodo. Si el
// acceso anónimo no está activado en Firebase, falla en silencio y devuelve
// null: el invitado ve el ranking pero no sale en él.
let invitando = null
// La sesión anónima del invitado, compartida (ranking y estadísticas internas):
// si dos llamadas llegan a la vez, esperan a la misma y no abren dos.
export async function sesionInvitado() {
  if (!auth.currentUser) {
    invitando ??= signInAnonymously(auth).finally(() => { invitando = null })
    await invitando
  }
  return auth.currentUser
}
export async function sumarComoInvitado(puntos) {
  try {
    const u = await sesionInvitado()
    if (!u?.isAnonymous) return null
    await sumarAlRanking(u.uid, puntos)
    sumadaInvitado = { uid: u.uid, puntos: Math.min(Math.max(0, Math.round(puntos || 0)), 500), cuando: Date.now() }
    return u.uid
  } catch { return null }
}

export async function getTop(periodo, n = 20) {
  try {
    const snap = await getDocs(query(entradas(periodo), orderBy('puntos', 'desc'), limit(n)))
    return snap.docs.map(d => ({ uid: d.id, ...d.data() }))
  } catch { return [] }
}

// { puesto, puntos, total } del jugador, o null si aún no ha puntuado
export async function getMiPuesto(periodo, uid) {
  if (!uid) return null
  try {
    const mio = await getDoc(entrada(periodo, uid))
    if (!mio.exists()) return null
    const puntos = mio.data().puntos || 0
    const [encima, total] = await Promise.all([
      getCountFromServer(query(entradas(periodo), where('puntos', '>', puntos))),
      getCountFromServer(entradas(periodo)),
    ])
    return { puesto: encima.data().count + 1, puntos, total: total.data().count }
  } catch { return null }
}
