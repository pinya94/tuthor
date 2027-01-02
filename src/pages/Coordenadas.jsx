import { useState, useRef, useEffect } from 'react'
import DondeVuelve from '../components/DondeVuelve'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { nuevoMazo, distanciaKm, evaluarDistancia } from '../lib/coordenadas'
import GameEndScreen from '../components/GameEndScreen'
import SEOHead from '../components/SEOHead'
import { HudPartida, Vidas } from '../components/RitmoPartida'
import MapaCoordenadas, { FlagImg, fmtCoord } from '../components/MapaCoordenadas'
import { IconoIntro, ComoSeJuega } from '../components/IntroJuego'
import { ArteJuego } from '../components/arte'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import { capitalDe, nombrePais } from '../lib/nombresPaises'
import { enIdioma } from '../lib/pistasPaises'
import { miles } from '../lib/numeros'

// Roguelike corto: 10 rondas como máximo (el pool tiene 40 países, no hace
// falta cubrirlo entero en una partida) o hasta que se acaben las vidas. Sin
// reloj ni sonda animada — mismo criterio que orbita.js: el reto es saber la
// posición real, no ser rápido de dedos.
const VIDAS_INICIALES = 3
const MAX_RONDAS = 10

const UI = {
  es: {
    titulo: 'Coordenadas',
    desc: 'Mueve la latitud y la longitud hasta donde creas que está el país pedido y confirma. Cuanto más cerca en el mapa real, más puntos.',
    empezar: '¡Empezar! →',
    comoFunciona: 'Cómo funciona',
    paso1: 'Se pide un país: toca el mapa donde creas que está (o afina con los sliders)',
    paso2: 'Sin prisa ni reloj — decide con calma y confirma cuando estés seguro',
    paso3: 'Cuanto más cerca esté tu marca de la real, más puntos. Muy lejos, pierdes una vida',
    paso4: `Tienes ${VIDAS_INICIALES} vidas — la partida acaba si se agotan o tras ${MAX_RONDAS} países`,
    salir: '← Salir',
    confirmar: '📍 Confirmar posición',
    objetivo: 'Marca en el mapa:',
    tocaMapa: '👆 Toca el mapa para colocar tu marca',
    ajuste: 'Ajuste fino',
    latitud: 'Latitud', longitud: 'Longitud',
    norte: 'N', sur: 'S', este: 'E', oeste: 'O',
    perfecto: '¡En el sitio exacto!', cerca: 'Cerca — buena zona', fallo: 'Lejos de ahí',
    siguiente: 'Siguiente país →', verResultado: 'Ver resultado →',
    finPartida: 'Partida terminada', reintentar: '🌐 Nueva partida', volverMenu: '← Volver al menú',
    paisesLbl: 'Países', rachaLbl: 'Mejor racha',
    distanciaLbl: 'Distancia', estaLbl: 'Está hacia', capitalLbl: 'Capital',
  },
  en: {
    titulo: 'Coordinates',
    desc: 'Move latitude and longitude to where you think the requested country is and confirm. The closer on the real map, the more points.',
    empezar: 'Start! →',
    comoFunciona: 'How it works',
    paso1: 'A country is requested: tap the map where you think it is (or fine-tune with the sliders)',
    paso2: 'No rush, no clock — decide calmly and confirm once you are sure',
    paso3: 'The closer your mark is to the real spot, the more points. Too far, you lose a life',
    paso4: `You have ${VIDAS_INICIALES} lives — the game ends when they run out or after ${MAX_RONDAS} countries`,
    salir: '← Exit',
    confirmar: '📍 Confirm position',
    objetivo: 'Mark on the map:',
    tocaMapa: '👆 Tap the map to place your mark',
    ajuste: 'Fine-tune',
    latitud: 'Latitude', longitud: 'Longitude',
    norte: 'N', sur: 'S', este: 'E', oeste: 'W',
    perfecto: 'Right on the spot!', cerca: 'Close — good region', fallo: 'Way off',
    siguiente: 'Next country →', verResultado: 'See result →',
    finPartida: 'Game over', reintentar: '🌐 New game', volverMenu: '← Back to menu',
    paisesLbl: 'Countries', rachaLbl: 'Best streak',
    distanciaLbl: 'Distance', estaLbl: 'It is at about', capitalLbl: 'Capital',
  },
  ca: {
    titulo: 'Coordenades',
    desc: 'Mou la latitud i la longitud fins on creguis que és el país demanat i confirma. Com més a prop al mapa real, més punts.',
    empezar: 'Comença! →',
    comoFunciona: 'Com funciona',
    paso1: 'Es demana un país: toca el mapa on creguis que és (o afina amb els sliders)',
    paso2: 'Sense presses ni rellotge — decideix amb calma i confirma quan estiguis segur',
    paso3: 'Com més a prop estigui la teva marca de la real, més punts. Molt lluny, perds una vida',
    paso4: `Tens ${VIDAS_INICIALES} vides — la partida acaba si s'acaben o després de ${MAX_RONDAS} països`,
    salir: '← Sortir',
    confirmar: '📍 Confirma la posició',
    objetivo: 'Marca al mapa:',
    tocaMapa: '👆 Toca el mapa per col·locar la teva marca',
    ajuste: 'Ajust fi',
    latitud: 'Latitud', longitud: 'Longitud',
    norte: 'N', sur: 'S', este: 'E', oeste: 'O',
    perfecto: 'Just al lloc exacte!', cerca: 'A prop — bona zona', fallo: 'Lluny d\'aquí',
    siguiente: 'Següent país →', verResultado: 'Veure resultat →',
    finPartida: 'Partida acabada', reintentar: '🌐 Nova partida', volverMenu: '← Torna al menú',
    paisesLbl: 'Països', rachaLbl: 'Millor ratxa',
    distanciaLbl: 'Distància', estaLbl: 'És cap a', capitalLbl: 'Capital',
  },
}

