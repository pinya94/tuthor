// Estadísticas internas de qué se juega (petición del usuario, 1-dic-2026):
// cada partida o examen terminado, con cuenta o sin ella, suma en el día.
//
//   _estadisticas/{AAAA-MM-DD} = {
//     juegos:   { [gameId]: { partidas, cuenta, invitado, es, en, ca } },
//     examenes: { [examId]: { … lo mismo } },
//     actualizado,
//   }
//
// Solo lo lee el administrador (firestore.rules) y se ve en /admin. Sin datos
// personales: ni uid ni nombre, solo contadores. El día va en hora de España,
// como el ranking. Si falla (sin red, sin sesión anónima) no pasa nada.
import { doc, setDoc, increment, serverTimestamp } from 'firebase/firestore'
import { db, auth } from './firebase'
import { fechaEspana, sesionInvitado } from './ranking'

export async function registrarPartida(tipo, id, lang = 'es') {
  try {
    if (!id) return
    const u = auth.currentUser ?? await sesionInvitado()
    if (!u) return
    const grupo = tipo === 'examen' ? 'examenes' : 'juegos'
    const idioma = lang === 'en' || lang === 'ca' ? lang : 'es'
    await setDoc(doc(db, '_estadisticas', fechaEspana()), {
      [grupo]: { [id]: { partidas: increment(1), [u.isAnonymous ? 'invitado' : 'cuenta']: increment(1), [idioma]: increment(1) } },
      actualizado: serverTimestamp(),
    }, { merge: true })
  } catch { /* no crítico */ }
}
