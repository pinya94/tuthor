// La tienda es un probador: tocar un objeto lo prueba en el escaparate, sobre
// tu propio avatar, y el botón lo compra o lo pone. Así se ve cómo queda antes
// de gastar monedas. En el móvil, al bajar por la rejilla, una barra abajo
// sigue enseñando lo que pruebas con su botón.
//
// Desde el 25-dic-2026 también entra quien juega sin cuenta: se lo prueba todo
// (con un maniquí ya vestido) y abre su caja sorpresa; para quedarse algo, la
// cuenta. Sus visitas se cuentan en el canal «tienda» (lib/pruebaRegistro.js).
import { useDeferredValue, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { getStatsAndCosmetics, comprarItem, equiparItem } from '../lib/activity'
import { apuntarVista, apuntarClic } from '../lib/pruebaRegistro'
import { apodoDe, apodoTexto, nombreDePila } from '../lib/apodoAuto'
import { useInvitado } from '../lib/useInvitado'
import { miles } from '../lib/numeros'
import { CATEGORIAS, RAREZAS, rarezaDe, AVATAR_BY_ID, FRAME_BY_ID, BANNER_BY_ID } from '../data/cosmetics'
import AuthModal from '../components/AuthModal'
import AvatarFrame from '../components/AvatarFrame'
import AvatarDibujo from '../components/avatares/AvatarDibujo'
import BannerDibujo from '../components/cosmeticos/BannerDibujo'
import ChipRareza from '../components/cosmeticos/ChipRareza'
import FilaRanking from '../components/cosmeticos/FilaRanking'
import TarjetaCaja from '../components/caja/TarjetaCaja'
import SEOHead from '../components/SEOHead'
import { Moneda, Tienda as IconoTienda, Diana, Medalla, Acierto } from '../components/Iconos'

const SIN_NADA = { coins: 0 }
const MANIQUI = { avatares: AVATAR_BY_ID.av_fox, marcos: FRAME_BY_ID.fire, banners: BANNER_BY_ID.banner_galaxy }
const PESTANAS = [
  { id: 'avatares', label: { es: 'Avatares', en: 'Avatars', ca: 'Avatars' } },
  { id: 'marcos', label: { es: 'Marcos', en: 'Frames', ca: 'Marcs' } },
  { id: 'banners', label: { es: 'Banners', en: 'Banners', ca: 'Banners' } },
]

// Lo destacado cambia cada semana y pasa por todos los legendarios y míticos
// (salto de 11: que no sea divisor de cuántos hay, o repetiría unos pocos).
const LEGENDARIOS = Object.entries(CATEGORIAS).flatMap(([cat, c]) => c.items.filter(it => ['legendario', 'mitico'].includes(rarezaDe(it).id)).map(it => ({ cat, it })))

// El objetivo elegido se recuerda en este navegador: es una ayuda, no un dato
// de la cuenta. Clave por usuario; valor «categoría:id».
const claveObjetivo = uid => `tuthor_objetivo_tienda_${uid}`
const leeObjetivo = uid => { try { return localStorage.getItem(claveObjetivo(uid)) } catch { return null } }
const guardaObjetivo = (uid, v) => { try { localStorage.setItem(claveObjetivo(uid), v) } catch { /* sin almacenamiento: no se recuerda */ } }

const Precio = ({ n, className = '' }) => {
  const { lang, tr } = useLang()
  return <span className={`inline-flex items-center gap-1 tabular-nums ${className}`}><Moneda className="w-4 h-4" />{n ? miles(n, lang) : tr({ es: 'Gratis', en: 'Free', ca: 'Gratis' })}</span>
}

// Casilla de la rejilla: el dibujo del objeto, su nombre y su estado (en los
// banners, que son anchos, en una sola línea). Detrás, un brillo del color de
// su rareza.
function Casilla({ item, ancha, seleccionada, equipada, propia, puedePagar, onClick, children }) {
  const { tr } = useLang()
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={seleccionada}
      style={{ backgroundImage: `radial-gradient(75% 60% at 50% 36%, ${rarezaDe(item).color}2e, transparent)` }}
      className={`group relative flex flex-col items-center gap-2 px-2 ${ancha ? 'pt-2' : 'pt-4'} pb-2.5 rounded-2xl border bg-[#141b2e] transition-colors ${seleccionada ? 'border-amber-400 ring-1 ring-amber-400' : 'border-white/[0.08] hover:border-white/30'}`}
    >
      {equipada && <span className="absolute top-1.5 right-1.5 z-10"><Acierto className="w-5 h-5" /></span>}
      <span className="block w-full [&>*]:mx-auto transition-transform motion-safe:group-hover:scale-105">{children}</span>
      <span className={`mt-auto w-full flex items-center gap-2 ${ancha ? 'justify-between px-1.5' : 'flex-col'}`}>
        <span className="text-white text-[13px] font-bold leading-tight text-center">{tr(item.name)}</span>
        {propia ? <span className="text-xs font-bold text-emerald-300">{equipada ? tr({ es: 'Puesto', en: 'On', ca: 'Posat' }) : tr({ es: 'Tuyo', en: 'Yours', ca: 'Teu' })}</span>
          : <Precio n={item.price} className={`text-xs font-black ${puedePagar ? 'text-amber-300' : 'text-white/60 [&_svg]:opacity-60'}`} />}
      </span>
    </button>
  )
}

