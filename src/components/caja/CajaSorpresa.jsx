// La caja sorpresa abriéndose, a pantalla completa (qué da y a quién:
// lib/caja.js). Se descarga solo al abrirla; la monta CajaHost.
//
//   cerrada  sale sola al crear la cuenta y espera a que la toquen
//   agita    tres sacudidas. La luz sube de color hasta la rareza que toca:
//            azul (básico) → violeta (raro) → dorado (legendario)
//   estalla  la tapa sale volando con unos cuantos objetos de la tienda y sube
//            el premio
//   premio   con cuenta, ya es suyo; sin ella, cómo quedárselo
//
// Tocar la caja acelera. Con «menos movimiento» pasa directa al premio.
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useLang } from '../../context/LangContext'
import { reclamarCaja, repasaRankings, equiparItem, guardarAlEntrar } from '../../lib/activity'
import { premioDe, marcaVista, textoProbabilidades, PREMIOS } from '../../lib/caja'
import { nombreDePila } from '../../lib/apodoAuto'
import { miles } from '../../lib/numeros'
import { auth } from '../../lib/firebase'
import { trackEvent } from '../../lib/analytics'
import { BANNER_BY_ID, CATEGORIAS, DEFAULT_AVATAR_EMOJI, RAREZA_BY_ID } from '../../data/cosmetics'
import EntrarConGoogle from '../EntrarConGoogle'
import ChipRareza from '../cosmeticos/ChipRareza'
import FilaRanking from '../cosmeticos/FilaRanking'
import CajaDibujo from './CajaDibujo'
import PremioDibujo from './PremioDibujo'
import CSS from './cajaSorpresa.css?inline'

const SUBE = ['basico', 'raro', 'legendario']
const quieto = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
const azar = (a, b) => a + Math.random() * (b - a)

// Confeti y objetos que salen de la caja: cada uno con su arco (variables CSS)
const arco = (x, y, cae, t, d, r) => ({ '--x': `${Math.round(x)}px`, '--y': `${Math.round(-y)}px`, '--c': `${Math.round(cae)}px`, '--t': `${Math.round(t)}ms`, '--d': `${Math.round(d)}ms`, '--r': `${Math.round(r)}deg` })
const hazConfeti = n => Array.from({ length: n }, (_, i) => ({ c: i % 6, ancho: i % 3 ? 7 : 11, alto: i % 3 ? 12 : 7, arco: arco(azar(-210, 210), azar(120, 330), azar(160, 320), azar(1500, 2500), azar(0, 160), azar(-700, 700)) }))
const COLORES = ['var(--luz)', '#edae49', '#ffffff', '#8b5cf6', '#38bdf8', '#f472b6']

