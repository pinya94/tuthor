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

// Partidas EMPEZADAS (9-dic-2026): se apuntan cuando la pantalla de inicio del
// juego desaparece sin cambiar de página, es decir, al pulsar Jugar
// (components/PieJuego.jsx). Van por ruta del juego (`entradas.{slug}`), no
// por gameId, porque varios ids comparten página; /admin junta las terminadas
// por ruta para comparar. En desarrollo no se apunta nada: el servidor local
// escribe en la base de datos de producción.
export async function registrarEmpezada(slug, lang = 'es') {
  try {
    if (!slug) return
    if (import.meta.env.DEV) { console.debug('[estadisticas] empezada', slug, lang); return }
    const u = auth.currentUser ?? await sesionInvitado()
    if (!u) return
    const idioma = lang === 'en' || lang === 'ca' ? lang : 'es'
    await setDoc(doc(db, '_estadisticas', fechaEspana()), {
      entradas: { [slug]: { empezadas: increment(1), [idioma]: increment(1) } },
      actualizado: serverTimestamp(),
    }, { merge: true })
  } catch { /* no crítico */ }
}
