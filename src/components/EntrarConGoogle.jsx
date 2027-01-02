// Entrar o registrarse con Google: el botón, la casilla de novedades y lo que
// hay que decir ANTES de guardar los datos de nadie. Lo usan AuthModal y la caja
// sorpresa. Es el único sitio desde el que se crea una cuenta: el aviso legal
// vive aquí para que no se pueda quedar fuera.
import { useEffect, useRef, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { alVolver } from '../lib/alVolver'
import { codigoError, errorGoogle, TEXTO_CERRADA, TEXTO_ERROR } from '../lib/authErrors'
import { esNavegadorDeApp } from '../lib/navegadorApp'
import { auth } from '../lib/firebase'
import { setNovedades } from '../lib/novedades'
import { trackEvent } from '../lib/analytics'
import { apuntarSitio } from '../lib/pruebaRegistro'

const EnlaceApp = ({ tr }) => {
  const [copiado, setCopiado] = useState(false)
  const copia = () => navigator.clipboard?.writeText(window.location.href).then(() => setCopiado(true)).catch(() => {})
  return (
    <div className="mb-3 rounded-xl bg-amber-400/10 border border-amber-400/30 px-3 py-2.5 text-left text-amber-100 text-xs leading-snug">
      {tr({ es: 'Google no deja entrar desde el navegador de otra app. Abre esta página en Chrome o Safari.', en: 'Google doesn’t allow sign-in from inside another app. Open this page in Chrome or Safari.', ca: 'Google no deixa entrar des del navegador d’una altra app. Obre aquesta pàgina a Chrome o Safari.' })}{' '}
      <button type="button" onClick={copia} className="font-bold underline">
        {copiado ? tr({ es: '¡Copiado!', en: 'Copied!', ca: 'Copiat!' }) : tr({ es: 'Copiar enlace', en: 'Copy link', ca: 'Copiar enllaç' })}
      </button>
    </div>
  )
}

// sitio: desde dónde se llega (SITIOS de lib/pruebaRegistro.js), para saber en
// /admin por dónde se registra la gente y en qué paso se queda.
// onEntrar({ nueva }): tras entrar de verdad; nueva = cuenta recién creada. Si
// devuelve una promesa, el botón sigue ocupado hasta que acabe.
// novedadesInicial: la casilla sale marcada solo si la persona ya lo ha pedido
// (botón «Crea tu cuenta y te avisamos»); si no, desmarcada, como exige el
// consentimiento (RGPD: nada premarcado).
export default function EntrarConGoogle({ sitio, onEntrar, novedadesInicial = false, compacto = false }) {
  const { loginWithGoogle } = useAuth()
  const { tr = o => o.es, lang = 'es' } = useLang() // puede montarse fuera del LangProvider
  const [ocupado, setOcupado] = useState(false)
  const [error, setError] = useState(null)
  const [cerrada, setCerrada] = useState(false) // ha vuelto de Google sin entrar
  const [novedades, setCasilla] = useState(!!novedadesInicial)
  const [enApp] = useState(() => esNavegadorDeApp())
  const intento = useRef(0) // al repetir, lo que diga el intento anterior ya no cuenta

  useEffect(() => { apuntarSitio(sitio, 'abre') }, [sitio])

  async function entrar() {
    const este = ++intento.current
    setOcupado(true); setError(null); setCerrada(false)
    trackEvent('registro_google', { desde: window.location.pathname })
    apuntarSitio(sitio, 'google')
    const vuelve = () => { apuntarSitio(sitio, 'cierra'); setCerrada(true); setOcupado(false) }
    const deja = alVolver(vuelve)
    try {
      const r = await loginWithGoogle()
      deja(); setCerrada(false); setOcupado(true)
      apuntarSitio(sitio, r?.nueva ? 'nueva' : 'vuelve')
      // Solo apunta si la casilla está marcada; desmarcada no da de baja a nadie
      if (novedades && auth.currentUser && !auth.currentUser.isAnonymous) await setNovedades(auth.currentUser.uid, true).catch(() => {})
      await onEntrar?.({ nueva: !!r?.nueva })
    } catch (err) {
      if (este !== intento.current) return
      const clave = errorGoogle(err)
      if (!clave) return vuelve()
      trackEvent('registro_error', { codigo: err?.code ?? 'desconocido' })
      apuntarSitio(sitio, 'falla', codigoError(err))
      setCerrada(false); setError(clave)
    } finally {
      deja()
      if (este === intento.current) setOcupado(false)
    }
  }

  return (
    <>
      {enApp && <EnlaceApp tr={tr} />}
      <button type="button" onClick={entrar} disabled={ocupado}
        className={`w-full flex items-center justify-center gap-3 bg-white hover:bg-gray-100 text-gray-800 font-bold rounded-xl transition-colors disabled:opacity-50 text-base ${compacto ? 'py-3' : 'py-3.5'}`}>
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </svg>
        {ocupado
          ? tr({ es: 'Un momento…', en: 'One moment…', ca: 'Un moment…' })
          : tr({ es: 'Continuar con Google', en: 'Continue with Google', ca: 'Continuar amb Google' })}
      </button>

      {cerrada && (
        <p role="status" className={`text-amber-100 text-left leading-snug bg-amber-400/10 border border-amber-400/30 rounded-lg px-3 py-2 ${compacto ? 'mt-2.5 text-xs' : 'mt-3 text-[13px]'}`}>{tr(TEXTO_CERRADA)}</p>
      )}
      {error && (
        <p role="alert" className="mt-3 text-red-300 text-sm bg-red-500/10 border border-red-500/25 rounded-lg px-3 py-2">{tr(TEXTO_ERROR[error])}</p>
      )}

      <label className={`flex items-start gap-2.5 text-left cursor-pointer rounded-xl bg-white/[0.04] border border-white/10 ${compacto ? 'mt-2.5 px-3 py-2' : 'mt-4 px-3 py-2.5'}`}>
        <input type="checkbox" checked={novedades} onChange={e => setCasilla(e.target.checked)}
          className="mt-0.5 w-4 h-4 accent-violet-500 shrink-0" />
        <span className={`text-white/70 leading-snug ${compacto ? 'text-[11px]' : 'text-xs'}`}>
          <strong className="text-white/90">{tr({ es: 'Avisadme de juegos nuevos', en: 'Tell me about new games', ca: 'Aviseu-me de jocs nous' })}</strong>
          {' · '}{tr({ es: 'Solo correos informativos, sin publicidad. Te das de baja cuando quieras.', en: 'Only informative emails, no advertising. Unsubscribe whenever you like.', ca: 'Només correus informatius, sense publicitat. Et dones de baixa quan vulguis.' })}
        </span>
      </label>

      <p className={`text-white/60 ${compacto ? 'mt-2 text-[11px] leading-snug' : 'mt-4 text-xs leading-relaxed'}`}>
        {tr({
          es: 'Guardaremos tu nombre, tu correo, tu foto y tus partidas. En los rankings sales solo con tu nombre de pila. Si tienes menos de 14 años, pide a tu madre, padre o tutor que cree la cuenta contigo.',
          en: 'We will store your name, email, photo and games. Leaderboards only show your first name. If you are under 14, ask a parent or guardian to create the account with you.',
          ca: 'Desarem el teu nom, el teu correu, la teva foto i les teves partides. Als rànquings surts només amb el teu nom de pila. Si tens menys de 14 anys, demana a la teva mare, pare o tutor que creï el compte amb tu.',
        })}{' '}
        <a href={lang === 'es' ? '/privacidad' : `/${lang}/privacidad`} target="_blank" rel="noopener" className="underline hover:text-white">
          {tr({ es: 'Privacidad', en: 'Privacy', ca: 'Privacitat' })}
        </a>
      </p>
    </>
  )
}
