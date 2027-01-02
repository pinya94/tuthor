import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { authErrorKey, TEXTO_ERROR } from '../lib/authErrors'
import { CHILD_CODE_LOGIN_ENABLED } from '../lib/childCode'
import { guardarAlEntrar } from '../lib/activity'
import { abrirCaja } from '../lib/caja'
import { trackEvent } from '../lib/analytics'
import { estaInsertado, WEB } from '../lib/insertado'
import { soloTema } from '../lib/temaEnDireccion'
import EntrarConGoogle from './EntrarConGoogle'
import CajaDibujo from './caja/CajaDibujo'

// Una sola forma de entrar mientras CHILD_CODE_LOGIN_ENABLED esté a false
// (ver lib/childCode.js): Google (EntrarConGoogle.jsx). El modo código —el hijo
// entra en la misma cuenta sin contraseña, en modo restringido
// (api/child-login.js)— sigue aquí, escondido, no borrado: con el muro apagado,
// jugar ya no exige la cuenta del padre, así que no hace falta esa puerta de
// entrada. No hay registro con email y contraseña a propósito: una contraseña
// más que recordar, que recuperar y que se acaba compartiendo con el crío.

// `onSuccess` se llama tras entrar de verdad, en lugar de onClose. Sin él, el
// usuario acaba donde estaba: el niño que teclea su código se queda mirando la
// landing de venta, y quien inicia sesión para pagar tiene que volver a pulsar
// el plan. Cerrar el modal no es lo mismo que haber entrado.
// `sitio`: desde qué botón se abre (SITIOS de lib/pruebaRegistro.js), para /admin.
// `novedadesInicial`: ver EntrarConGoogle.
// `actividad`: la partida recién acabada; al entrar se guarda en la cuenta.
// `regalo`: anuncia la caja sorpresa. Con cualquiera de los dos, a quien se crea
// la cuenta se le abre su caja (components/caja) al terminar. Sin ninguno —un
// profesor, un código de clase, un pago— no se le corta lo que estaba haciendo:
// la caja le espera en la tienda.
// Se dibuja fuera de la página que la abre: dentro, el menú le tapaba el borde
// de arriba en un móvil pequeño.
export default function AuthModal(props) {
  return createPortal(estaInsertado() ? <EntrarEnTuthor onClose={props.onClose} /> : <Ventana {...props} />, document.body)
}

// Con el juego dentro de otra web (aula virtual, blog), el navegador no deja
// entrar con Google: se juega sin cuenta y, para guardar, se abre Tuthor.
function EntrarEnTuthor({ onClose }) {
  const t = useLang()
  const tr = t?.tr ?? (o => o.es)
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60" onClick={onClose}>
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#0d0d1a] p-6 text-center" onClick={e => e.stopPropagation()}>
        <h2 className="text-xl font-black text-white">{tr({ es: 'Aquí juegas sin cuenta', en: 'You can play here without an account', ca: 'Aquí jugues sense compte' })}</h2>
        <p className="text-white/60 text-sm mt-2 mb-5">{tr({ es: 'Para guardar tus monedas y tu racha, abre el juego en Tuthor y entra allí.', en: 'To save your coins and streak, open the game on Tuthor and sign in there.', ca: 'Per desar les monedes i la ratxa, obre el joc a Tuthor i entra allà.' })}</p>
        <a href={WEB + window.location.pathname + soloTema(window.location.search)} target="_blank" rel="noopener" onClick={onClose} className="block w-full py-3 rounded-xl bg-[#EDAE49] hover:bg-amber-300 text-black font-black transition-colors">{tr({ es: 'Abrir en Tuthor ↗', en: 'Open in Tuthor ↗', ca: 'Obre a Tuthor ↗' })}</a>
        <button type="button" onClick={onClose} className="mt-3 text-white/55 hover:text-white text-sm font-semibold">{tr({ es: 'Seguir jugando aquí', en: 'Keep playing here', ca: 'Continuar jugant aquí' })}</button>
      </div>
    </div>
  )
}