const REJILLA = 'grid-cols-3 sm:grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))]'

// Los de arriba y abajo en la muestra del ranking: huecos, no gente inventada
const Rival = ({ puesto }) => (
  <span className="flex items-center gap-3 px-3 py-2 rounded-xl bg-white/[0.03]" aria-hidden="true">
    <Medalla puesto={puesto} className="w-5 h-5 opacity-50" />
    <span className="w-6 h-6 rounded-full bg-white/10" /><span className="h-2 w-20 rounded-full bg-white/10" /><span className="ml-auto h-2 w-8 rounded-full bg-white/10" />
  </span>
)

function Cargando() {
  const { tr } = useLang()
  return (
    <div role="status" className="grid lg:grid-cols-[380px_1fr] gap-2.5 lg:gap-8 items-start motion-safe:animate-pulse">
      <span className="sr-only">{tr({ es: 'Cargando…', en: 'Loading…', ca: 'Carregant…' })}</span>
      <div className="rounded-3xl bg-[#141b2e] h-52 lg:h-[27rem]" />
      <div>
        <div className="rounded-2xl bg-[#141b2e] h-12 mb-5" />
        <div className={`grid gap-2.5 ${REJILLA}`}>{Array.from({ length: 15 }, (_, i) => <div key={i} className="rounded-2xl bg-[#141b2e] h-36" />)}</div>
      </div>
    </div>
  )
}

