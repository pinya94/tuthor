import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { marcarSalida } from '../lib/analytics'
import { genMisionOrbita, nuevaBolsaOrbita, MISIONES_POR_PARTIDA } from '../lib/orbitaMisiones'
import GameEndScreen from '../components/GameEndScreen'
import SEOHead from '../components/SEOHead'
import PreguntaOrbita from '../components/orbita/PreguntaOrbita'
import { IconoIntro, ComoSeJuega, NivelBarras } from '../components/IntroJuego'
import { ArteJuego } from '../components/arte'
import { Corazon } from '../components/Iconos'

// Órbita 2.0 (1-dic-2026): campaña de 10 misiones variadas sin reloj, con
// 3 vidas (ver lib/orbitaMisiones). La sonda y el lanzamiento deliberado
// siguen siendo el centro; el reto es SABER, no ser rápido de dedos.
const VIDAS_INICIALES = 3
const T = (es, en, ca) => ({ es, en, ca })
const NIVELES = {
  facil: { emoji: '💚', label: T('Fácil', 'Easy', 'Fàcil'), desc: T('Los 8 planetas en orden, sus lunas, los anillos y quién es más grande', 'The 8 planets in order, their moons, rings and which is bigger', 'Els 8 planetes en ordre, les seves llunes, els anells i qui és més gran') },
  medio: { emoji: '💛', label: T('Medio', 'Medium', 'Mitjà'), desc: T('Distancias reales en UA y km (la Luna, los satélites), lunas de cada planeta y planetas enanos', 'Real distances in AU and km (the Moon, satellites), which moon goes where and dwarf planets', 'Distàncies reals en UA i km (la Lluna, els satèl·lits), llunes de cada planeta i planetes nans') },
  dificil: { emoji: '🔴', label: T('Difícil', 'Hard', 'Difícil'), desc: T('Años luz: estrellas y galaxias, lo que tarda la luz y las lunas de los gigantes', 'Light years: stars and galaxies, how long light takes and the giants’ moons', 'Anys llum: estrelles i galàxies, el que triga la llum i les llunes dels gegants') },
}