function Ventana({ sitio, onClose, onSuccess, defaultMode = 'login', novedadesInicial = false, actividad, regalo = false }) {
  const { loginWithChildCode } = useAuth()
  const { tr = o => o.es } = useLang() // puede montarse fuera del LangProvider: cae al español
  const done = onSuccess ?? onClose
  const [desde] = useState(() => Date.now())

  // CHILD_CODE_LOGIN_ENABLED=false fuerza 'login' pase lo que sea defaultMode:
  // sin esto, un caller que aún pidiera defaultMode="child" (ninguno lo hace
  // hoy) colaría el modo escondido por la puerta de atrás.
  const [mode, setMode]         = useState(CHILD_CODE_LOGIN_ENABLED ? defaultMode : 'login') // login | child
  const [code, setCode]         = useState('')
  const [loading, setLoading]   = useState(false)
  const [errorKey, setErrorKey] = useState('')

  // Escape cierra. Antes solo se salía clicando el fondo, que no es evidente
  // ni alcanzable con teclado: quien abría el modal sin querer (los botones
  // de Pro lo abren) se quedaba encerrado salvo que adivinara dónde pinchar.
  useEffect(() => {
    if (!onClose) return
    const onKey = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  // Embudo del registro: abre el cuadro → pulsa Google → sign_up (AuthContext)
  useEffect(() => { trackEvent('registro_abre', { desde: window.location.pathname }) }, [])

  function switchMode(next) {
    setMode(next); setErrorKey(''); setCode('')
  }

  function haEntrado({ nueva }) {
    guardarAlEntrar(actividad, desde)
    done()
    if (nueva && (regalo || actividad)) abrirCaja({ actividad, espera: true })
  }

  async function handleChildSubmit(e) {
    e.preventDefault()
    setLoading(true); setErrorKey('')
    try {
      await loginWithChildCode(code)
      done()
    } catch (err) {
      setErrorKey(authErrorKey(err))
    } finally {
      setLoading(false)
    }
  }

  const isChild = mode === 'child'

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 text-left" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div role="dialog" aria-modal="true" aria-labelledby="auth-titulo"
        className="relative bg-[#0d0d1a] border border-white/10 rounded-2xl w-full max-w-sm max-h-full overflow-y-auto shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="px-6 pt-7 pb-6 text-center">
          {regalo && !isChild ? <CajaDibujo className="caja-viva w-24 mx-auto mb-3" /> : <span className="text-4xl block mb-3">{isChild ? '🧒' : '📚'}</span>}
          <h2 id="auth-titulo" className="text-xl font-black text-white mb-1">
            {isChild
              ? tr({ es: 'Entrar con tu código', en: 'Sign in with your code', ca: 'Entrar amb el teu codi' })
              : tr({ es: 'Acceder a Tuthor', en: 'Sign in to Tuthor', ca: 'Accedir a Tuthor' })}
          </h2>
          <p className="text-white/60 text-sm mb-5">
            {isChild
              ? tr({ es: 'El código que te han dado tus padres. No hace falta contraseña.', en: 'The code your parents gave you. No password needed.', ca: 'El codi que t’han donat els teus pares. No cal contrasenya.' })
              : regalo
                ? tr({ es: '¿Cuenta nueva? Te llevas una caja sorpresa: un avatar, un marco o un banner gratis.', en: 'New here? You get a surprise box: a free avatar, frame or banner.', ca: 'Compte nou? T’emportes una caixa sorpresa: un avatar, un marc o un banner gratis.' })
                : tr({ es: 'Guarda tu progreso, rachas y puntuaciones', en: 'Save your progress, streaks and scores', ca: 'Desa el teu progrés, ratxes i puntuacions' })}
          </p>

          {isChild ? (
            <form onSubmit={handleChildSubmit} className="space-y-3">
              {/* Mayúsculas y monoespaciada: el código se copia a mano y así no
                  se confunden caracteres. Los guiones y espacios los limpia el
                  servidor, no hace falta acertar el formato exacto. */}
              <input type="text" required value={code} onChange={e => setCode(e.target.value)}
                autoComplete="off" autoCapitalize="characters" autoCorrect="off" spellCheck={false}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 font-mono tracking-[0.2em] text-center uppercase text-white placeholder-white/25 outline-none focus:border-violet-500 transition-colors"
                placeholder="XXXX-XXXX-XXXX" />

              {errorKey && (
                <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2 text-left">
                  {tr(TEXTO_ERROR[errorKey] ?? TEXTO_ERROR.unknown)}
                </p>
              )}

              <button type="submit" disabled={loading}
                className="w-full py-3.5 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-black rounded-xl transition-colors text-sm">
                {loading
                  ? tr({ es: 'Un momento…', en: 'One moment…', ca: 'Un moment…' })
                  : tr({ es: 'Entrar', en: 'Sign in', ca: 'Entrar' })}
              </button>
            </form>
          ) : <EntrarConGoogle sitio={sitio} onEntrar={haEntrado} novedadesInicial={novedadesInicial} />}

          {CHILD_CODE_LOGIN_ENABLED && (
            <div className="mt-6 pt-4 border-t border-white/5">
              <button onClick={() => switchMode(isChild ? 'login' : 'child')}
                className="text-violet-400 hover:text-violet-300 text-xs font-bold transition-colors">
                {isChild
                  ? tr({ es: '← Soy el padre o la madre', en: '← I’m the parent', ca: '← Soc el pare o la mare' })
                  : tr({ es: '🧒 Soy peque: entrar con mi código', en: '🧒 I’m a kid: sign in with my code', ca: '🧒 Soc petit: entrar amb el meu codi' })}
              </button>
            </div>
          )}
        </div>

        <button onClick={onClose} aria-label={tr({ es: 'Cerrar', en: 'Close', ca: 'Tancar' })}
          className="absolute top-2 right-2 w-10 h-10 grid place-items-center text-white/40 hover:text-white/80 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  )
}
