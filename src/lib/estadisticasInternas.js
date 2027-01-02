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
import { nivelActual } from './nivelPartida'

// El servidor local (npm run dev) escribe en la base de datos de producción:
// ahí no se apunta nada, solo se enseña en la consola. Los tests sí pasan.
const LOCAL = import.meta.env.DEV && import.meta.env.MODE !== 'test'

// partidas cuenta TODAS las pantallas finales (como hasta ahora: los datos
// viejos siguen valiendo); salidas, desde el 10-dic, las que el jugador cortó
// con «Terminar». Acabadas por el juego = partidas − salidas.
//
// Desde dic-2026 también el NIVEL, en los juegos que lo enseñan arriba
// (SelectorNivel): juegos.{id}.niveles.{nivel} al terminar,
// entradas.{slug}.niveles.{nivel} al empezar y entradas.{slug}.cambios.{nivel}
// al pasarse a ese nivel en plena partida.
export async function registrarPartida(tipo, id, lang = 'es', { salida = false } = {}) {
  try {
    if (!id) return
    if (LOCAL) { console.debug('[estadisticas] terminada', tipo, id, lang, salida ? '(salida con Terminar)' : ''); return } // el local escribe en producción
    const u = auth.currentUser ?? await sesionInvitado()
    if (!u) return
    const grupo = tipo === 'examen' ? 'examenes' : 'juegos'
    const nivel = tipo === 'examen' ? null : nivelActual()
    const idioma = lang === 'en' || lang === 'ca' ? lang : 'es'
    await setDoc(doc(db, '_estadisticas', fechaEspana()), {
      [grupo]: { [id]: { partidas: increment(1), [u.isAnonymous ? 'invitado' : 'cuenta']: increment(1), [idioma]: increment(1), ...(salida ? { salidas: increment(1) } : {}), ...(nivel ? { niveles: { [nivel]: increment(1) } } : {}) } },
      actualizado: serverTimestamp(),
    }, { merge: true })
  } catch { /* no crítico */ }
}

// Partidas EMPEZADAS (9-dic-2026): se apuntan al pulsar Jugar o «Jugar de
// nuevo» (la pantalla de inicio o la final desaparece sin cambiar de página,
// components/PieJuego.jsx). Van por ruta del juego (`entradas.{slug}`), no
// por gameId, porque varios ids comparten página; /admin junta las terminadas
// por ruta para comparar.
//   empezadas  cada partida, repetidas incluidas
//   personas   la primera partida de ese juego en esta visita
//   repiten    quien llega a la segunda partida del mismo juego en la visita
// La visita se cuenta en memoria (se pierde al recargar): nada en el
// dispositivo, ni cookies ni localStorage. En desarrollo no se apunta nada:
// el servidor local escribe en la base de datos de producción.
const JUGADAS_VISITA = {}

// Prueba de la invitación a registrarse (lib/pruebaRegistro.js):
// `registro.{variante|tienda}.{vistas|clics|google|altas}`, solo contadores.
export async function registrarInvitacion(variante, paso) {
  try {
    if (LOCAL) { console.debug('[estadisticas] invitación', variante, paso); return }
    if (!(auth.currentUser ?? await sesionInvitado())) return
    await setDoc(doc(db, '_estadisticas', fechaEspana()), {
      registro: { [variante]: { [paso]: increment(1) } },
      actualizado: serverTimestamp(),
    }, { merge: true })
  } catch { /* no crítico */ }
}

// Por dónde se registra la gente (lib/pruebaRegistro.js → apuntarSitio):
// `registro.sitios.{sitio}.{paso}` y, si algo falla, `registro.errores.{código}`.
// pasos: [{ sitio, paso, error? }]. Solo con sesión abierta: no se crea otra.
export const haySesion = () => LOCAL || !!auth.currentUser
export async function registrarSitios(pasos) {
  try {
    if (LOCAL) { for (const p of pasos) console.debug('[estadisticas] registro', p.sitio, p.paso, p.error ?? ''); return }
    const sitios = {}, errores = {}
    for (const { sitio, paso, error } of pasos) {
      (sitios[sitio] ??= {})[paso] = increment(1)
      if (error) errores[error] = increment(1)
    }
    await setDoc(doc(db, '_estadisticas', fechaEspana()), {
      registro: { sitios, ...(Object.keys(errores).length ? { errores } : {}) },
      actualizado: serverTimestamp(),
    }, { merge: true })
  } catch { /* no crítico */ }
}

export async function registrarEmpezada(slug, lang = 'es') {
  try {
    if (!slug) return
    const n = (JUGADAS_VISITA[slug] = (JUGADAS_VISITA[slug] ?? 0) + 1)
    const nivel = nivelActual()
    if (LOCAL) { console.debug('[estadisticas] empezada', slug, lang, nivel ?? 'sin nivel', `(${n}.ª en esta visita)`); return }
    const u = auth.currentUser ?? await sesionInvitado()
    if (!u) return
    const idioma = lang === 'en' || lang === 'ca' ? lang : 'es'
    await setDoc(doc(db, '_estadisticas', fechaEspana()), {
      entradas: { [slug]: {
        empezadas: increment(1), [idioma]: increment(1),
        ...(n === 1 ? { personas: increment(1) } : {}),
        ...(n === 2 ? { repiten: increment(1) } : {}),
        ...(nivel ? { niveles: { [nivel]: increment(1) } } : {}),
      } },
      actualizado: serverTimestamp(),
    }, { merge: true })
  } catch { /* no crítico */ }
}

// Se cambia de nivel en plena partida (no cuenta como otra empezada).
export async function registrarCambioNivel(nivel, slug = window.location.pathname.match(/\/juegos\/([^/?#]+)/)?.[1]) {
  try {
    if (!slug || !/^[a-z]+$/i.test(nivel)) return
    if (LOCAL) { console.debug('[estadisticas] cambio de nivel', slug, nivel); return }
    if (!(auth.currentUser ?? await sesionInvitado())) return
    await setDoc(doc(db, '_estadisticas', fechaEspana()), {
      entradas: { [slug]: { cambios: { [nivel]: increment(1) } } },
      actualizado: serverTimestamp(),
    }, { merge: true })
  } catch { /* no crítico */ }
}