export default function Orbita() {
  const { lang, localPath, tr } = useLang()
  const { user } = useAuth()
  const l = lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es'

  const [fase, setFase] = useState('intro') // intro | jugando | resultado | fin
  const [nivel, setNivel] = useState('facil')
  const [mision, setMision] = useState(null)
  const [num, setNum] = useState(0)
  const [vidas, setVidas] = useState(VIDAS_INICIALES)
  const [puntos, setPuntos] = useState(0)
  const [racha, setRacha] = useState(0)
  const [mejorRacha, setMejorRacha] = useState(0)
  const [aciertos, setAciertos] = useState(0)
  const [feedback, setFeedback] = useState(null)
  const [cambio, setCambio] = useState(null)
  const bolsaRef = useRef(nuevaBolsaOrbita())
  const inicioRef = useRef(null)
  const guardadoRef = useRef(false)

  function iniciar(niv = nivel) {
    setNivel(niv)
    bolsaRef.current = nuevaBolsaOrbita()
    // Solo en desarrollo: ?mecanica=lunas fuerza un tipo de misión para revisarlo
    if (import.meta.env.DEV) { const m = new URLSearchParams(window.location.search).get('mecanica'); if (m) { bolsaRef.current.mecs = Array(200).fill(m); bolsaRef.current.ultima = '-' } }
    setMision({ ...genMisionOrbita(niv, { bolsa: bolsaRef.current }), uid: Math.random() })
    setNum(1); setVidas(VIDAS_INICIALES); setPuntos(0); setRacha(0); setMejorRacha(0); setAciertos(0)
    setFeedback(null); setCambio(null)
    guardadoRef.current = false
    inicioRef.current = Date.now()
    setFase('jugando')
  }

  useEffect(() => {
    if (fase !== 'fin' || guardadoRef.current || !user) return
    guardadoRef.current = true
    const timeSpent = inicioRef.current ? Math.round((Date.now() - inicioRef.current) / 1000) : 0
    saveActivity(user.uid, {
      type: 'juego', game: 'orbita', category: 'geologia',
      score: puntos, passed: aciertos >= 5, timeSpent,
      coinsEarned: computeCoins('orbita', { score: puntos }),
      userName: user.displayName, userPhoto: user.photoURL,
    }).catch(() => {})
  }, [fase, user, puntos, aciertos])

  function responder(resultado, elegida) {
    if (fase !== 'jugando') return
    const acierto = resultado !== 'fallo'
    const base = resultado === 'perfecto' ? 100 : resultado === 'bien' || resultado === 'orbita' ? 50 : 0
    const bonus = resultado === 'perfecto' ? Math.min(racha * 10, 50) : 0
    const nuevaRacha = resultado === 'perfecto' ? racha + 1 : acierto ? racha : 0
    setPuntos(p => p + base + bonus)
    setRacha(nuevaRacha); setMejorRacha(m => Math.max(m, nuevaRacha))
    if (acierto) setAciertos(a => a + 1)
    const vidasRestantes = acierto ? vidas : vidas - 1
    setVidas(vidasRestantes)
    setFeedback({ resultado, elegida, pts: base + bonus, vidasRestantes })
    setFase('resultado')
  }

  function siguiente() {
    if (feedback.vidasRestantes <= 0 || num >= MISIONES_POR_PARTIDA) { setFase('fin'); return }
    setMision({ ...genMisionOrbita(nivel, { bolsa: bolsaRef.current }), uid: Math.random() })
    setNum(n => n + 1)
    setFeedback(null)
    setFase('jugando')
  }

  const seo = {
    title: tr(T('Órbita — Juego del sistema solar: distancias, lunas, tamaños y años luz', 'Orbit — Solar system game: distances, moons, sizes and light years', 'Òrbita — Joc del sistema solar: distàncies, llunes, mides i anys llum')),
    desc: tr(T('Juego del sistema solar sin reloj: lanza la sonda a cada planeta, a la Luna o a Andrómeda con distancias reales, cuenta las lunas, ordena planetas por tamaño, coloca los planetas enanos y descubre cuánto tarda la luz. Gratis.',
      'A solar system game with no clock: launch the probe to each planet, the Moon or Andromeda using real distances, count the moons, order planets by size, place the dwarf planets and find out how long light takes. Free.',
      'Joc del sistema solar sense rellotge: llança la sonda a cada planeta, a la Lluna o a Andròmeda amb distàncies reals, compta les llunes, ordena planetes per mida, col·loca els planetes nans i descobreix quant triga la llum. Gratis.')),
    path: '/juegos/orbita',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  if (fase === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-xl w-full flex flex-col items-center">
          <Link to={localPath('/juegos')} className="text-center text-white/30 hover:text-white/60 text-sm mb-6">{tr(T('← Volver', '← Back', '← Enrere'))}</Link>
          <div className="text-center mb-6">
            <ArteJuego slug="orbita" className="w-full max-w-[240px] mx-auto aspect-video block mb-3" />
            <h1 className="text-4xl font-black text-white mb-2">{tr(T('Órbita', 'Orbit', 'Òrbita'))}</h1>
            <p className="text-white/50">{tr(T(`${MISIONES_POR_PARTIDA} misiones por el sistema solar y más allá. Sin reloj: piensa, lanza y aprende.`, `${MISIONES_POR_PARTIDA} missions across the solar system and beyond. No clock: think, launch and learn.`, `${MISIONES_POR_PARTIDA} missions pel sistema solar i més enllà. Sense rellotge: pensa, llança i aprèn.`))}</p>
          </div>
          <p className="text-white/40 text-xs uppercase tracking-widest text-center mb-2">{tr(T('Elige nivel', 'Choose a level', 'Tria nivell'))}</p>
          <div className="flex flex-wrap justify-center gap-1.5 p-1 bg-white/5 border border-white/10 rounded-xl mb-2">
            {Object.entries(NIVELES).map(([id, d], i) => (
              <button key={id} type="button" onClick={() => setNivel(id)}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold ${nivel === id ? 'bg-white/15 text-white' : 'text-white/40 hover:text-white/70'}`}>
                <NivelBarras clave={id} i={i} />{tr(d.label)}
              </button>
            ))}
          </div>
          <p className="text-white/40 text-xs text-center mb-5">{tr(NIVELES[nivel].desc)}</p>
          <button type="button" onClick={() => iniciar(nivel)}
            className="w-full py-4 bg-[#EDAE49] hover:bg-amber-400 text-black font-black text-xl rounded-2xl shadow-lg shadow-amber-500/30 mb-3">
            {tr(T('¡Empezar misión! →', 'Start mission! →', 'Comença la missió! →'))}
          </button>
          <ComoSeJuega>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-white/5 border border-white/10 rounded-2xl p-5 w-full">
              {[
                ['🛰️', T('Lanza la sonda a su distancia: en fácil, en el orden de los planetas; después, con distancias reales en UA, km y años luz.', 'Launch the probe to the right distance: on easy, in planet order; then with real distances in AU, km and light years.', 'Llança la sonda a la seva distància: en fàcil, en l’ordre dels planetes; després, amb distàncies reals en UA, km i anys llum.')],
                ['🌙', T('Cuenta lunas, ordena por tamaño, lleva cada luna a su planeta y coloca los planetas enanos.', 'Count moons, order by size, take each moon to its planet and place the dwarf planets.', 'Compta llunes, ordena per mida, porta cada lluna al seu planeta i col·loca els planetes nans.')],
                ['🤔', T('Sin reloj ni prisas: decide y confirma cuando estés seguro.', 'No clock, no rush: decide and confirm when you are sure.', 'Sense rellotge ni presses: decideix i confirma quan n’estiguis segur.')],
                ['❤️', T(`${VIDAS_INICIALES} vidas: cada misión fallida resta una.`, `${VIDAS_INICIALES} lives: each failed mission costs one.`, `${VIDAS_INICIALES} vides: cada missió fallida en resta una.`)],
              ].map(([e, txt]) => (
                <div key={e} className="flex items-start gap-2 text-sm text-white/55"><IconoIntro emoji={e} /><span>{tr(txt)}</span></div>
              ))}
            </div>
          </ComoSeJuega>
          <Link to={localPath('/examen/orbita-test')} className="inline-block text-center text-white/30 hover:text-white/60 text-sm">{tr(T('Examen con la mecánica del juego →', 'Exam using the game mechanic →', 'Examen amb la mecànica del joc →'))}</Link>
        </div>
      </div>
    )
  }

  if (fase === 'fin') {
    const emoji = aciertos >= 9 ? '🏆' : aciertos >= 6 ? '🛰️' : aciertos >= 3 ? '🚀' : '☄️'
    const shareText = tr(T(
      `He completado ${aciertos} misiones de ${MISIONES_POR_PARTIDA} en Órbita 🛰️ (${puntos} pts) — ¿puedes superarme? https://tuthor.es/juegos/orbita`,
      `I completed ${aciertos} of ${MISIONES_POR_PARTIDA} missions in Orbit 🛰️ (${puntos} pts) — can you beat me? https://tuthor.es/en/juegos/orbita`,
      `He completat ${aciertos} missions de ${MISIONES_POR_PARTIDA} a Òrbita 🛰️ (${puntos} pts) — em pots superar? https://tuthor.es/ca/juegos/orbita`))
    return (
      <GameEndScreen game="orbita" emoji={emoji} title={tr(T('Misión terminada', 'Mission over', 'Missió acabada'))} score={puntos}
        stats={[
          { label: tr(T('Misiones', 'Missions', 'Missions')), value: `${aciertos}/${MISIONES_POR_PARTIDA}`, emoji: '🛰️' },
          { label: tr(T('Mejor racha', 'Best streak', 'Millor ratxa')), value: `×${mejorRacha}`, emoji: '🔥' },
        ]}
        shareText={shareText} onPlayAgain={() => iniciar(nivel)} playAgainLabel={tr(T('🚀 Nueva misión', '🚀 New mission', '🚀 Nova missió'))}
        secondaryActions={[{ label: tr(T('Cambiar nivel', 'Change level', 'Canviar nivell')), onClick: () => setFase('intro') }]}
        user={user} lang={l} />
    )
  }

  if (!mision) return null
  const revelado = fase === 'resultado'
  const color = feedback?.resultado === 'perfecto' ? 'text-green-400' : feedback?.resultado === 'fallo' ? 'text-red-400' : 'text-yellow-400'
  const titulo = { perfecto: T('¡Misión perfecta!', 'Perfect mission!', 'Missió perfecta!'), bien: T('Misión cumplida', 'Mission complete', 'Missió complerta'), orbita: T('En órbita', 'In orbit', 'En òrbita'), fallo: T('Misión fallida', 'Mission failed', 'Missió fallida') }

  return (
    <div className="relative z-10 flex flex-col min-h-[calc(100vh-4rem)] px-4 md:px-8 py-5 max-w-2xl mx-auto w-full">
      {head}
      <div className="flex items-center justify-between gap-2 mb-2 text-sm">
        <div className="flex gap-1 p-0.5 bg-white/5 border border-white/10 rounded-lg">
          {Object.entries(NIVELES).map(([id, d]) => (
            <button key={id} type="button" onClick={() => id !== nivel && setCambio(id)} className={`px-2 py-1 rounded-md text-xs font-semibold ${nivel === id ? 'bg-white/15 text-white' : 'text-white/40'}`}>{d.emoji} {tr(d.label)}</button>
          ))}
        </div>
        <span className="flex gap-0.5">{Array.from({ length: VIDAS_INICIALES }).map((_, i) => <Corazon key={i} className={`w-5 h-5 ${i < vidas ? '' : 'opacity-20 grayscale'}`} />)}</span>
      </div>
      {cambio && (
        <div className="rounded-xl border border-amber-300/40 bg-amber-300/10 p-3 mb-2 flex items-center gap-2 text-sm text-white">
          <span className="flex-1">{tr(T(`¿Pasar a ${NIVELES[cambio].label.es}? La campaña empieza de cero.`, `Switch to ${NIVELES[cambio].label.en}? The campaign starts again.`, `Passar a ${NIVELES[cambio].label.ca}? La campanya comença de zero.`))}</span>
          <button type="button" onClick={() => iniciar(cambio)} className="px-3 py-1.5 rounded-lg bg-amber-300 text-black font-bold">{tr(T('Sí', 'Yes', 'Sí'))}</button>
          <button type="button" onClick={() => setCambio(null)} className="px-3 py-1.5 rounded-lg bg-white/10 font-bold">{tr(T('No', 'No', 'No'))}</button>
        </div>
      )}
      <div className="flex items-center justify-between mb-4 text-sm text-white/50">
        <span>{tr(T('Misión', 'Mission', 'Missió'))} <b className="text-white">{num}/{MISIONES_POR_PARTIDA}</b>{racha >= 2 && <span className="text-amber-400 font-bold ml-2">🔥 ×{racha}</span>}</span>
        <span className="text-white font-bold tabular-nums">{puntos} pts</span>
        <button type="button" onClick={() => { marcarSalida(); setFase('fin') }} className="text-white/40 hover:text-white/70 underline text-xs">{tr(T('Terminar', 'Finish', 'Acabar'))}</button>
      </div>

      {revelado && <p className={`text-center text-xl font-black mb-2 ${color}`}>{tr(titulo[feedback.resultado])}{feedback.pts > 0 && ` · +${feedback.pts}`}</p>}
      <PreguntaOrbita key={mision.uid} ronda={mision} revelado={revelado} elegida={feedback?.elegida} resultado={feedback?.resultado} onResponder={responder} />
      {revelado && (
        <button type="button" onClick={siguiente} className="w-full mt-5 py-4 rounded-2xl bg-[#EDAE49] hover:bg-amber-400 text-black font-black text-lg">
          {feedback.vidasRestantes <= 0 || num >= MISIONES_POR_PARTIDA ? tr(T('Ver resultado →', 'See result →', 'Veure resultat →')) : tr(T('Siguiente misión →', 'Next mission →', 'Missió següent →'))}
        </button>
      )}
    </div>
  )
}