export default function Tienda() {
  const { user } = useAuth()
  const { lang, tr, localPath } = useLang()
  const uid = user?.uid
  const sinCuenta = user === null
  const invitado = useInvitado()

  const [datos, setDatos] = useState(null)
  const [fallo, setFallo] = useState(false)
  const [intento, setIntento] = useState(0)
  const [comprando, setComprando] = useState(false)
  const [confirma, setConfirma] = useState(null) // «categoría:id» pendiente del segundo toque
  const [aviso, setAviso] = useState(null)
  const [registro, setRegistro] = useState(false)

  const [tab, setTab] = useState('avatares')
  // Lo que se está probando en cada categoría (null = lo que llevas).
  const [probando, setProbando] = useState({})
  const [objetivo, setObjetivo] = useState(null)
  const [semana] = useState(() => Math.floor(Date.now() / 6048e5))
  const [lejos, setLejos] = useState(false) // el escaparate ya no se ve
  const escaparate = useRef(null)

  // La caja sorpresa se abre encima: al cerrarla, la tienda está en la pestaña
  // de lo que ha salido, puesto
  useEffect(() => {
    if (!uid) return
    let vivo = true, espera
    const lee = (e, quedan = 2) => {
      if (e?.detail?.cajaCat) { setTab(e.detail.cajaCat); setProbando({}); escaparate.current?.scrollIntoView({ block: 'center' }) }
      getStatsAndCosmetics(uid).then(d => { if (vivo) { setDatos({ ...d, uid }); setObjetivo(leeObjetivo(uid)); setFallo(false) } })
        // Tras un corte, Firestore falla al instante aunque ya haya vuelto la red: se reintenta solo
        .catch(() => { if (!vivo) return; if (quedan) espera = setTimeout(lee, 1000, null, quedan - 1); else setFallo(true) })
    }
    lee()
    window.addEventListener('tuthor:cosmeticos', lee)
    return () => { vivo = false; clearTimeout(espera); window.removeEventListener('tuthor:cosmeticos', lee) }
  }, [uid, intento])

  useEffect(() => { if (sinCuenta) apuntarVista('tienda') }, [sinCuenta])

  const mios = sinCuenta ? SIN_NADA : datos && datos.uid === uid ? datos : null
  const listo = !!mios
  useEffect(() => {
    if (!listo || !escaparate.current) return
    const o = new IntersectionObserver(([e]) => setLejos(!e.isIntersecting && e.boundingClientRect.top < 0))
    o.observe(escaparate.current)
    return () => o.disconnect()
  }, [listo])

  // Al abrir la tienda o cambiar de pestaña salen antes los dos tramos de
  // arriba y, justo después, el resto: pintar tantos dibujos de golpe dejaba
  // parado un momento a un móvil modesto. Mientras, la rejilla guarda el alto
  // que tenía, o la página daría un tirón. Si lo que se mira está más abajo
  // (`lejos`), todo a la vez.
  const alDia = useDeferredValue(listo ? tab : null, null) === tab
  const tramos = alDia || lejos ? RAREZAS : RAREZAS.slice(0, 2)
  const [alto, setAlto] = useState(0)

  useEffect(() => {
    if (!aviso) return
    const t = setTimeout(() => setAviso(null), 2800)
    return () => clearTimeout(t)
  }, [aviso])

  const d = mios ?? SIN_NADA
  const CATS = Object.fromEntries(Object.entries(CATEGORIAS).map(([id, c]) => {
    const deSerie = c.items.find(it => it.price === 0)
    const llevo = c.items.find(it => c.valor(it) === d[c.lleva]) ?? deSerie
    return [id, { ...c, llevo, propio: it => it.price === 0 || !!d[c.tiene]?.includes(it.id), equipado: it => !sinCuenta && it === llevo }]
  }))
  const prueba = id => probando[id] ?? (sinCuenta ? MANIQUI[id] : CATS[id].llevo)
  const prAvatar = prueba('avatares'), prFrame = prueba('marcos'), prBanner = prueba('banners')

  const cat = CATS[tab]
  const actual = prueba(tab)
  const clave = `${tab}:${actual.id}`
  const esPropio = !sinCuenta && cat.propio(actual)
  const esEquip = cat.equipado(actual)
  const faltan = actual.price - d.coins
  const puesto = !sinCuenta && prAvatar === CATS.avatares.llevo && prFrame === CATS.marcos.llevo && prBanner === CATS.banners.llevo

  // Cambia lo guardado aquí y vuelve atrás si la base de datos no lo acepta
  async function guarda(cambio, escribe, hecho) {
    const antes = datos
    setDatos({ ...datos, ...cambio })
    try { await escribe(); setAviso(hecho) } catch {
      setDatos(antes)
      setAviso(tr({ es: 'No se ha podido completar. Prueba otra vez.', en: 'That didn’t go through. Try again.', ca: 'No s’ha pogut completar. Torna-ho a provar.' }))
    }
  }

  const equipar = () => guarda({ [cat.lleva]: cat.valor(actual) }, () => equiparItem(uid, tab, actual), tr({ es: '¡Puesto!', en: 'You’re wearing it!', ca: 'Posat!' }))

  async function comprar() {
    setComprando(true)
    try {
      const r = await comprarItem(uid, tab, actual)
      setAviso(r.ok ? tr({ es: '¡Es tuyo! Ya lo llevas puesto', en: 'It’s yours! You’re wearing it', ca: 'És teu! Ja el portes posat' })
        : r.reason === 'already_owned' ? tr({ es: 'Este ya lo tenías', en: 'You already had this one', ca: 'Aquest ja el tenies' })
        : tr({ es: 'No tienes suficientes monedas', en: 'Not enough coins', ca: 'No tens prou monedes' }))
      if (!r.ok) setIntento(n => n + 1) // lo de aquí estaba anticuado (otra pestaña)
    } catch {
      setAviso(tr({ es: 'No se ha podido completar. Prueba otra vez.', en: 'That didn’t go through. Try again.', ca: 'No s’ha pogut completar. Torna-ho a provar.' }))
    } finally {
      setComprando(false); setConfirma(null)
    }
  }

  // Al cambiar de pestaña se quita lo que se probaba y no es tuyo, para que el
  // probador no enseñe como puesto algo que aún no tienes. Sin cuenta nada es
  // tuyo: ahí se queda puesto, que es vestirse entero.
  function cambiarTab(id) {
    if (!sinCuenta) setProbando(p => Object.fromEntries(Object.entries(p).filter(([k, it]) => it && CATS[k].propio(it))))
    setConfirma(null)
    setAlto(document.getElementById('rejilla')?.offsetHeight ?? 0)
    setTab(id)
  }
  // Tocar una pieza: se prueba (y si es de otra pestaña, se va a ella)
  function probar(id, it) {
    if (id !== tab) cambiarTab(id)
    setConfirma(null)
    setProbando(p => ({ ...p, [id]: it }))
  }
  const crearCuenta = () => { apuntarClic('tienda'); setRegistro(true) }

  const apodo = invitado ? apodoTexto(apodoDe(invitado), lang) : null
  const nombreMio = (sinCuenta ? apodo?.texto : nombreDePila(user?.displayName)) ?? tr({ es: 'Tú', en: 'You', ca: 'Tu' })
  const destacado = LEGENDARIOS[(semana * 11) % LEGENDARIOS.length]

  // El objetivo: el que se eligió o, si no hay (o ya es suyo), lo más barato
  // que aún no se puede comprar.
  const pendientes = Object.entries(CATS).flatMap(([id, c]) => c.items.filter(it => !c.propio(it)).map(it => ({ cat: id, it })))
  const elegido = pendientes.find(x => `${x.cat}:${x.it.id}` === objetivo)
  const meta = sinCuenta ? null : elegido ?? [...pendientes].sort((a, b) => a.it.price - b.it.price).find(x => x.it.price > d.coins)
  function ponObjetivo() {
    setObjetivo(clave); guardaObjetivo(uid, clave)
    setAviso(tr({ es: 'Objetivo guardado', en: 'Goal saved', ca: 'Objectiu desat' }))
  }

  const pinta = (id, it, grande) => {
    if (id === 'avatares') return <span className={`${grande ? 'w-20 h-20' : 'w-16 h-16'} rounded-full overflow-hidden block`}><AvatarDibujo emoji={it.emoji} /></span>
    if (id === 'marcos') return <span className="block py-1.5 w-fit"><AvatarFrame frameId={it.id} avatarEmoji={prAvatar.emoji} size={grande ? 'lg' : 'md'} /></span>
    if (grande) return <span className="relative block w-full h-16 rounded-xl overflow-hidden"><BannerDibujo id={it.id} velo={false} grande /></span>
    return <FilaRanking className="w-full" banner={it} emoji={prAvatar.emoji} frameId={prFrame.id} nombre={nombreMio} />
  }

  // ── El botón de lo que se prueba. Comprar pide un segundo toque: antes, un
  // toque sin querer se llevaba las monedas de cien partidas.
  const base = 'w-full h-12 px-3 rounded-xl text-[15px] font-black transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap'
  const boton = sinCuenta ? <button type="button" onClick={crearCuenta} className={`${base} bg-violet-600 hover:bg-violet-500 text-white`}>{tr({ es: 'Crear cuenta gratis', en: 'Create free account', ca: 'Crear compte gratis' })}</button>
    : esEquip ? <span className={`${base} bg-emerald-500/15 text-emerald-300`}>✓ {tr({ es: 'Lo llevas puesto', en: 'You’re wearing it', ca: 'Ja el portes' })}</span>
    : esPropio ? <button type="button" onClick={equipar} className={`${base} bg-violet-600 hover:bg-violet-500 text-white`}>{tr({ es: 'Ponérmelo', en: 'Wear it', ca: 'Posar-me’l' })}</button>
    : faltan > 0 ? (
      <span className={`${base} relative overflow-hidden bg-white/[0.08] text-white`}>
        <span className="absolute inset-y-0 left-0 bg-amber-500/35" style={{ width: `${Math.min(100, (d.coins / actual.price) * 100)}%` }} />
        <span className="relative flex items-center gap-1.5"><Moneda className="w-4 h-4" />{tr({ es: `Te faltan ${miles(faltan, lang)}`, en: `${miles(faltan, lang)} to go`, ca: `Et falten ${miles(faltan, lang)}` })}</span>
      </span>
    )
    : confirma === clave ? (
      <span className="flex gap-2">
        <button type="button" onClick={() => setConfirma(null)} disabled={comprando} className={`${base} !w-auto px-4 bg-white/10 hover:bg-white/20 text-white`}>{tr({ es: 'No', en: 'No', ca: 'No' })}</button>
        <button type="button" onClick={comprar} disabled={comprando} className={`${base} bg-amber-400 hover:bg-amber-300 disabled:opacity-60 text-black`}>{comprando ? '…' : tr({ es: 'Sí, comprar', en: 'Yes, buy it', ca: 'Sí, comprar' })}</button>
      </span>
    )
    : <button type="button" onClick={() => setConfirma(clave)} className={`${base} bg-amber-400 hover:bg-amber-300 text-black`}>{tr({ es: 'Comprar', en: 'Buy', ca: 'Comprar' })} · <Moneda className="w-4 h-4" />{miles(actual.price, lang)}</button>

  // La línea de debajo tiene siempre algo que decir: si apareciera y
  // desapareciera, la rejilla saltaría al ir tocando objetos
  const enlace = 'text-amber-300 hover:text-amber-200 font-bold'
  const nota = sinCuenta ? tr({ es: 'Las monedas se ganan jugando, no con dinero.', en: 'You earn coins by playing, not with money.', ca: 'Les monedes es guanyen jugant, no amb diners.' })
    : esPropio ? (actual.price ? tr({ es: 'Es tuyo para siempre.', en: 'It’s yours for good.', ca: 'És teu per sempre.' }) : tr({ es: 'Viene de serie con tu cuenta.', en: 'Comes with your account.', ca: 'Ve de sèrie amb el teu compte.' }))
    : faltan > 0 ? (
      <span className="flex justify-between gap-3">
        {elegido?.it === actual ? <span>{tr({ es: 'Es tu objetivo', en: 'This is your goal', ca: 'És el teu objectiu' })}</span>
          : <button type="button" onClick={ponObjetivo} className={enlace}>{tr({ es: 'Ponerlo de objetivo', en: 'Make it my goal', ca: 'Posar-lo d’objectiu' })}</button>}
        <Link to={localPath('/diaria')} className={enlace}>{tr({ es: 'Reto diario: +200', en: 'Daily challenge: +200', ca: 'Repte diari: +200' })}&nbsp;→</Link>
      </span>
    )
    : tr({ es: `Tienes ${miles(d.coins, lang)} monedas. Te quedarían ${miles(-faltan, lang)}.`, en: `You have ${miles(d.coins, lang)} coins. You’d have ${miles(-faltan, lang)} left.`, ca: `Tens ${miles(d.coins, lang)} monedes. Te’n quedarien ${miles(-faltan, lang)}.` })

  // ── La caja sorpresa: sin cuenta, o con ella y sin abrir
  const cajaPropia = !sinCuenta && listo && !d.cajaBienvenida
  const tituloCaja = tr({ es: 'Tienes una caja sorpresa', en: 'You have a surprise box', ca: 'Tens una caixa sorpresa' })
  const caja = sinCuenta
    ? invitado === undefined ? <div className="min-h-32" aria-hidden="true" />
      : invitado && <TarjetaCaja uid={invitado} onAbrir={() => apuntarClic('tienda')} titulo={tituloCaja} />
    : cajaPropia && <TarjetaCaja titulo={tituloCaja} texto={tr({ es: 'Es un regalo: lo que salga ya es tuyo y no gasta monedas.', en: 'It’s a gift: whatever’s inside is yours, and it doesn’t use coins.', ca: 'És un regal: el que surti ja és teu i no gasta monedes.' })} />

  const pieza = clase => (
    <button type="button" onClick={() => probar(destacado.cat, destacado.it)} className={`w-full items-center gap-4 text-left rounded-2xl border border-white/[0.08] bg-[#141b2e] hover:border-white/30 p-3 transition-colors ${clase}`}
      style={{ backgroundImage: `linear-gradient(100deg, ${rarezaDe(destacado.it).color}2e, transparent 60%)` }}>
      <span className={destacado.cat === 'banners' ? 'w-36 sm:w-72 shrink-0' : 'shrink-0 px-2'}>{pinta(destacado.cat, destacado.it, true)}</span>
      <span className="flex-1 min-w-0">
        <span className="block text-amber-300 text-xs font-black">{tr({ es: 'Destacado de la semana', en: 'Pick of the week', ca: 'Destacat de la setmana' })}</span>
        <span className="block text-white font-black text-lg leading-tight">{tr(destacado.it.name)}</span>
        <span className="block text-white/70 text-sm font-bold mt-0.5">{!sinCuenta && CATS[destacado.cat].propio(destacado.it) ? tr({ es: 'Ya es tuyo', en: 'Already yours', ca: 'Ja és teu' }) : <Precio n={destacado.it.price} />}</span>
      </span>
    </button>
  )

  return (
    <div className="relative z-10 flex flex-col min-h-[calc(100vh-4rem)] px-4 sm:px-8 pt-3 sm:pt-5 pb-28 lg:pb-10">
      <SEOHead
        title={tr({ es: 'Tienda', en: 'Shop', ca: 'Botiga' })}
        description={tr({ es: 'Personaliza tu perfil con avatares, marcos y banners.', en: 'Personalise your profile with avatars, frames and banners.', ca: 'Personalitza el teu perfil amb avatars, marcs i banners.' })}
        path="/tienda"
        noindex
      />

      <div className="max-w-6xl mx-auto w-full">
        <div className="flex items-center justify-between gap-3 mb-2.5 sm:mb-4 h-10">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link to={localPath(sinCuenta ? '/' : '/perfil')} aria-label={sinCuenta ? tr({ es: 'Volver a los juegos', en: 'Back to games', ca: 'Tornar als jocs' }) : tr({ es: 'Volver al perfil', en: 'Back to profile', ca: 'Tornar al perfil' })} className="text-white/60 hover:text-white transition-colors text-lg shrink-0 p-2 -m-2">←</Link>
            <IconoTienda className="w-7 h-7 shrink-0" />
            <h1 className="text-2xl sm:text-3xl font-black text-white">{tr({ es: 'Tienda', en: 'Shop', ca: 'Botiga' })}</h1>
          </div>
          {sinCuenta ? <button type="button" onClick={() => setRegistro(true)} className="text-white/70 hover:text-white text-sm font-bold p-2 -m-2">{tr({ es: 'Ya tengo cuenta', en: 'I have an account', ca: 'Ja tinc compte' })}</button>
            : listo && (
              <div className="flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/30 rounded-full pl-1.5 pr-3 py-1" title={tr({ es: 'Tus monedas', en: 'Your coins', ca: 'Les teves monedes' })}>
                <Moneda className="w-6 h-6" />
                <span className="text-amber-300 font-black tabular-nums">{miles(d.coins, lang)}</span>
              </div>
            )}
        </div>

        {!listo && fallo ? (
          <div role="alert" className="text-center py-16">
            <p className="text-white font-bold">{tr({ es: 'No hemos podido cargar tus cosas.', en: 'We couldn’t load your items.', ca: 'No hem pogut carregar les teves coses.' })}</p>
            <button type="button" onClick={() => { setFallo(false); setIntento(n => n + 1) }} className="mt-4 bg-violet-600 hover:bg-violet-500 text-white font-black rounded-xl px-6 py-3">{tr({ es: 'Probar otra vez', en: 'Try again', ca: 'Torna-ho a provar' })}</button>
          </div>
        ) : !listo ? <Cargando /> : (
          <>
            <div className="grid lg:grid-cols-[380px_1fr] gap-2.5 lg:gap-8 items-start">
              <div className="min-w-0 space-y-2.5 lg:space-y-3 lg:sticky lg:top-4">
                {/* ── Escaparate: tu personaje con lo que pruebas ── */}
                <div ref={escaparate} className="rounded-3xl overflow-hidden border border-white/[0.08] bg-[#141b2e]">
                  <div className="relative overflow-hidden h-28 sm:h-36 lg:h-48 flex items-center gap-5 pl-6 lg:pl-8 pr-4 bg-[#1d2748]" style={{ backgroundImage: `radial-gradient(70% 130% at 18% 50%, ${rarezaDe(actual).color}66, transparent)` }}>
                    <BannerDibujo id={prBanner.id} velo={false} grande />
                    <span className="lg:hidden"><AvatarFrame frameId={prFrame.id} avatarEmoji={prAvatar.emoji} size={80} /></span>
                    <span className="hidden lg:block"><AvatarFrame frameId={prFrame.id} avatarEmoji={prAvatar.emoji} size="xl" /></span>
                    <ChipRareza rareza={rarezaDe(actual)} className="absolute top-2.5 right-2.5" />
                  </div>
                  <div className="p-3 lg:p-4">
                    <div className="flex items-center gap-3 lg:block">
                      {/* Alto fijo: con nombres de dos líneas la rejilla subía y bajaba al ir tocando */}
                      <div className="flex-1 min-w-0 min-h-[3.6rem] lg:min-h-12 lg:mb-3 flex flex-col items-start justify-center">
                        <p className="text-white font-black text-[17px] lg:text-xl leading-tight">{tr(actual.name)}</p>
                        {!esPropio && <Precio n={actual.price} className="text-white/70 text-sm font-bold leading-tight mt-0.5" />}
                      </div>
                      <div className="w-[11.5rem] lg:w-full shrink-0">{boton}</div>
                    </div>
                    <div className="text-white/65 text-xs lg:text-sm mt-1.5 lg:mt-2.5">{nota}</div>
                    <div className="hidden lg:block mt-4">
                      <p className="text-white/60 text-xs font-bold mb-1.5">{puesto ? tr({ es: 'Así sales en el ranking', en: 'How you look on the leaderboard', ca: 'Així surts al rànquing' }) : tr({ es: 'Así saldrías en el ranking', en: 'How you’d look on the leaderboard', ca: 'Així sortiries al rànquing' })}</p>
                      <div className="space-y-1">
                        <Rival puesto={1} />
                        <FilaRanking banner={prBanner} emoji={prAvatar.emoji} frameId={prFrame.id} nombre={nombreMio} puesto={2} puntos={miles(1250, lang)} />
                        <Rival puesto={3} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* ── Objetivo ── */}
                {meta && (
                  <button type="button" onClick={() => probar(meta.cat, meta.it)} className="w-full flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#141b2e] hover:border-white/30 px-3 lg:px-4 py-2 lg:py-3.5 text-left transition-colors">
                    <Diana className="w-7 h-7 shrink-0" />
                    <span className="flex-1 min-w-0">
                      <span className="flex items-baseline gap-2 text-sm">
                        <span className="text-white/60 font-bold shrink-0">{elegido ? tr({ es: 'Tu objetivo', en: 'Your goal', ca: 'El teu objectiu' }) : tr({ es: 'Lo siguiente', en: 'Up next', ca: 'El següent' })}</span>
                        <span className="flex-1 min-w-0 truncate text-white font-black">{tr(meta.it.name)}</span>
                        <span className="shrink-0 text-amber-300 text-xs font-black tabular-nums">{d.coins >= meta.it.price ? tr({ es: '¡Ya puedes!', en: 'You can now!', ca: 'Ja pots!' }) : `${miles(d.coins, lang)}/${miles(meta.it.price, lang)}`}</span>
                      </span>
                      <span className="block h-2 rounded-full bg-white/10 overflow-hidden mt-1.5"><span className="block h-full rounded-full bg-amber-400" style={{ width: `${Math.min(100, (d.coins / meta.it.price) * 100)}%` }} /></span>
                    </span>
                  </button>
                )}
              </div>

              <div className="min-w-0">
                {caja && <div className="mb-1.5 lg:mb-5">{caja}</div>}
                {!caja && pieza('hidden lg:flex mb-5')}

                {/* En el móvil se quedan arriba al bajar por la rejilla */}
                <div className="sticky lg:static top-0 z-30 -mx-4 px-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0 py-1.5 lg:py-0 mb-2.5 lg:mb-5 bg-[#0d1324]/95 lg:bg-transparent">
                  <div className="grid grid-cols-3 gap-1 p-1 bg-[#141b2e] border border-white/[0.08] rounded-2xl">
                    {PESTANAS.map(p => {
                      const c = CATS[p.id]
                      return (
                        <button key={p.id} type="button" aria-pressed={tab === p.id} onClick={() => cambiarTab(p.id)}
                          className={`py-2.5 rounded-xl text-sm font-black transition-colors ${tab === p.id ? 'bg-violet-600 text-white' : 'text-white/60 hover:text-white'}`}>
                          {tr(p.label)} <span className="text-[11px] font-bold opacity-70 tabular-nums">{sinCuenta ? c.items.length : `${c.items.filter(c.propio).length}/${c.items.length}`}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div id="rejilla" className="flow-root" style={{ minHeight: alDia ? undefined : alto }}>
                  {tramos.map((r, i) => {
                    const items = cat.items.filter(it => rarezaDe(it) === r)
                    return items.length > 0 && (
                      <section key={r.id} className="mb-6 lg:mb-7">
                        <h2 className={`text-sm font-black mb-2 ${r.texto}`}>{tr(r.varios)}</h2>
                        <div className={`grid gap-2.5 ${tab === 'banners' ? 'sm:grid-cols-2' : REJILLA}`}>
                          {items.map(it => (
                            <Casilla key={it.id} item={it} ancha={tab === 'banners'} seleccionada={actual === it} equipada={cat.equipado(it)} propia={!sinCuenta && cat.propio(it)}
                              puedePagar={sinCuenta || d.coins >= it.price} onClick={() => probar(tab, it)}>
                              {pinta(tab, it)}
                            </Casilla>
                          ))}
                        </div>
                        {i === 0 && pieza(`mt-6 flex ${caja ? '' : 'lg:hidden'}`)}
                      </section>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* ── Barra del móvil ── */}
            {lejos && (
              <div className="lg:hidden fixed inset-x-0 bottom-[var(--alto-cookies,0px)] z-40 bg-[#141b2e] border-t border-white/15 px-4 py-2.5 flex items-center gap-4">
                <AvatarFrame frameId={prFrame.id} avatarEmoji={prAvatar.emoji} size="sm" />
                <span className="flex-1 min-w-0">
                  <span className="block text-white font-black text-sm leading-tight">{tr(actual.name)}</span>
                  {!esPropio && <Precio n={actual.price} className="text-white/70 text-xs font-bold" />}
                </span>
                <span className="w-[11.5rem] shrink-0">{boton}</span>
              </div>
            )}
          </>
        )}
      </div>

      <div role="status" className="fixed bottom-[calc(5.5rem_+_var(--alto-cookies,0px))] lg:bottom-[calc(1.5rem_+_var(--alto-cookies,0px))] inset-x-4 z-50 flex justify-center pointer-events-none">
        {aviso && <span className="bg-white text-slate-900 font-bold px-5 py-3 rounded-2xl text-sm shadow-xl text-center">{aviso}</span>}
      </div>
      {registro && <AuthModal sitio="tienda" regalo onClose={() => setRegistro(false)} />}
    </div>
  )
}