export default function CajaSorpresa({ uid, actividad, vista = false, espera = false, onClose }) {
  const { user } = useAuth()
  const { lang, tr, localPath } = useLang()
  const enTienda = useLocation().pathname.endsWith('/tienda')
  const [invitado] = useState(() => !user && !!uid)

  const [premio, setPremio] = useState(() => (invitado ? premioDe(uid) : null))
  const [suyo, setSuyo] = useState(null) // lo que devuelve reclamarCaja
  const [fallo, setFallo] = useState(false)
  const [guardada, setGuardada] = useState(false) // la partida, ya en la cuenta
  const [fase, setFase] = useState(vista ? 'premio' : espera ? 'cerrada' : 'agita')
  const [golpe, setGolpe] = useState(0)
  const [lista, setLista] = useState(false) // ya puede estallar (falta saber el premio)
  const raiz = useRef(null), titulo = useRef(null), escena = useRef(null), centro = useRef(null)
  const reclamo = useRef(null)
  const [abierta] = useState(() => Date.now())
  const [confeti] = useState(() => hazConfeti(34))
  const [salen] = useState(() => PREMIOS.filter(p => p.cat !== 'banners').sort(() => Math.random() - 0.5).slice(0, 7))
  const objetos = useMemo(() => salen.filter(p => p !== premio).slice(0, 6), [salen, premio])

  // Con cuenta se reclama nada más abrirla: si la cierra a medias, ya es suya
  const reclama = useCallback((quien, visto) => {
    reclamo.current ??= reclamarCaja(quien, visto)
    return reclamo.current.then(r => { setPremio(r.premio); setSuyo(r); setFallo(false); return r })
      .catch(e => { reclamo.current = null; setFallo(true); throw e })
  }, [])
  useEffect(() => {
    if (!invitado && user && !suyo && fase !== 'cerrada') reclama(user.uid, premio).catch(() => {})
  }, [fase]) // eslint-disable-line react-hooks/exhaustive-deps

  // Las tres sacudidas
  useEffect(() => {
    if (fase !== 'agita') return
    if (quieto()) { const t = setTimeout(() => setLista(true), 0); return () => clearTimeout(t) }
    const ts = [[650, 1], [1250, 2], [1850, 3]].map(([ms, g]) => setTimeout(() => setGolpe(g), ms))
    ts.push(setTimeout(() => setLista(true), 2450))
    return () => ts.forEach(clearTimeout)
  }, [fase])
  if (fase === 'agita' && lista && (premio || suyo)) setFase(quieto() || !premio ? 'premio' : 'estalla')
  useEffect(() => {
    if (fase !== 'estalla') return
    const t = setTimeout(() => setFase('premio'), 950)
    return () => clearTimeout(t)
  }, [fase])
  useEffect(() => {
    if (fase !== 'premio') return
    if (invitado) marcaVista(uid)
    trackEvent('caja_premio', { rareza: premio?.rareza ?? 'ninguna', con_cuenta: !invitado })
  }, [fase]) // eslint-disable-line react-hooks/exhaustive-deps
  // Que un lector de pantalla lea lo que ha salido, y luego que ya es suyo
  useEffect(() => { if (fase === 'premio') titulo.current?.focus({ preventScroll: true }) }, [fase, suyo])

  // Al salir el texto del premio, la escena sube: que llegue rodando y no de golpe
  useLayoutEffect(() => {
    const r = escena.current.getBoundingClientRect(), y = r.top + r.height / 2
    const baja = centro.current === null ? 0 : centro.current - y
    centro.current = y
    if (fase === 'premio' && Math.abs(baja) > 4 && !quieto()) escena.current.animate([{ transform: `translateY(${baja}px)` }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.3, .8, .3, 1)' })
  }, [fase])

  // Teclado: Escape cierra y el tabulador no se escapa de la caja
  useEffect(() => {
    const antes = document.activeElement
    raiz.current?.focus({ preventScroll: true })
    const tecla = e => {
      if (e.key === 'Escape') return onClose()
      if (e.key !== 'Tab' || !raiz.current) return
      const foco = [...raiz.current.querySelectorAll('a[href], button:not(:disabled), input')]
      const i = foco.indexOf(document.activeElement)
      if (e.shiftKey ? i <= 0 : i === foco.length - 1) { e.preventDefault(); foco.at(e.shiftKey ? -1 : 0)?.focus() }
    }
    window.addEventListener('keydown', tecla)
    return () => { window.removeEventListener('keydown', tecla); antes?.focus?.({ preventScroll: true }) }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Acaba de entrar con Google desde aquí: se lleva el premio y la partida
  async function alEntrar() {
    const quien = auth.currentUser?.uid
    if (!quien) return
    const r = await reclama(quien, premio).catch(() => null)
    guardarAlEntrar(actividad, abierta).then(ok => { setGuardada(ok); if (r?.puesto) repasaRankings(quien, r.premio) })
  }

  // La luz empieza siempre azul y solo sube hasta lo que toca de verdad
  const nivel = fase === 'agita' ? Math.min(Math.max(golpe - 1, 0), SUBE.indexOf(premio?.rareza ?? 'basico')) : SUBE.indexOf(premio?.rareza ?? 'basico')
  const luz = RAREZA_BY_ID[SUBE[Math.max(nivel, 0)]].color
  const acelera = () => { if (fase === 'cerrada') setFase('agita'); else if (fase === 'agita') setLista(true) }

  // Lo que se ve en su fila del ranking: lo que ya lleva y, encima, el premio
  const lleva = suyo?.lleva ?? {}
  const con = premio && !suyo?.yaAbierta ? { ...lleva, [CATEGORIAS[premio.cat].lleva]: CATEGORIAS[premio.cat].valor(premio.it) } : lleva
  const nombre = suyo ? nombreDePila(user?.displayName) ?? tr({ es: 'Tú', en: 'You', ca: 'Tu' }) : tr({ es: 'Tu nombre', en: 'Your name', ca: 'El teu nom' })
  const puntos = actividad?.type === 'juego' && actividad.score > 0 ? miles(actividad.score, lang) : null
  const monedas = actividad?.coinsEarned > 0 ? actividad.coinsEarned : 0
  const abriendo = fase === 'cerrada' || fase === 'agita'

  return (
    <div ref={raiz} tabIndex={-1} role="dialog" aria-modal="true" aria-label={tr({ es: 'Caja sorpresa', en: 'Surprise box', ca: 'Caixa sorpresa' })}
      className="cs fixed inset-0 z-[100] text-white outline-none" data-fase={fase} data-golpe={fase === 'agita' ? golpe : undefined} data-rareza={premio?.rareza} style={{ '--luz': luz }}>
      <style>{CSS}</style>
      <div className="cs-lienzo relative min-h-full flex flex-col items-center justify-center px-4 pt-4 pb-[calc(1rem_+_var(--alto-cookies,0px))]">
        <div ref={escena} className="cs-escena" onClick={acelera} aria-hidden="true">
          <span className="cs-rayos" /><span className="cs-halo" />
          {!vista && fase !== 'premio' && (
            <span className="cs-caja">
              <span className="cs-haz" />
              <CajaDibujo className={fase === 'cerrada' ? 'caja-viva w-full' : 'w-full'} />
            </span>
          )}
          {!vista && (fase === 'estalla' || fase === 'premio') && (
            <>
              <span className="cs-destello" />
              {objetos.map((p, i) => <span key={p.it.id} className="cs-vuelo" style={arco((i % 2 ? 1 : -1) * (60 + i * 24), 170 + ((i * 53) % 90), 300, 1500, i * 55, (i % 2 ? 1 : -1) * 40)}><PremioDibujo premio={p} px={50} /></span>)}
              {confeti.map((c, i) => <span key={i} className="cs-vuelo" style={c.arco}><i style={{ width: c.ancho, height: c.alto, background: COLORES[c.c] }} /></span>)}
            </>
          )}
          {premio && (fase === 'estalla' || fase === 'premio') && (
            <span key={premio.it.id} className={`cs-premio cs-${premio.cat} ${vista ? 'cs-ya' : ''}`}>
              {[0, 1, 2, 3, 4].map(i => <span key={i} className="cs-chispa" data-i={i} />)}
              <PremioDibujo premio={premio} px={148} className="cs-pieza" />
            </span>
          )}
        </div>

        <div className="relative w-full max-w-[25rem] text-center cs-panel" key={abriendo || fase === 'estalla' ? 'abre' : suyo ? 'suyo' : 'premio'}>
          {abriendo || fase === 'estalla' ? (
            <>
              <p className="text-2xl font-black">{fase === 'cerrada' ? tr({ es: 'Tu caja sorpresa', en: 'Your surprise box', ca: 'La teva caixa sorpresa' }) : tr({ es: '¿Qué te tocará?', en: 'What will you get?', ca: 'Què et tocarà?' })}</p>
              {fase === 'cerrada' && (
                <button type="button" onClick={acelera} className="mt-4 bg-amber-400 hover:bg-amber-300 text-black font-black text-lg rounded-xl px-8 py-3">{tr({ es: 'Abrir mi caja', en: 'Open my box', ca: 'Obrir la caixa' })}</button>
              )}
              {fallo ? (
                <p role="alert" className="mt-4 text-white/80 text-sm">
                  {tr({ es: 'No hay conexión y no se ha podido abrir.', en: 'You’re offline, so we couldn’t open it.', ca: 'No hi ha connexió i no s’ha pogut obrir.' })}{' '}
                  <button type="button" className="underline font-bold text-white" onClick={() => reclama(user.uid, premio).catch(() => {})}>{tr({ es: 'Probar otra vez', en: 'Try again', ca: 'Torna-ho a provar' })}</button>
                </p>
              ) : (
                <p className="mt-3 text-white/60 text-xs leading-relaxed">
                  {tr({ es: 'Siempre toca algo:', en: 'There’s always a prize:', ca: 'Sempre toca alguna cosa:' })} {textoProbabilidades(tr)}.<br />
                  {tr({ es: 'Una por cuenta. No se compra ni se repite.', en: 'One per account. It can’t be bought or repeated.', ca: 'Una per compte. No es compra ni es repeteix.' })}
                </p>
              )}
            </>
          ) : (
            <>
              {premio && !suyo?.yaAbierta && <ChipRareza rareza={RAREZA_BY_ID[premio.rareza]} />}
              <h2 ref={titulo} tabIndex={-1} className="mt-1 text-3xl font-black leading-tight outline-none">
                {!premio ? tr({ es: '¡Ya lo tienes todo!', en: 'You already have everything!', ca: 'Ja ho tens tot!' })
                  : suyo?.yaAbierta ? tr({ es: 'Esta cuenta ya abrió su caja', en: 'This account already opened its box', ca: 'Aquest compte ja va obrir la caixa' })
                  : suyo ? tr({ es: '¡Es tuyo!', en: 'It’s yours!', ca: 'És teu!' })
                  : tr(premio.it.name)}
              </h2>
              {premio && (
                <p className="text-white/70 text-sm mt-0.5">
                  {suyo?.yaAbierta ? tr({ es: `Hay una por cuenta, y te tocó «${tr(premio.it.name)}». Todo lo tuyo sigue ahí.`, en: `There’s one per account, and you got “${tr(premio.it.name)}”. Everything you had is still there.`, ca: `N’hi ha una per compte, i et va tocar «${tr(premio.it.name)}». Tot el teu continua aquí.` })
                    : suyo ? `${tr(premio.it.name)} · ${suyo.puesto ? tr({ es: 'ya lo llevas puesto', en: 'you’re already wearing it', ca: 'ja el portes posat' }) : tr({ es: 'guardado en tu cuenta', en: 'saved to your account', ca: 'desat al teu compte' })}`
                    : `${tr({ es: 'Un', en: 'A new', ca: 'Un' })} ${tr(CATEGORIAS[premio.cat].uno)} · ${tr({ es: 'en la tienda cuesta', en: 'in the shop it costs', ca: 'a la botiga costa' })} ${miles(premio.it.price, lang)} ${tr({ es: 'monedas', en: 'coins', ca: 'monedes' })}`}
                </p>
              )}

              <p className="text-white/50 text-[11px] font-bold mt-3 mb-1 text-left">{suyo ? tr({ es: 'Así te ven en el ranking', en: 'How others see you on the leaderboard', ca: 'Així et veuen al rànquing' }) : tr({ es: 'Así saldrías en el ranking', en: 'How you’d look on the leaderboard', ca: 'Així sortiries al rànquing' })}</p>
              <FilaRanking className={suyo ? 'cs-fila-nueva' : ''} banner={BANNER_BY_ID[con.equippedBanner]} emoji={con.equippedAvatar ?? DEFAULT_AVATAR_EMOJI} frameId={con.equippedFrame ?? 'default'} nombre={nombre} puntos={puntos} />

              {suyo ? (
                <>
                  {monedas > 0 && <p className={`text-emerald-300 text-sm font-bold mt-3 transition-opacity ${guardada ? '' : 'opacity-0'}`} aria-hidden={!guardada}>✓ {monedas === 1 ? tr({ es: 'Partida guardada: +1 moneda', en: 'Game saved: +1 coin', ca: 'Partida desada: +1 moneda' }) : tr({ es: `Partida guardada: +${monedas} monedas`, en: `Game saved: +${monedas} coins`, ca: `Partida desada: +${monedas} monedes` })}</p>}
                  {premio && !suyo.puesto && !suyo.yaAbierta && (
                    <button type="button" onClick={() => { setSuyo({ ...suyo, puesto: true }); equiparItem(user.uid, premio.cat, premio.it).catch(() => setSuyo(suyo)) }}
                      className="mt-4 w-full bg-violet-600 hover:bg-violet-500 font-black rounded-xl py-3">{tr({ es: 'Ponérmelo', en: 'Wear it', ca: 'Posar-me’l' })}</button>
                  )}
                  <button type="button" onClick={onClose} className="mt-4 w-full bg-amber-400 hover:bg-amber-300 text-black font-black rounded-xl py-3.5 text-lg">
                    {actividad ? tr({ es: 'Seguir jugando', en: 'Keep playing', ca: 'Continuar jugant' }) : tr({ es: 'Seguir', en: 'Continue', ca: 'Continuar' })}
                  </button>
                  {!enTienda && <Link to={localPath('/tienda')} onClick={onClose} className="block py-3 text-white/70 hover:text-white text-sm font-bold">{tr({ es: 'Ver qué más hay en la tienda', en: 'See what else is in the shop', ca: 'Veure què més hi ha a la botiga' })} →</Link>}
                </>
              ) : (
                <>
                  <p className="font-black text-base mt-3 mb-2">{tr({ es: 'Crea tu cuenta gratis y es tuyo', en: 'Create your free account and it’s yours', ca: 'Crea el teu compte gratis i és teu' })}</p>
                  {fallo
                    ? <button type="button" onClick={alEntrar} className="w-full bg-amber-400 text-black font-black rounded-xl py-3">{tr({ es: 'Guardar mi premio', en: 'Save my prize', ca: 'Desar el meu premi' })}</button>
                    : <EntrarConGoogle sitio="caja" compacto onEntrar={alEntrar} />}
                  <button type="button" onClick={onClose} className="mt-1 py-2 px-4 text-white/60 hover:text-white text-sm font-bold">{tr({ es: 'Ahora no', en: 'Not now', ca: 'Ara no' })}</button>
                </>
              )}
            </>
          )}
        </div>
      </div>
      <button type="button" onClick={onClose} aria-label={tr({ es: 'Cerrar', en: 'Close', ca: 'Tancar' })} className="absolute top-3 right-3 w-10 h-10 grid place-items-center rounded-full bg-black/30 text-white/70 hover:text-white">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
    </div>
  )
}
