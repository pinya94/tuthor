// Escape room de Navidad «El Taller Congelado» (castellano y catalán).
// Para jugar con la clase en el proyector: el elfo Turrón cuenta la historia,
// el plano deja elegir sala y cada sala resuelta suelta una cifra del código
// que arranca la Gran Máquina. Tres niveles (Primaria, ESO, Experto) y dos
// duraciones (exprés: 3 salas, 20 min; completa: 6 salas, 40 min).
//
// La partida se guarda en el navegador: si se recarga a media clase, sigue
// donde estaba (el reloj cuenta desde la hora de inicio).
import { useCallback, useEffect, useMemo, useState } from 'react'
import SEOHead from '../components/SEOHead'
import PieJuego from '../components/PieJuego'
import { useLang } from '../context/LangContext'
import { trackEvent } from '../lib/analytics'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import GameEndScreen from '../components/GameEndScreen'
import PantallaPartida from '../components/PantallaPartida'
import { Dialogo, PedirPista, Pistas, Aviso, mmss } from '../components/escape/Comun'
import { SALA_COMPONENTE, NOCHE, BOTON_N } from '../components/escape/SalasNavidad'
import {
  GUIA, PENALIZACION, CARAS, caraElfo, NIVELES, DURACIONES, SALAS, APRENDIDO, pistasSala,
  intro, ANTES, CODIGO_MAL, FINAL, SIN_TIEMPO, puntosFinal, nuevaPartida, trasCifra, reanudarPartida, tieneTodasLasCifras,
  etiquetaPeso, objetivoCarga, ciudad, postal, SUSTANCIAS, ESTADOS, intervaloCaldera, ESTILO, nombrePiezaBelen,
} from '../data/escape/tallerCongelado'

const CLAVE = 'tuthor_escape_navidad'
const leer = () => { try { return JSON.parse(localStorage.getItem(CLAVE)) } catch { return null } }
const guardar = e => { try { if (e) localStorage.setItem(CLAVE, JSON.stringify(e)); else localStorage.removeItem(CLAVE) } catch { /* sin almacenamiento */ } }
const T2 = (es, ca) => ({ es, ca })

// El elfo: su dibujo si ya está; si no, uno provisional dibujado aquí
function Elfo({ cara, grande = false }) {
  const [falla, setFalla] = useState(false)
  const cls = grande ? 'w-64 lg:w-80' : 'w-28 sm:w-56 lg:w-72'
  if (!falla) return <img src={caraElfo(cara)} alt="" onError={() => setFalla(true)} className={`${cls} shrink-0 select-none drop-shadow-2xl`} draggable="false" />
  const boca = { feliz: 'M44 70Q60 84 76 70', celebra: 'M42 68Q60 90 78 68Z', preocupado: 'M46 76Q60 68 74 76', tirita: 'M46 74L52 70L58 74L64 70L70 74' }[cara] ?? 'M46 72Q60 80 74 72'
  return (
    <svg viewBox="0 0 120 150" className={`${cls} shrink-0 drop-shadow-2xl`} aria-hidden="true">
      <path d="M22 46L60 4L98 46Z" fill="#16a34a" /><circle cx="60" cy="6" r="7" fill="#fff" />
      <rect x="18" y="40" width="84" height="12" rx="6" fill="#fff" />
      <path d="M20 62L4 50L22 76Z M100 62L116 50L98 76Z" fill="#f5c9a0" />
      <ellipse cx="60" cy="68" rx="40" ry="30" fill="#f8d5b0" />
      <circle cx="46" cy="62" r="4.5" fill="#1e293b" /><circle cx="74" cy="62" r="4.5" fill="#1e293b" />
      <circle cx="36" cy="74" r="6" fill="#fca5a5" opacity=".7" /><circle cx="84" cy="74" r="6" fill="#fca5a5" opacity=".7" />
      <path d={boca} stroke="#7f1d1d" strokeWidth="3.5" fill={cara === 'celebra' ? '#7f1d1d' : 'none'} strokeLinecap="round" />
      <path d="M28 96H92L100 150H20Z" fill="#dc2626" /><rect x="24" y="112" width="72" height="10" fill="#15803d" />
      <rect x="54" y="110" width="12" height="14" rx="2" fill="#facc15" />
    </svg>
  )
}

