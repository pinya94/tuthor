import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/elTiempo'
import PreguntaTiempo from '../components/elTiempo/PreguntaTiempo'
import GameEndScreen from '../components/GameEndScreen'
import SEOHead from '../components/SEOHead'
import { CabeceraJuego, NivelBarras, ComoSeJuega } from '../components/IntroJuego'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import { HudPartida, PanelRespuesta } from '../components/RitmoPartida'
import { useRitmoPartida } from '../lib/useRitmoPartida'
import { PERFILES } from '../lib/ritmoPartida'

// Ritmo de partida común (lib/ritmoPartida): el reloj se para al corregir,
// tras un fallo se sigue con «Seguir» y el bonus tiene tope por partida.
const PERFIL = 'pasos'
const PF = PERFILES[PERFIL]

const DIFS = {
  facil:   { emoji: '💚', label: { es: 'Fácil', en: 'Easy', ca: 'Fàcil' },
             desc: { es: 'Temperatura, lluvia y el mapa del tiempo con sus símbolos', en: 'Temperature, rain and the weather map with its symbols', ca: 'Temperatura, pluja i el mapa del temps amb els seus símbols' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Con viento, previsión por horas, radar y mapa del tiempo', en: 'With wind, hourly forecast, radar and weather map', ca: 'Amb vent, previsió per hores, radar i mapa del temps' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Además UV, isobaras (borrascas y anticiclones) y radar a dos horas', en: 'Plus UV, isobars (depressions and anticyclones) and radar two hours ahead', ca: 'A més UV, isòbares (borrasques i anticiclons) i radar a dues hores' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[el-tiempo] los niveles de la pantalla no coinciden con NIVELES')
}

export default function ElTiempo() {
  const { lang, localPath, tr } = useLang()
  const { user } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const l = lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es'
  const backPath = location.state?.backPath

  const [screen, setScreen] = useState('intro')
  const [nivel, setNivel] = useState('facil')
  const [aciertos, setAciertos] = useState(0)
  const [streak, setStreak] = useState(0)
  const [ronda, setRonda] = useState(null)
  const [elegida, setElegida] = useState(null)
  const [jugado, setJugado] = useState(0)
  const nivelRef = useRef('facil')

  const aciertosRef = useRef(0)
  const ultimoTipoRef = useRef(null)

  // Alterna formatos: no repite el de la ronda anterior si el nivel tiene varios.
  const next = useCallback(niv => {
    const tipos = NIVELES[niv].tipos
    const pool = tipos.length > 1 ? tipos.filter(x => x !== ultimoTipoRef.current) : tipos
    const tipo = pool[Math.floor(Math.random() * pool.length)]
    ultimoTipoRef.current = tipo
    setRonda(genRonda(niv, { tipo }))
    setElegida(null)
  }, [])

  const ritmo = useRitmoPartida(PERFIL, {
    onSiguiente: () => next(nivelRef.current),
    onFin: ({ jugadoSeg }) => {
      setJugado(jugadoSeg)
      setScreen('end')
      const pts = aciertosRef.current * 10
      if (user) {
        saveActivity(user.uid, {
          type: 'juego', game: 'el-tiempo', category: 'atmosfera-clima',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('el-tiempo', { score: pts }),
          userName: user.displayName, userPhoto: user.photoURL,
        }).catch(() => {})
      }
    },
  })
  const { empezar } = ritmo

  // Empezar o reempezar (también al cambiar de nivel en plena partida).
  const startGame = useCallback((niv = 'facil') => {
    setNivel(niv); nivelRef.current = niv
    setScreen('playing')
    aciertosRef.current = 0
    setAciertos(0); setStreak(0); setJugado(0)
    empezar()
    next(niv)
  }, [next, empezar])

  function responder(r) {
    if (ritmo.fase !== 'jugando' || !ronda) return
    setElegida(r)
    const bien = esCorrecta(ronda, r)
    if (bien) { aciertosRef.current += 1; setAciertos(aciertosRef.current); setStreak(s => s + 1) } else setStreak(0)
    ritmo.responder(bien)
  }

  const seo = {
    title: tr({ es: 'El Tiempo — Juego de leer la previsión meteorológica', en: 'The Weather — Reading the weather forecast game', ca: 'El Temps — Joc de llegir la previsió meteorològica' }),
    desc: tr({
      es: 'Lee la previsión del tiempo y decide qué ponerte y si llevar paraguas. Previsión simple, por horas y radar de lluvia, en tres niveles. Juego gratis de ciencias.',
      en: 'Read the weather forecast and decide what to wear and whether to take an umbrella. Simple, hourly and rain radar forecasts, in three levels. Free science game.',
      ca: 'Llegeix la previsió del temps i decideix què et poses i si t’emportes paraigua. Previsió simple, per hores i radar de pluja, en tres nivells. Joc gratis de ciències.',
    }),
    path: '/juegos/el-tiempo',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="el-tiempo"
            badge={tr({ es: 'Ciencias · El tiempo atmosférico', en: 'Science · The weather', ca: 'Ciències · El temps atmosfèric' })}
            titulo={tr({ es: '🌦️ El Tiempo', en: '🌦️ The Weather', ca: '🌦️ El Temps' })}
            sub={tr({ es: 'Lee la previsión: ¿qué te pones? ¿Llevas paraguas?', en: 'Read the forecast: what do you wear? Umbrella or not?', ca: 'Llegeix la previsió: què et poses? T’emportes paraigua?' })} />

          <p className="text-white/40 text-xs uppercase tracking-widest text-center mb-2">{tr({ es: 'Elige nivel', en: 'Choose a level', ca: 'Tria nivell' })}</p>
          <div className="flex flex-wrap justify-center gap-1.5 p-1 bg-white/5 border border-white/10 rounded-xl mb-2">
            {Object.entries(DIFS).map(([id, d], i) => (
              <button key={id} onClick={() => setNivel(id)}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${nivel === id ? 'bg-white/15 text-white shadow-sm' : 'text-white/40 hover:text-white/70'}`}>
                <NivelBarras clave={id} i={i} />{tr(d.label)}
              </button>
            ))}
          </div>
          <p className="text-white/40 text-xs text-center mb-5">{tr(DIFS[nivel].desc)}</p>

          <button onClick={() => startGame(nivel)}
            className="w-full py-3.5 rounded-2xl bg-[#EDAE49] text-black font-black text-lg hover:bg-amber-400 transition-colors">
            {tr({ es: '▶ Empezar', en: '▶ Start', ca: '▶ Començar' })}
          </button>
          <ComoSeJuega>
            <div className="space-y-2 text-white/70 text-sm">
              <p>{tr({ es: 'Sale una situación —vas al cole, tienes partido, sales a pasear al perro— y la previsión del tiempo para ese momento. Vistes al chaval: eliges la prenda y, si hace falta, le das el paraguas. No hay opciones hechas: lo montas tú.', en: 'A situation appears — going to school, a match, walking the dog — with the weather forecast for that time. You dress the kid: pick the right layer and, if needed, hand over the umbrella. There are no ready-made options: you put it together.', ca: 'Surt una situació —vas a l’escola, tens partit, surts a passejar el gos— i la previsió del temps per a aquell moment. Vesteixes el noi: tries la peça i, si cal, li dones el paraigua. No hi ha opcions fetes: ho muntes tu.' })}</p>
              <p>{tr({ es: 'Las reglas: con menos de 10 °C, abrigo; de 10 a 18 °C, chaqueta; con más de 18 °C, camiseta. Si el viento llega a 30 km/h se siente unos 4 grados menos. Paraguas si la probabilidad de lluvia llega al 50 %, y en difícil, gafas de sol y crema si el índice UV es 6 o más.', en: 'The rules: below 10 °C, a coat; 10 to 18 °C, a jacket; above 18 °C, a T-shirt. If the wind reaches 30 km/h it feels about 4 degrees colder. An umbrella if the chance of rain reaches 50%, and on hard, sunglasses and sun cream if the UV index is 6 or more.', ca: 'Les regles: amb menys de 10 °C, abric; de 10 a 18 °C, jaqueta; amb més de 18 °C, samarreta. Si el vent arriba a 30 km/h se sent uns 4 graus menys. Paraigua si la probabilitat de pluja arriba al 50 %, i en difícil, ulleres de sol i crema si l’índex UV és 6 o més.' })}</p>
              <p>{tr({ es: 'En medio y difícil la previsión cambia de forma: a veces es una gráfica por horas (solo cuentan las horas en que estás fuera: puede llover por la mañana y no por la tarde) y a veces un radar, donde hay que mover la lluvia a la velocidad que indica para saber si llegará a tu ciudad. En todos los niveles sale también el mapa del tiempo de España: con sus símbolos hay que encontrar dónde hará día de playa, dónde nevará o dónde hace falta paraguas (ojo: una nube no es lluvia). En difícil, además, el mapa de isobaras: la B es una borrasca, con nubes, lluvia y viento; la A, un anticiclón, con cielo despejado; y donde las líneas van juntas sopla más viento.', en: 'On medium and hard the forecast changes format: sometimes it is an hourly chart (only the hours you are out count: it may rain in the morning but not in the afternoon) and sometimes a radar, where you move the rain at the speed shown to see whether it will reach your city. Every level also has the weather map of Spain: from its symbols you find where it is a beach day, where it will snow or where you need an umbrella (careful: a cloud is not rain). On hard there is also the isobar map: B (low) is a depression, with clouds, rain and wind; A (high) is an anticyclone, with clear skies; and where the lines are close together, the wind is stronger.', ca: 'En mitjà i difícil la previsió canvia de forma: de vegades és una gràfica per hores (només compten les hores que ets fora: pot ploure al matí i no a la tarda) i de vegades un radar, on cal moure la pluja a la velocitat que indica per saber si arribarà a la teva ciutat. A tots els nivells surt també el mapa del temps d’Espanya: amb els seus símbols cal trobar on farà dia de platja, on nevarà o on cal paraigua (compte: un núvol no és pluja). En difícil, a més, el mapa d’isòbares: la B és una borrasca, amb núvols, pluja i vent; l’A, un anticicló, amb cel serè; i on les línies van juntes bufa més vent.' })}</p>
              <p className="text-white/40 text-xs pt-1">⏱️ {PF.base}s · {tr({ es: `Acierto +10 y +${PF.porAcierto}s · Fallo −${PF.porFallo}s · el reloj se para mientras lees la corrección`, en: `Correct +10 and +${PF.porAcierto}s · Wrong −${PF.porFallo}s · the clock stops while you read the correction`, ca: `Encert +10 i +${PF.porAcierto}s · Error −${PF.porFallo}s · el rellotge s’atura mentre llegeixes la correcció` })}</p>
            </div>
          </ComoSeJuega>
        </div>
      </div>
    )
  }

  if (screen === 'end') {
    const pts = aciertos * 10
    const msg = tr({
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Bien leído!' : '¡Eres del equipo del tiempo! 🌦️',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'Well read!' : 'You could present the weather! 🌦️',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Ben llegit!' : 'Podries fer l’home del temps! 🌦️',
    })
    const shareText = tr({
      es: `He acertado ${aciertos} previsiones en El Tiempo 🌦️ — ¿puedes superarme? https://tuthor.es/juegos/el-tiempo`,
      en: `I read ${aciertos} forecasts right in The Weather 🌦️ — can you beat me? https://tuthor.es/juegos/el-tiempo`,
      ca: `He encertat ${aciertos} previsions a El Temps 🌦️ — em pots superar? https://tuthor.es/juegos/el-tiempo`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="el-tiempo" emoji="🌦️" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
        stats={[{ label: tr({ es: 'aciertos', en: 'correct', ca: 'encerts' }), value: aciertos, emoji: '✅' },
          { label: tr({ es: 'segundos', en: 'seconds', ca: 'segons' }), value: jugado, emoji: '⏱️' }]}
        shareText={shareText} user={user} lang={l}
        onPlayAgain={() => startGame(nivel)} secondaryActions={secondary} />
    )
  }

  if (!ronda) return null
  const isResult = ritmo.fase === 'acierto' || ritmo.fase === 'fallo'

  return (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-3 sm:px-4 py-4">
      {head}
      <HudPartida niveles={DIFS} nivel={nivel} onCambiarNivel={startGame} puntos={aciertos * 10} racha={streak}
        restante={ritmo.restante} total={ritmo.total} fase={ritmo.fase} onTerminar={ritmo.terminar} />

      <div className="w-full max-w-[480px]">
        <PreguntaTiempo key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
