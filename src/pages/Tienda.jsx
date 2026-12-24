import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { getStatsAndCosmetics, buyFrame, buyBanner, equipFrame, equipBanner, buyAvatar, equipAvatar } from '../lib/activity'
import { FRAMES, FRAME_BY_ID, BANNERS, BANNER_BY_ID, AVATARS, DEFAULT_AVATAR_EMOJI } from '../data/cosmetics'
import AvatarFrame from '../components/AvatarFrame'
import AvatarDibujo from '../components/avatares/AvatarDibujo'
import BannerDibujo from '../components/cosmeticos/BannerDibujo'
import SEOHead from '../components/SEOHead'
import { Moneda, Tienda as IconoTienda, Diana, Medalla, Acierto } from '../components/Iconos'

// La tienda es un probador: tocar un objeto lo prueba en el escaparate, sobre
// tu propio avatar, y el botón lo compra o lo equipa. Así se ve cómo queda
// antes de gastar monedas. En el móvil, al bajar por la rejilla, una barra
// abajo sigue enseñando lo que pruebas con su botón.

const TIERS = [
  { max: 3000, nombre: { es: 'Básicos', en: 'Basic', ca: 'Bàsics' }, color: 'text-sky-300' },
  { max: 7500, nombre: { es: 'Raros', en: 'Rare', ca: 'Rars' }, color: 'text-violet-300' },
  { max: 35000, nombre: { es: 'Legendarios', en: 'Legendary', ca: 'Llegendaris' }, color: 'text-amber-300' },
  { max: Infinity, nombre: { es: 'Míticos', en: 'Mythic', ca: 'Mítics' }, color: 'text-rose-300' },
]

function porTiers(items) {
  return TIERS.map((t, i) => ({
    ...t,
    items: items.filter(it => it.price <= t.max && (i === 0 || it.price > TIERS[i - 1].max)),
  })).filter(t => t.items.length)
}

const fmt = n => n.toLocaleString('es-ES')

// Una fila del ranking con el banner, como se verá en los juegos.
function FilaRanking({ banner, emoji, frameId, nombre }) {
  return (
    <span className="relative flex items-center gap-3 px-3 py-2 rounded-xl overflow-hidden bg-[#1a2238]" style={{ borderLeft: `3px solid ${banner?.border ?? 'rgba(255,255,255,0.15)'}` }}>
      <BannerDibujo id={banner?.id} />
      <Medalla puesto={1} className="relative w-5 h-5 shrink-0" />
      <AvatarFrame frameId={frameId} avatarEmoji={emoji} size="xs" />
      <span className="relative flex-1 min-w-0 truncate text-left text-white text-sm font-bold [text-shadow:0_1px_3px_#000]">{nombre}</span>
      <span className="relative rounded-md bg-black/55 px-1.5 py-0.5 text-white font-black text-xs tabular-nums">9.999</span>
    </span>
  )
}

// El objetivo elegido se recuerda en este navegador: es una ayuda, no un dato
// de la cuenta. Clave por usuario; valor «categoría:id».
const claveObjetivo = uid => `tuthor_objetivo_tienda_${uid}`
const leeObjetivo = uid => { try { return localStorage.getItem(claveObjetivo(uid)) } catch { return null } }
const guardaObjetivo = (uid, v) => { try { localStorage.setItem(claveObjetivo(uid), v) } catch { /* sin almacenamiento: no se recuerda */ } }