export default function Coordenadas() {
  const { lang, localPath } = useLang()
  const { user } = useAuth()
  const l = lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es'
  const t = UI[l]

  const [fase, setFase]     = useState('intro') // intro | jugando | resultado | fin
  const [cola, setCola]     = useState([])
  const [pais, setPais]     = useState(null)
  const [vidas, setVidas]   = useState(VIDAS_INICIALES)
  const [puntos, setPuntos] = useState(0)
  const [racha, setRacha]   = useState(0)
  const [mejorRacha, setMejorRacha] = useState(0)
  const [rondas, setRondas] = useState(0)
  const [latVal, setLatVal] = useState(0)
  const [lonVal, setLonVal] = useState(0)
  const [feedback, setFeedback] = useState(null)
  const [saved, setSaved]   = useState(false)

  const gameStartRef = useRef(null)

  function iniciar() {
    const mazo = nuevoMazo()
    setPais(mazo[0])
    setCola(mazo.slice(1))
    setVidas(VIDAS_INICIALES)
    setPuntos(0)
    setRacha(0)
    setMejorRacha(0)
    setRondas(0)
    setFeedback(null)
    setSaved(false)
    setLatVal(0)
    setLonVal(0)
    setFase('jugando')
    gameStartRef.current = Date.now()
  }

  useEffect(() => {
    if (fase !== 'fin' || saved || !user) return
    setSaved(true)
    const timeSpent = gameStartRef.current ? Math.round((Date.now() - gameStartRef.current) / 1000) : 0
    saveActivity(user.uid, {
      type: 'juego', game: 'coordenadas', category: 'geografia',
      score: puntos, passed: rondas >= 5, timeSpent,
      coinsEarned: computeCoins('coordenadas', { score: puntos }),
      userName: user.displayName, userPhoto: user.photoURL,
    }).catch(() => {})
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fase])

  function confirmar() {
    if (fase !== 'jugando' || !pais) return
    const km = distanciaKm(latVal, lonVal, pais.lat, pais.lon)
    const resultado = evaluarDistancia(km)
    const gano = resultado !== 'fallo'
    const base = resultado === 'perfecto' ? 100 : resultado === 'cerca' ? 50 : 0
    const bonus = resultado === 'perfecto' ? Math.min(racha * 10, 50) : 0
    const pts = base + bonus
    const nuevaRacha = resultado === 'perfecto' ? racha + 1 : 0
    const vidasRestantes = gano ? vidas : vidas - 1

    if (gano) setPuntos(p => p + pts)
    setRondas(r => r + 1)
    setRacha(nuevaRacha)
    setMejorRacha(m => Math.max(m, nuevaRacha))
    setVidas(vidasRestantes)
    setFeedback({ resultado, pts, vidasRestantes, pais, km: Math.round(km), guessLat: latVal, guessLon: lonVal })
    setFase('resultado')
  }

  function siguiente() {
    if (feedback && feedback.vidasRestantes <= 0) { setFase('fin'); return }
    if (rondas >= MAX_RONDAS || cola.length === 0) { setFase('fin'); return }
    setPais(cola[0])
    setCola(cola.slice(1))
    setFeedback(null)
    setLatVal(0)
    setLonVal(0)
    setFase('jugando')
  }

  const seo = {
    es: { title: 'Coordenadas — Sitúa el país en el mapa', desc: 'Mueve la latitud y la longitud hasta donde creas que está cada país y confirma. Aprende a leer coordenadas geográficas jugando, sin reloj ni reflejos. Juego de geografía gratis.', path: '/juegos/coordenadas' },
    en: { title: 'Coordinates — Place the country on the map', desc: 'Move latitude and longitude to where you think each country is and confirm. Learn to read geographic coordinates by playing, no clock or reflexes needed. Free geography game.', path: '/en/juegos/coordenadas' },
    ca: { title: 'Coordenades — Situa el país al mapa', desc: 'Mou la latitud i la longitud fins on creguis que és cada país i confirma. Aprèn a llegir coordenades geogràfiques jugant, sense rellotge ni reflexos. Joc de geografia gratis.', path: '/ca/juegos/coordenadas' },
  }[l]

  // ── INTRO ──────────────────────────────────────────────────────────────────
  // Desde la lista se juega directamente
  useArranqueDirecto(iniciar)

  if (fase === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100dvh-4rem)] px-4 py-8">
        <SEOHead title={seo.title} description={seo.desc} path={seo.path} lang={l} />
        <div className="max-w-xl w-full flex flex-col items-center">
          <Link to={localPath('/juegos')}
            className="text-center text-white/30 hover:text-white/60 text-sm mb-6 flex items-center gap-1 transition-colors">
            <DondeVuelve to={localPath('/juegos')} />
          </Link>


          <div className="text-center mb-7">
            <ArteJuego slug="coordenadas" className="w-full max-w-[240px] mx-auto aspect-video block mb-3" />
            <h1 className="text-4xl font-black text-white mb-2">{t.titulo}</h1>
            <p className="text-white/40">{t.desc}</p>
          </div>


          <button onClick={iniciar}
            className="w-full py-4 bg-[#EDAE49] hover:bg-amber-300 text-black font-black text-xl rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-amber-500/30">
            {t.empezar}
          </button>
          <ComoSeJuega>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 w-full">
          <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-3">{t.comoFunciona}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {[
              ['🧭', t.paso1],
              ['🤔', t.paso2],
              ['🎯', t.paso3],
              ['❤️', t.paso4],
            ].map(([e, txt]) => (
              <div key={txt} className="flex items-start gap-2 text-sm text-white/50">
                <IconoIntro emoji={e} />
                <span>{txt}</span>
              </div>
            ))}
          </div>
        </div>
          </ComoSeJuega>
        </div>
      </div>
    )
  }

  // ── JUGANDO Y CORRIGIENDO ── en la misma pantalla, con el mapa siempre en su sitio
  const corregido = fase === 'resultado' ? feedback : null
  if ((fase === 'jugando' && pais) || corregido) {
    const p = corregido?.pais ?? pais
    const color = !corregido ? 'text-white/40' : corregido.resultado === 'perfecto' ? 'text-green-400' : corregido.resultado === 'cerca' ? 'text-yellow-400' : 'text-red-400'
    return (
      <div className="relative z-10 flex flex-col min-h-[calc(100dvh-4rem)] px-4 md:px-8 py-4 max-w-2xl mx-auto w-full">
        <SEOHead title={seo.title} description={seo.desc} path={seo.path} lang={l} />
        <HudPartida puntos={puntos} racha={racha} icono="🌐" reloj={`${corregido ? rondas : rondas + 1}/${MAX_RONDAS}`}
          extra={<Vidas quedan={vidas} de={VIDAS_INICIALES} />} onTerminar={() => setFase('fin')} />

        <p className={`text-center h-6 ${color} ${corregido ? 'text-base font-black' : 'text-xs uppercase tracking-widest leading-6'}`}>
          {corregido ? <>{t[corregido.resultado]}{corregido.pts > 0 && ` · +${corregido.pts}`}</> : t.objetivo}
        </p>
        <p className="text-center text-2xl font-black text-white mb-3">
          <FlagImg bandera={p.bandera} /> {nombrePais(p, l)}
        </p>

        {corregido
          ? <MapaCoordenadas guessLat={corregido.guessLat} guessLon={corregido.guessLon} real={{ ...p, resultado: corregido.resultado }} revelado={true} />
          : <MapaCoordenadas guessLat={latVal} guessLon={lonVal} real={null} revelado={false}
              onPick={(lat, lon) => { setLatVal(Math.round(lat)); setLonVal(Math.round(lon)) }} />}

        {corregido ? (
          <>
            <p className="text-center text-white/60 text-sm mt-2">
              {t.distanciaLbl}: <b className="text-white tabular-nums">{miles(corregido.km, l)} km</b>
              {' · '}{t.estaLbl} <b className="text-white">{fmtCoord(p.lat, t.norte, t.sur)}, {fmtCoord(p.lon, t.este, t.oeste)}</b>
            </p>
            <div className="bg-[#141b2e] border border-white/[0.08] rounded-2xl p-4 mt-2 text-sm text-white/60 leading-relaxed">
              <span className="font-semibold text-white/80">{t.capitalLbl}:</span> {capitalDe(p, l)}
              <span> · {enIdioma(p.famoso, l)}</span>
            </div>
            <button onClick={siguiente}
              className="w-full mt-4 py-4 rounded-2xl bg-[#EDAE49] hover:bg-amber-300 text-black font-black text-lg transition-all hover:scale-[1.02]">
              {corregido.vidasRestantes <= 0 || rondas >= MAX_RONDAS || cola.length === 0 ? t.verResultado : t.siguiente}
            </button>
          </>
        ) : (
          <>
            <p className="text-center text-white/60 text-sm mt-2">{t.tocaMapa}</p>
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mt-2">
              {[[t.latitud, latVal, setLatVal, 90, t.norte, t.sur], [t.longitud, lonVal, setLonVal, 180, t.este, t.oeste]].map(([nombre, v, pon, tope, mas, menos]) => (
                <label key={nombre} className="block">
                  <span className="flex justify-between text-xs text-white/50 mb-1">
                    {nombre}<span className="font-mono text-white">{fmtCoord(v, mas, menos)}</span>
                  </span>
                  <input type="range" min={-tope} max={tope} value={v} onChange={e => pon(Number(e.target.value))} className="w-full accent-[#EDAE49]" />
                </label>
              ))}
            </div>
            <button onClick={confirmar}
              className="w-full mt-4 py-4 rounded-2xl bg-[#EDAE49] hover:bg-amber-300 text-black font-black text-lg transition-all hover:scale-[1.02] active:scale-[0.97] shadow-lg shadow-amber-500/20">
              {t.confirmar}
            </button>
          </>
        )}
      </div>
    )
  }

  // ── FIN ────────────────────────────────────────────────────────────────────
  if (fase === 'fin') {
    const emoji = rondas >= MAX_RONDAS ? '🏆' : rondas >= 5 ? '🌐' : rondas >= 3 ? '🧭' : '🗺️'
    const shareText = l === 'en'
      ? `I placed ${rondas} countries and scored ${puntos.toLocaleString()} pts in Coordinates 🌐 — can you beat me? https://tuthor.es/juegos/coordenadas`
      : l === 'ca'
      ? `He situat ${rondas} països i he fet ${puntos.toLocaleString()} pts a Coordenades 🌐 — pots superar-me? https://tuthor.es/juegos/coordenadas`
      : `He situado ${rondas} países y conseguido ${puntos.toLocaleString()} pts en Coordenadas 🌐 — ¿puedes superarme? https://tuthor.es/juegos/coordenadas`
    return (
      <GameEndScreen
        game="coordenadas"
        emoji={emoji}
        title={t.finPartida}
        score={puntos}
        stats={[
          { label: t.paisesLbl, value: `${rondas}/${MAX_RONDAS}`, emoji: '🌐' },
          { label: t.rachaLbl, value: `×${mejorRacha}`, emoji: '🔥' },
        ]}
        shareText={shareText}
        onPlayAgain={iniciar}
        playAgainLabel={t.reintentar}
        secondaryActions={[{ label: t.volverMenu, onClick: () => setFase('intro') }]}
        user={user} lang={l}
      />
    )
  }

  return null
}