export default function EscapeNavidad() {
  const { lang, tr: trBase } = useLang()
  const { user } = useAuth()
  const l = lang === 'ca' ? 'ca' : 'es'
  const tr = useCallback(o => o[l] ?? o.es, [l])
  const [e, setE] = useState(null)          // la partida (null = portada)
  const [guardada, setGuardada] = useState(leer)
  const [ahora, setAhora] = useState(() => Date.now())
  const [aviso, setAviso] = useState(null)  // { texto, seg, t } tras un fallo
  const [nivel, setNivel] = useState('eso')
  const [duracion, setDuracion] = useState('corta')
  const [solucionario, setSolucionario] = useState(null)

  useEffect(() => { CARAS.forEach(c => { const i = new Image(); i.src = caraElfo(c) }) }, [])
  useEffect(() => { if (e) guardar(e) }, [e])
  // El reloj depende solo de si hay partida en marcha: si dependiera de la partida,
  // cada cambio (pasar diálogos deprisa) lo reiniciaría antes de avanzar
  const enMarcha = !!e && !e.fin
  useEffect(() => {
    if (!enMarcha) return
    const id = setInterval(() => setAhora(Date.now()), 500)
    return () => clearInterval(id)
  }, [enMarcha])

  const minutos = e ? DURACIONES.find(d => d.id === e.duracion).minutos : 20
  const restante = e ? minutos * 60 - Math.max(0, Math.floor(((e.fin ?? ahora) - e.inicio) / 1000)) - e.penal : minutos * 60
  useEffect(() => {
    if (!e || e.sinReloj || e.fin || restante > 0) return
    const id = setTimeout(() => setE(p => ({ ...p, sinReloj: true, cola: { lineas: [SIN_TIEMPO], luego: null } })), 0)
    return () => clearTimeout(id)
  }, [e, restante])

  const empezar = () => {
    const min = DURACIONES.find(d => d.id === duracion).minutos
    setE({ ...nuevaPartida(nivel, duracion), fase: 'plano', sala: null, cola: { lineas: intro(min), luego: null }, resueltas: [], pistas: {}, fallos: 0, penal: 0, inicio: Date.now(), sinReloj: false, fin: null })
    setAhora(Date.now())
    trackEvent('escape_inicio', { item_id: 'taller-congelado', nivel, duracion })
  }
  const continuar = () => { setAhora(Date.now()); setE(reanudarPartida(guardada)) }

  const finCola = useCallback(() => setE(p => {
    const luego = p.cola?.luego
    if (luego === 'resumen') return { ...p, cola: null, fase: 'resumen' }
    return { ...p, cola: null }
  }), [])

  const fallo = useCallback(texto => {
    const seg = e?.sinReloj ? 0 : PENALIZACION
    setE(p => ({ ...p, fallos: p.fallos + 1, penal: p.penal + seg }))
    setAviso({ texto: `${texto}${seg ? ` (−${seg} s)` : ''}`, seg, t: Date.now() })
  }, [e?.sinReloj])

  const salasPartida = useMemo(() => (e ? e.salas.map(id => SALAS.find(s => s.id === id)) : []), [e])
  const abrirSala = id => {
    setAviso(null)
    setE(p => ({ ...p, fase: 'sala', sala: id, cola: { lineas: ANTES[id], luego: null } }))
    trackEvent('escape_sala', { item_id: id })
  }
  const resuelta = () => setE(p => ({ ...p, fase: 'cifra', resueltas: [...p.resueltas, p.sala] }))
  const codigo = e ? e.salas.map(id => e.cifras[id]).join('') : ''
  const arranca = intento => {
    if (intento !== codigo) {
      setE(p => ({ ...p, fallos: p.fallos + 1, penal: p.penal + (p.sinReloj ? 0 : PENALIZACION), cola: { lineas: [CODIGO_MAL], luego: null } }))
      return
    }
    const fin = Date.now()
    const segundos = Math.floor((fin - e.inicio) / 1000)
    const puntos = puntosFinal(minutos, segundos, e.penal, e.sinReloj)
    setE(p => ({ ...p, fin, puntos, fase: 'final', cola: { lineas: FINAL, luego: 'resumen' } }))
    trackEvent('escape_fin', { item_id: 'taller-congelado', nivel: e.nivel, duracion: e.duracion })
    if (user) {
      saveActivity(user.uid, {
        type: 'juego', game: 'taller-congelado', category: `${e.nivel}-${e.duracion}`, score: puntos, timeSpent: segundos,
        coinsEarned: computeCoins('taller-congelado', { score: puntos }), userName: user.displayName, userPhoto: user.photoURL,
      }).catch(() => {})
    }
  }
  const reiniciar = () => { guardar(null); setGuardada(null); setE(null) }

  const textosDialogo = { sigue: tr(T2('Pulsa para seguir ▸', 'Prem per continuar ▸')), saltar: tr(T2('Saltar escena', 'Saltar escena')) }
  const textosPistas = { pista: tr(T2('Pista', 'Pista')), solucion: tr(T2('solución', 'solució')), pedir: tr(T2('Pedir pista', 'Demanar pista')) }
  const meta = (
    <SEOHead path="/juegos/taller-congelado"
      title={trBase({ es: 'Escape room de Navidad para clase: El Taller Congelado', ca: 'Escape room de Nadal per a classe: El Taller Glaçat' })}
      description={trBase({ es: 'Escape room de Navidad gratis para jugar con la clase en el proyector: seis salas de ciencias, mates, arte y geografía, para Primaria, ESO o expertos.', ca: 'Escape room de Nadal gratuït per jugar amb la classe al projector: sis sales de ciències, mates, art i geografia, per a Primària, ESO o experts.' })} />
  )

  // ── Portada ──
  if (!e) return (
    <div className="relative z-10 min-h-[calc(100vh-4rem)] bg-gradient-to-b from-[#0b1530] to-[#13254d] px-4 py-8 sm:py-14 overflow-hidden">
      {meta}
      <Nieve />
      <div className="relative max-w-5xl mx-auto grid md:grid-cols-[1fr_auto] gap-6 items-end">
        <div className={`${NOCHE} rounded-3xl p-6 sm:p-10 shadow-2xl`}>
          <p className="text-sm sm:text-base font-bold text-sky-200/80">{tr(T2('Escape room de Navidad · Para jugar en clase', 'Escape room de Nadal · Per jugar a classe'))}</p>
          <h1 className="text-4xl sm:text-6xl font-black mt-2 mb-4 text-white">❄️ {tr(T2('El Taller Congelado', 'El Taller Glaçat'))}</h1>
          <p className="text-lg sm:text-xl leading-relaxed mb-3 text-white/90">{tr(T2(`Una ola de frío ha congelado la Gran Máquina que reparte los regalos, y hoy es 24 de diciembre. El elfo ${GUIA.es} necesita a toda la clase para encontrar el código de arranque antes de medianoche.`, `Una onada de fred ha glaçat la Gran Màquina que reparteix els regals, i avui és 24 de desembre. L’elf ${GUIA.ca} necessita tota la classe per trobar el codi d’engegada abans de mitjanit.`))}</p>
          <p className="text-base sm:text-lg leading-relaxed mb-6 text-white/70">{tr(T2('Salas de ciencias, matemáticas, arte y geografía. Para el proyector: uno maneja el ordenador y el resto de la clase piensa en voz alta.', 'Sales de ciències, matemàtiques, art i geografia. Per al projector: un fa anar l’ordinador i la resta de la classe pensa en veu alta.'))}</p>

          <p className="text-sky-200 font-bold mb-2">{tr(T2('Nivel', 'Nivell'))}</p>
          <div className="grid grid-cols-3 gap-2 mb-4">
            {NIVELES.map(n => (
              <button key={n.id} type="button" onClick={() => setNivel(n.id)}
                className={`rounded-xl p-3 text-left border-2 ${nivel === n.id ? 'border-amber-300 bg-amber-300/15' : 'border-white/15 hover:border-white/40'}`}>
                <p className="text-white font-black text-base sm:text-lg">{tr(n.nombre)}</p>
                <p className="text-white/60 text-xs sm:text-sm">{tr(n.sub)}</p>
              </button>
            ))}
          </div>
          <p className="text-sky-200 font-bold mb-2">{tr(T2('Duración', 'Durada'))}</p>
          <div className="grid grid-cols-2 gap-2 mb-6">
            {DURACIONES.map(d => (
              <button key={d.id} type="button" onClick={() => setDuracion(d.id)}
                className={`rounded-xl p-3 text-left border-2 ${duracion === d.id ? 'border-amber-300 bg-amber-300/15' : 'border-white/15 hover:border-white/40'}`}>
                <p className="text-white font-black text-base sm:text-lg">{tr(d.nombre)}</p>
                <p className="text-white/60 text-xs sm:text-sm">{tr(d.sub)}</p>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" className={BOTON_N} onClick={empezar}>🎁 {tr(T2('Empezar la partida', 'Començar la partida'))}</button>
            {guardada && !guardada.fin && <button type="button" className="rounded-xl border-2 border-white/40 text-white font-bold px-4 py-2.5" onClick={continuar}>{tr(T2('Continuar la partida guardada', 'Continuar la partida desada'))}</button>}
          </div>

          <button type="button" onClick={() => setSolucionario(s => (s ? null : nuevaPartida(nivel, 'completa')))} className="mt-6 text-sm font-bold underline text-white/60">
            {solucionario ? tr(T2('Ocultar el solucionario', 'Amagar el solucionari')) : tr(T2('Ver el solucionario (para el profe)', 'Veure el solucionari (per al profe)'))}
          </button>
          {solucionario && <Solucionario p={solucionario} l={l} tr={tr} />}
        </div>
        <div className="hidden md:block"><Elfo cara="senala" grande /></div>
      </div>
      <div className="relative max-w-5xl mx-auto"><PieJuego className="mt-10" /></div>
    </div>
  )

  const sala = e.sala ? SALAS.find(s => s.id === e.sala) : null
  const SalaActual = sala ? SALA_COMPONENTE[sala.id] : null
  const pistas = sala ? pistasSala(sala.id, e.nivel, e.datos[sala.id]).map(tr) : []

  const ayuda = sala && {
    pistas, usadas: e.pistas[sala.id] ?? 0, textos: textosPistas,
    onUsa: () => setE(p => ({ ...p, pistas: { ...p.pistas, [sala.id]: (p.pistas[sala.id] ?? 0) + 1 } })),
  }

  // ── Partida ──
  return (
    <PantallaPartida conMenu ancho={1152} activo={e.fase !== 'resumen'} pantalla={`${e.fase} ${e.sala}`} className="relative z-10 min-h-[calc(100vh-4rem)] bg-gradient-to-b from-[#0b1530] to-[#13254d] pb-16 lg:pb-5">
      {meta}
      <div className="sticky top-0 z-30 bg-[#081026]/95 border-b border-sky-300/20 px-3 py-2">
        <div className="max-w-6xl mx-auto flex items-center gap-3 sm:gap-5">
          <span className={`font-black text-2xl sm:text-4xl tabular-nums ${e.sinReloj ? 'text-white/40' : restante < 120 ? 'text-red-400 animate-pulse' : 'text-white'}`}>
            ⏰ {e.sinReloj ? '--:--' : mmss(Math.max(0, restante))}
          </span>
          {aviso?.seg > 0 && ahora - aviso.t < 2500 && <span className="text-red-400 font-black text-lg">−{aviso.seg} s</span>}
          <div className="ml-auto flex gap-1.5 sm:gap-2">
            {e.salas.map((id, i) => (
              <span key={id} className={`w-9 h-11 sm:w-11 sm:h-14 rounded-lg flex items-center justify-center font-black text-xl sm:text-2xl border-2 ${e.resueltas.includes(id) ? 'bg-amber-300 text-slate-900 border-amber-200' : 'bg-white/5 text-white/30 border-white/15'}`}
                title={tr(SALAS.find(s => s.id === id).nombre)}>
                {e.resueltas.includes(id) ? e.cifras[id] : i + 1}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-3 sm:px-5 pt-5">
        {e.fase === 'plano' && (
          <>
            <h2 className="text-white font-black text-2xl sm:text-4xl mb-1">🗺️ {tr(T2('Plano del taller', 'Plànol del taller'))}</h2>
            <p className="text-white/60 text-base sm:text-lg mb-4">{tr(T2('Elegid una sala. Cada una guarda una cifra del código de arranque.', 'Trieu una sala. Cadascuna guarda una xifra del codi d’engegada.'))}</p>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {salasPartida.map((s, i) => {
                const hecha = e.resueltas.includes(s.id)
                return (
                  <button key={s.id} type="button" disabled={hecha} onClick={() => abrirSala(s.id)}
                    className={`relative rounded-2xl p-4 sm:p-6 text-left border-2 transition-all ${hecha ? 'border-amber-300/50 bg-amber-300/10' : 'border-sky-300/25 bg-[#13254d] hover:border-amber-300 hover:-translate-y-0.5'}`}>
                    <span className="absolute top-3 right-4 text-white/40 font-black text-xl">{i + 1}</span>
                    <span className="text-4xl sm:text-5xl">{hecha ? '✅' : s.emoji}</span>
                    <p className="text-white font-black text-lg sm:text-2xl mt-2">{tr(s.nombre)}</p>
                    <p className="text-white/50 text-sm sm:text-base">{tr(s.tema)}</p>
                    {hecha && <p className="text-amber-300 font-bold text-sm mt-1">{tr(T2('Cifra', 'Xifra'))}: {e.cifras[s.id]}</p>}
                  </button>
                )
              })}
            </div>
          </>
        )}

        {e.fase === 'sala' && sala && (
          <>
            <div className="flex items-center gap-3 mb-3">
              <button type="button" className="inline-flex items-center rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold px-4 py-2.5" onClick={() => setE(p => ({ ...p, fase: 'plano', sala: null }))}>← {tr(T2('Plano', 'Plànol'))}</button>
              <h2 className="text-white font-black text-2xl sm:text-4xl">{sala.emoji} {tr(sala.nombre)}</h2>
              <span className="hidden lg:block ml-auto"><PedirPista {...ayuda} /></span>
            </div>
            <SalaActual key={sala.id} nivel={e.nivel} d={e.datos[sala.id]} lang={l} tr={tr} pistasUsadas={e.pistas[sala.id] ?? 0} onResuelta={resuelta} onFallo={fallo} />
            <Aviso texto={aviso?.texto} />
            <Pistas {...ayuda} />
          </>
        )}

        {e.fase === 'cifra' && sala && (
          <div className={`${NOCHE} max-w-2xl mx-auto mt-4 rounded-3xl p-6 sm:p-10 shadow-2xl text-center`}>
            <p className="font-bold text-sky-200 text-base sm:text-lg">{tr(T2('Cifra recuperada', 'Xifra recuperada'))} · {tr(sala.nombre)}</p>
            <div className="mx-auto my-4 w-28 h-36 sm:w-36 sm:h-44 rounded-2xl bg-amber-300 border-4 border-amber-100 flex items-center justify-center shadow-xl">
              <span className="font-black text-7xl sm:text-8xl text-slate-900">{e.cifras[sala.id]}</span>
            </div>
            <p className="text-white/60 font-bold">{tr(T2(`Posición ${e.salas.indexOf(sala.id) + 1} del código`, `Posició ${e.salas.indexOf(sala.id) + 1} del codi`))}</p>
            <p className="text-white text-lg sm:text-xl mt-4 text-left">💡 {tr(APRENDIDO[sala.id])}</p>
            <button type="button" className={`${BOTON_N} mt-6`} onClick={() => setE(trasCifra)}>{tr(tieneTodasLasCifras(e)
              ? T2('Ir al panel ▸', 'Anar al panell ▸')
              : T2('Volver al plano ▸', 'Tornar al plànol ▸'))}</button>
          </div>
        )}

        {e.fase === 'panel' && <Panel n={e.salas.length} cifras={e.salas.map((id, i) => ({ id, i, c: e.cifras[id], nombre: tr(SALAS.find(s => s.id === id).nombre) }))} onArranca={arranca} tr={tr} />}

        {e.fase === 'final' && (
          <div className={`${NOCHE} max-w-2xl mx-auto rounded-3xl p-8 mt-6 text-center`}>
            <p className="text-7xl mb-3">🎁</p>
            <h2 className="text-3xl sm:text-5xl font-black text-white">{tr(T2('¡La máquina arranca!', 'La màquina s’engega!'))}</h2>
          </div>
        )}

        {e.fase === 'resumen' && (
          <GameEndScreen game="taller-congelado" emoji="🎁" title={tr(T2('¡Navidad salvada!', 'Nadal salvat!'))} score={e.puntos ?? 600}
            message={tr(T2('La Gran Máquina vuelve a funcionar y los regalos ya vuelan por todo el mundo.', 'La Gran Màquina torna a funcionar i els regals ja volen per tot el món.'))}
            stats={[
              { label: tr(T2('tiempo', 'temps')), value: mmss(Math.floor((e.fin - e.inicio) / 1000)), emoji: '⏱️' },
              { label: tr(T2('pistas', 'pistes')), value: Object.values(e.pistas).reduce((a, b) => a + b, 0), emoji: '💡' },
              { label: tr(T2('fallos', 'errors')), value: e.fallos, emoji: '❌' },
            ]}
            shareText={tr(T2('¡Hemos salvado la Navidad en El Taller Congelado! Escape room de Navidad en Tuthor.', 'Hem salvat el Nadal a El Taller Glaçat! Escape room de Nadal a Tuthor.'))}
            user={user} lang={l} onPlayAgain={reiniciar} playAgainLabel={tr(T2('Jugar otra vez', 'Tornar a jugar'))} />
        )}
      </div>

      {e.cola && (
        <Dialogo key={tr(e.cola.lineas[0][1])} lineas={e.cola.lineas.map(([c, t]) => [c, tr(t)])} nombre={tr(GUIA)} onFin={finCola}
          retrato={cara => <Elfo cara={cara} />} textos={textosDialogo} />
      )}
    </PantallaPartida>
  )
}

function Nieve() {
  const copos = useMemo(() => Array.from({ length: 40 }, (_, i) => ({ x: (i * 37) % 100, y: (i * 53) % 100, r: 1 + (i % 3) })), [])
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-60" aria-hidden="true">
      {copos.map((c, i) => <circle key={i} cx={`${c.x}%`} cy={`${c.y}%`} r={c.r} fill="#fff" />)}
    </svg>
  )
}

function Panel({ n, cifras, onArranca, tr }) {
  const [d, setD] = useState(() => Array(n).fill(''))
  const pon = (i, v) => {
    const c = v.replace(/\D/g, '').slice(-1)
    setD(x => { const m = [...x]; m[i] = c; return m })
    if (c && i < n - 1) document.getElementById(`panel-${i + 1}`)?.focus()
  }
  return (
    <div className="max-w-3xl mx-auto mt-4 text-center">
      <h2 className="text-white font-black text-2xl sm:text-4xl mb-2">⚙️ {tr(T2('Panel de arranque', 'Panell d’engegada'))}</h2>
      <p className="text-white/70 text-base sm:text-xl mb-4">{tr(T2('Las cifras, en el orden de las salas del plano.', 'Les xifres, en l’ordre de les sales del plànol.'))}</p>
      <div className="flex flex-wrap justify-center gap-2 mb-5">
        {cifras.map(x => <span key={x.id} className={`${NOCHE} rounded-lg px-3 py-1.5 font-bold text-sm sm:text-base text-white`}>{x.nombre}: <b className="text-xl text-amber-300">{x.c}</b></span>)}
      </div>
      <form onSubmit={ev => { ev.preventDefault(); onArranca(d.join('')) }}>
        <div className="flex justify-center gap-2 sm:gap-3 mb-5">
          {d.map((v, i) => (
            <input key={i} id={`panel-${i}`} value={v} onChange={ev => pon(i, ev.target.value)} inputMode="numeric" maxLength={2} aria-label={`${i + 1}`}
              className="w-12 h-16 sm:w-16 sm:h-20 rounded-xl bg-[#081026] border-2 border-red-500 text-amber-200 text-center font-black text-3xl sm:text-4xl focus:outline-none focus:border-amber-300" />
          ))}
        </div>
        <button type="submit" className={BOTON_N} disabled={d.some(x => x === '')}>🔴 {tr(T2('Arrancar la máquina', 'Engegar la màquina'))}</button>
      </form>
    </div>
  )
}

// Solucionario para el profe: una partida de ejemplo del nivel elegido (en
// cada partida cambian los números; la mecánica y las pistas, no).
function Solucionario({ p, l, tr }) {
  const d = p.datos
  const [lo, hi] = intervaloCaldera(d.caldera.tubos)
  const filas = [
    [SALAS[0], tr(T2(`Tubos: ${d.caldera.tubos.map(t => `${SUSTANCIAS[t.s].nombre.es} (${ESTADOS[t.estado].es})`).join(', ')}. Vale cualquier temperatura entre ${lo} y ${hi} °C, sin incluirlas.`, `Tubs: ${d.caldera.tubos.map(t => `${SUSTANCIAS[t.s].nombre.ca} (${ESTADOS[t.estado].ca})`).join(', ')}. Val qualsevol temperatura entre ${lo} i ${hi} °C, sense incloure-les.`))],
    [SALAS[1], `${objetivoCarga(p.nivel, d.carga)} = ${d.carga.buenos.map(i => etiquetaPeso(p.nivel, d.carga.pesos[i], d.carga.unidad[i])).join(' + ')}`],
    [SALAS[2], d.belen.estilos.map(e => `${tr(ESTILO(e))}: ${d.belen.piezas.filter(k => d.belen.de[k] === e).map(k => nombrePiezaBelen(k, l).toLowerCase()).join(', ')}`).join(' · ')],
    [SALAS[3], tr(T2('Copiar por los ejes (la solución se dibuja al pedir la tercera pista).', 'Copiar pels eixos (la solució es dibuixa en demanar la tercera pista).'))],
    [SALAS[4], d.ruta.orden.map(id => ciudad(id).nombre[l] ?? ciudad(id).nombre.es).join(' → ')],
    [SALAS[5], d.postales.isos.map(iso => `${postal(iso).saludo} → ${postal(iso).pais[l]}`).join(' · ')],
  ]
  return (
    <div className="mt-3 text-sm sm:text-base text-white/85">
      <p className="mb-2 text-white/60">{tr(T2('Ejemplo de una partida de este nivel: los números cambian en cada partida, pero la tercera pista de cada sala siempre da la solución. Las salas exprés son las tres primeras.', 'Exemple d’una partida d’aquest nivell: els números canvien a cada partida, però la tercera pista de cada sala sempre dona la solució. Les sales exprés són les tres primeres.'))}</p>
      <ol className="space-y-2 list-decimal pl-5">
        {filas.map(([s, t]) => <li key={s.id}><b>{tr(s.nombre)}:</b> {t}</li>)}
        <li><b>{tr(T2('Panel de arranque', 'Panell d’engegada'))}:</b> {tr(T2('las cifras de las salas en el orden del plano (cambian en cada partida).', 'les xifres de les sales en l’ordre del plànol (canvien a cada partida).'))}</li>
      </ol>
    </div>
  )
}