// Casilla de la rejilla: el dibujo del objeto, su nombre y su estado.
function Casilla({ seleccionada, equipada, propia, precio, puedePagar, nombre, onClick, children }) {
  const { tr } = useLang()
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={seleccionada}
      className={`relative flex flex-col items-center gap-2 p-2.5 pt-4 rounded-2xl border transition-colors ${
        seleccionada ? 'bg-[#1c2540] border-amber-400' : 'bg-[#141b2e] border-white/[0.08] hover:border-white/25'
      }`}
    >
      {equipada && <span className="absolute top-1.5 right-1.5 z-10"><Acierto className="w-5 h-5" /></span>}
      {children}
      <span className="mt-auto text-white text-[13px] font-bold leading-tight text-center">{nombre}</span>
      {propia ? (
        <span className="text-xs font-bold text-emerald-300">{equipada ? tr({ es: 'Puesto', en: 'On', ca: 'Posat' }) : tr({ es: 'Tuyo', en: 'Yours', ca: 'Teu' })}</span>
      ) : (
        <span className={`flex items-center gap-1 text-xs font-black tabular-nums ${puedePagar ? 'text-amber-300' : 'text-white/50'}`}>
          <Moneda className={`w-3.5 h-3.5 ${puedePagar ? '' : 'opacity-50'}`} />{fmt(precio)}
        </span>
      )}
    </button>
  )
}

export default function Tienda() {
  const { user } = useAuth()
  const { tr, localPath } = useLang()
  const navigate = useNavigate()

  const [coins, setCoins]                   = useState(0)
  const [ownedFrames, setOwnedFrames]       = useState(['default'])
  const [equippedFrame, setEquippedFrame]   = useState('default')
  const [ownedBanners, setOwnedBanners]     = useState(['banner_default'])
  const [equippedBanner, setEquippedBanner] = useState('banner_default')
  const [ownedAvatars, setOwnedAvatars]     = useState([])
  const [equippedAvatar, setEquippedAvatar] = useState(null)
  const [loading, setLoading]               = useState(true)
  const [buying, setBuying]                 = useState(false)
  const [toast, setToast]                   = useState(null)

  const [tab, setTab] = useState('avatares')
  // Lo que se está probando en cada categoría (null = lo equipado).
  const [probando, setProbando] = useState({ avatares: null, marcos: null, banners: null })
  const [objetivo, setObjetivo] = useState(null)
  const [semana] = useState(() => Math.floor(Date.now() / 6048e5))
  const [lejos, setLejos] = useState(false) // el escaparate ya no se ve
  const escaparate = useRef(null)

  useEffect(() => {
    if (!user) { navigate(localPath('/perfil')); return }
    getStatsAndCosmetics(user.uid).then(d => {
      setCoins(d.coins)
      setOwnedFrames(d.ownedFrames)
      setEquippedFrame(d.equippedFrame)
      setOwnedBanners(d.ownedBanners)
      setEquippedBanner(d.equippedBanner)
      setOwnedAvatars(d.ownedAvatars)
      setEquippedAvatar(d.equippedAvatar)
      setObjetivo(leeObjetivo(user.uid))
      setLoading(false)
    })
  }, [user]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (loading || !escaparate.current) return
    const o = new IntersectionObserver(([e]) => setLejos(!e.isIntersecting && e.boundingClientRect.top < 0))
    o.observe(escaparate.current)
    return () => o.disconnect()
  }, [loading])

  function showToast(msg) { setToast(msg); setTimeout(() => setToast(null), 2500) }

  const avatarEquipado = AVATARS.find(a => a.emoji === (equippedAvatar ?? DEFAULT_AVATAR_EMOJI)) ?? AVATARS[0]

  // Estado de cada objeto, por categoría.
  const CATS = {
    avatares: {
      items: AVATARS,
      propio: a => a.price === 0 || ownedAvatars.includes(a.id),
      equipado: a => a.id === avatarEquipado.id,
    },
    marcos: {
      items: FRAMES,
      propio: f => f.price === 0 || ownedFrames.includes(f.id),
      equipado: f => f.id === equippedFrame,
    },
    banners: {
      items: BANNERS,
      propio: b => b.price === 0 || ownedBanners.includes(b.id),
      equipado: b => b.id === equippedBanner,
    },
  }

  const prAvatar = probando.avatares ?? avatarEquipado
  const prFrame  = probando.marcos ?? FRAME_BY_ID[equippedFrame] ?? FRAMES[0]
  const prBanner = probando.banners ?? BANNER_BY_ID[equippedBanner] ?? BANNERS[0]
  const actual   = { avatares: prAvatar, marcos: prFrame, banners: prBanner }[tab]
  const cat      = CATS[tab]
  const esPropio = cat.propio(actual)
  const esEquip  = cat.equipado(actual)
  const faltan   = actual.price - coins

  async function equipar(item) {
    if (tab === 'avatares') { setEquippedAvatar(item.emoji); await equipAvatar(user.uid, item.emoji) }
    else if (tab === 'marcos') { setEquippedFrame(item.id); await equipFrame(user.uid, item.id) }
    else { setEquippedBanner(item.id); await equipBanner(user.uid, item.id) }
  }

  async function comprar(item) {
    setBuying(true)
    const fn = tab === 'avatares' ? buyAvatar : tab === 'marcos' ? buyFrame : buyBanner
    try {
      const result = await fn(user.uid, item.id, item.price)
      if (result.ok) {
        setCoins(c => c - item.price)
        if (tab === 'avatares') setOwnedAvatars(o => [...o, item.id])
        else if (tab === 'marcos') setOwnedFrames(o => [...o, item.id])
        else setOwnedBanners(o => [...o, item.id])
        await equipar(item)
        showToast(tr({ es: '¡Comprado y equipado!', en: 'Bought and equipped!', ca: 'Comprat i equipat!' }))
      } else if (result.reason === 'not_enough_coins') {
        showToast(tr({ es: 'No tienes suficientes monedas', en: 'Not enough coins', ca: 'No tens prou monedes' }))
      }
    } catch {
      // Sin esto, un fallo de conexión dejaba el botón en «…» hasta recargar
      showToast(tr({ es: 'No se ha podido completar. Prueba otra vez.', en: 'That didn’t go through. Try again.', ca: 'No s’ha pogut completar. Torna-ho a provar.' }))
    } finally {
      setBuying(false)
    }
  }

  async function onAccion() {
    if (esEquip || buying) return
    if (esPropio) {
      await equipar(actual)
      showToast(tr({ es: '¡Equipado!', en: 'Equipped!', ca: 'Equipat!' }))
    } else if (faltan <= 0) {
      await comprar(actual)
    }
  }

  // Al cambiar de pestaña se quita lo que se probaba y no es tuyo, para que
  // el probador no enseñe como puesto algo que aún no tienes.
  function cambiarTab(id) {
    setProbando(p => Object.fromEntries(Object.entries(p).map(([k, it]) => [k, it && CATS[k].propio(it) ? it : null])))
    setTab(id)
  }

  const nombreDe = it => tr(it.name)
  const nombreMio = user?.displayName?.split(' ')[0] || tr({ es: 'Tú', en: 'You', ca: 'Tu' })

  // Tocar una pieza: se prueba (y si es de otra pestaña, se va a ella)
  function probar(id, it) {
    if (id !== tab) cambiarTab(id)
    setProbando(p => ({ ...p, [id]: it }))
  }

  // Lo destacado cambia cada semana y pasa por todos los legendarios y
  // míticos (salto de 11: que no sea divisor de cuántos hay, o repetiría unos pocos).
  const legendarios = Object.entries(CATS).flatMap(([id, c]) => c.items.filter(it => it.price > TIERS[1].max).map(it => ({ cat: id, it })))
  const destacado = legendarios[(semana * 11) % legendarios.length]

  // El objetivo: el que se eligió o, si no hay (o ya es suyo), lo más barato
  // que aún no se puede comprar.
  const pendientes = Object.entries(CATS).flatMap(([id, c]) => c.items.filter(it => !c.propio(it)).map(it => ({ cat: id, it })))
  const elegido = pendientes.find(x => `${x.cat}:${x.it.id}` === objetivo)
  const meta = elegido ?? [...pendientes].sort((a, b) => a.it.price - b.it.price).find(x => x.it.price > coins)
  const esMeta = elegido?.it.id === actual.id
  function ponObjetivo() {
    const v = `${tab}:${actual.id}`
    setObjetivo(v)
    guardaObjetivo(user.uid, v)
    showToast(tr({ es: 'Objetivo guardado', en: 'Goal saved', ca: 'Objectiu desat' }))
  }

  const pinta = (id, it, grande) => {
    if (id === 'avatares') return <span className={`${grande ? 'w-20 h-20' : 'w-16 h-16'} rounded-full overflow-hidden block`}><AvatarDibujo emoji={it.emoji} /></span>
    if (id === 'marcos') return <span className="block py-1.5"><AvatarFrame frameId={it.id} avatarEmoji={prAvatar.emoji} size={grande ? 'lg' : 'md'} /></span>
    if (grande) return <span className="relative block w-full h-16 rounded-xl overflow-hidden"><BannerDibujo id={it.id} velo={false} grande /></span>
    return <span className="block w-full"><FilaRanking banner={it} emoji={prAvatar.emoji} frameId={prFrame.id} nombre={nombreMio} /></span>
  }

  const boton = (
    <button
      type="button"
      onClick={onAccion}
      disabled={esEquip || buying || (!esPropio && faltan > 0)}
      className={`w-full py-3 px-3 rounded-xl text-sm sm:text-base font-black transition-colors flex items-center justify-center gap-1.5 ${
        esEquip ? 'bg-emerald-500/15 text-emerald-300 cursor-default'
          : esPropio ? 'bg-violet-600 hover:bg-violet-500 text-white'
          : faltan > 0 ? 'bg-white/[0.08] text-white/70 cursor-not-allowed'
          : 'bg-amber-400 hover:bg-amber-300 text-black'
      }`}
    >
      {esEquip ? <>✓ {tr({ es: 'Lo llevas puesto', en: 'You’re wearing it', ca: 'Ja el portes' })}</>
        : esPropio ? tr({ es: 'Equipar', en: 'Equip', ca: 'Equipar' })
        : buying ? '…'
        : faltan > 0 ? <><Moneda className="w-4 h-4" />{tr({ es: `Te faltan ${fmt(faltan)}`, en: `${fmt(faltan)} more needed`, ca: `Et falten ${fmt(faltan)}` })}</>
        : <>{tr({ es: 'Comprar', en: 'Buy', ca: 'Comprar' })} · <Moneda className="w-4 h-4" />{fmt(actual.price)}</>}
    </button>
  )
  const pestañas = [
    { id: 'avatares', label: tr({ es: 'Avatares', en: 'Avatars', ca: 'Avatars' }) },
    { id: 'marcos', label: tr({ es: 'Marcos', en: 'Frames', ca: 'Marcs' }) },
    { id: 'banners', label: tr({ es: 'Banners', en: 'Banners', ca: 'Banners' }) },
  ]

  return (
    <div className="relative z-10 flex flex-col min-h-[calc(100vh-4rem)] px-4 sm:px-8 pt-5 pb-28 lg:pb-10">
      <SEOHead
        title={tr({ es: 'Tienda', en: 'Shop', ca: 'Botiga' })}
        description={tr({ es: 'Personaliza tu perfil con avatares, marcos y banners.', en: 'Personalise your profile with avatars, frames and banners.', ca: 'Personalitza el teu perfil amb avatars, marcs i banners.' })}
        path="/tienda"
        noindex
      />

      <div className="max-w-5xl mx-auto w-full">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link to={localPath('/perfil')} aria-label={tr({ es: 'Volver al perfil', en: 'Back to profile', ca: 'Tornar al perfil' })} className="text-white/60 hover:text-white transition-colors text-lg shrink-0">←</Link>
            <IconoTienda className="w-7 h-7 shrink-0" />
            <h1 className="text-2xl sm:text-3xl font-black text-white">{tr({ es: 'Tienda', en: 'Shop', ca: 'Botiga' })}</h1>
          </div>
          {!loading && user && (
            <div className="flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/30 rounded-full pl-1.5 pr-3 py-1">
              <Moneda className="w-6 h-6" />
              <span className="text-amber-300 font-black tabular-nums">{fmt(coins)}</span>
            </div>
          )}
        </div>

        {!user ? null : loading ? (
          <div className="text-white/30 text-center py-12">{tr({ es: 'Cargando…', en: 'Loading…', ca: 'Carregant…' })}</div>
        ) : (
          <>
            <div className="grid lg:grid-cols-[380px_1fr] gap-5 lg:gap-8 items-start">
              <div className="space-y-3 lg:sticky lg:top-4">
                {/* ── Escaparate: tu personaje con lo que pruebas ── */}
                <div ref={escaparate} className="rounded-3xl overflow-hidden border border-white/[0.08] bg-[#141b2e]">
                  <div className="relative overflow-hidden h-48 flex items-center pl-8 bg-[#243056]">
                    <BannerDibujo id={prBanner.id} velo={false} grande />
                    <AvatarFrame user={user} frameId={prFrame.id} avatarEmoji={prAvatar.emoji} size="xl" hidePhoto />
                  </div>
                  <div className="p-4">
                    <p className="text-white/60 text-xs font-bold">{esEquip ? tr({ es: 'Lo que llevas', en: 'What you’re wearing', ca: 'El que portes' }) : tr({ es: 'Probando', en: 'Trying on', ca: 'Provant' })}</p>
                    <p className="text-white font-black text-xl leading-tight mb-3">{nombreDe(actual)}</p>
                    {boton}
                    {!esPropio && faltan > 0 && !esMeta && (
                      <button type="button" onClick={ponObjetivo} className="w-full mt-2 py-2 text-amber-300 hover:text-amber-200 text-sm font-bold">{tr({ es: 'Ponerlo de objetivo', en: 'Make it my goal', ca: 'Posar-lo d’objectiu' })}</button>
                    )}
                    <p className="text-white/60 text-xs font-bold mt-3 mb-1.5">{tr({ es: 'Así sales en el ranking', en: 'How you look in the ranking', ca: 'Així surts al rànquing' })}</p>
                    <FilaRanking banner={prBanner} emoji={prAvatar.emoji} frameId={prFrame.id} nombre={nombreMio} />
                  </div>
                </div>

                {/* ── Objetivo ── */}
                {meta && (
                  <div className="rounded-2xl border border-white/[0.08] bg-[#141b2e] p-4">
                    <button type="button" onClick={() => probar(meta.cat, meta.it)} className="flex items-center gap-3 w-full text-left">
                      <Diana className="w-8 h-8 shrink-0" />
                      <span className="flex-1 min-w-0">
                        <span className="block text-white/60 text-xs font-bold">{elegido ? tr({ es: 'Tu objetivo', en: 'Your goal', ca: 'El teu objectiu' }) : tr({ es: 'Lo siguiente', en: 'Up next', ca: 'El següent' })}</span>
                        <span className="block text-white font-black leading-tight">{nombreDe(meta.it)}</span>
                      </span>
                      <span className="text-amber-300 text-sm font-black tabular-nums">{fmt(Math.min(coins, meta.it.price))}/{fmt(meta.it.price)}</span>
                    </button>
                    <div className="h-2.5 rounded-full bg-white/10 overflow-hidden mt-3"><div className="h-full rounded-full bg-amber-400" style={{ width: `${Math.min(100, (coins / meta.it.price) * 100)}%` }} /></div>
                    <p className="text-white/70 text-sm mt-2">
                      {coins >= meta.it.price
                        ? tr({ es: '¡Ya lo puedes comprar!', en: 'You can buy it now!', ca: 'Ja el pots comprar!' })
                        : <>{tr({ es: `Te faltan ${fmt(meta.it.price - coins)} monedas.`, en: `${fmt(meta.it.price - coins)} coins to go.`, ca: `Et falten ${fmt(meta.it.price - coins)} monedes.` })}{' '}
                          <Link to={localPath('/diaria')} className="text-amber-300 hover:text-amber-200 font-bold">{tr({ es: 'El reto diario te da 200', en: 'The daily challenge gives you 200', ca: 'El repte diari te’n dona 200' })}&nbsp;→</Link></>}
                    </p>
                  </div>
                )}
              </div>

              <div className="min-w-0">
                {/* ── Pieza destacada ── */}
                <button type="button" onClick={() => probar(destacado.cat, destacado.it)} className="w-full flex items-center gap-4 text-left rounded-2xl border border-amber-400/50 bg-[#141b2e] hover:border-amber-400 p-4 mb-5 transition-colors">
                  <span className={destacado.cat === 'banners' ? 'w-40 sm:w-72 shrink-0' : 'shrink-0 px-2'}>{pinta(destacado.cat, destacado.it, true)}</span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-amber-300 text-xs font-black">{tr({ es: 'Destacado de la semana', en: 'Pick of the week', ca: 'Destacat de la setmana' })}</span>
                    <span className="block text-white font-black text-lg leading-tight">{nombreDe(destacado.it)}</span>
                    <span className="flex items-center gap-1 text-white/70 text-sm font-bold mt-0.5">{CATS[destacado.cat].propio(destacado.it) ? tr({ es: 'Ya es tuyo', en: 'Already yours', ca: 'Ja és teu' }) : <><Moneda className="w-4 h-4" />{fmt(destacado.it.price)}</>}</span>
                  </span>
                </button>

                <div className="grid grid-cols-3 gap-1 mb-5 p-1 bg-[#141b2e] border border-white/[0.08] rounded-2xl">
                  {pestañas.map(p => {
                    const c = CATS[p.id]
                    return (
                      <button key={p.id} type="button" aria-pressed={tab === p.id} onClick={() => cambiarTab(p.id)}
                        className={`py-2.5 rounded-xl text-sm font-black transition-colors ${tab === p.id ? 'bg-violet-600 text-white' : 'text-white/60 hover:text-white'}`}>
                        {p.label} <span className="text-[11px] font-bold opacity-70 tabular-nums">{c.items.filter(c.propio).length}/{c.items.length}</span>
                      </button>
                    )
                  })}
                </div>

                {porTiers(cat.items).map(t => (
                  <section key={t.max} className="mb-7">
                    <h2 className={`text-sm font-black mb-2.5 ${t.color}`}>{tr(t.nombre)}</h2>
                    <div className={`grid gap-2.5 ${tab === 'banners' ? 'sm:grid-cols-2' : 'grid-cols-3 sm:grid-cols-4 xl:grid-cols-5'}`}>
                      {t.items.map(it => (
                        <Casilla key={it.id} seleccionada={actual.id === it.id} equipada={cat.equipado(it)} propia={cat.propio(it)}
                          precio={it.price} puedePagar={coins >= it.price} nombre={nombreDe(it)} onClick={() => probar(tab, it)}>
                          {pinta(tab, it)}
                        </Casilla>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>

            {/* ── Barra del móvil ── */}
            {lejos && (
              <div className="lg:hidden fixed inset-x-0 bottom-[var(--alto-cookies,0px)] z-40 bg-[#141b2e] border-t border-white/15 px-4 py-3 flex items-center gap-4">
                <AvatarFrame user={user} frameId={prFrame.id} avatarEmoji={prAvatar.emoji} size="sm" hidePhoto />
                <span className="flex-1 min-w-0 text-white font-black text-sm leading-tight">{nombreDe(actual)}</span>
                <span className="w-44 shrink-0">{boton}</span>
              </div>
            )}
          </>
        )}
      </div>

      {toast && (
        <div className="fixed bottom-[calc(6rem_+_var(--alto-cookies,0px))] lg:bottom-[calc(1.5rem_+_var(--alto-cookies,0px))] left-1/2 -translate-x-1/2 bg-[#141b2e] border border-white/20 text-white font-semibold px-6 py-3 rounded-2xl text-sm shadow-xl z-50 pointer-events-none">
          {toast}
        </div>
      )}
    </div>
  )
}
