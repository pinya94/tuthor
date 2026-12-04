import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES } from '../lib/elTiempo'
import { genMisionMeteo, esCorrectaMeteo, nuevaBolsaMeteo } from '../lib/meteoMisiones'
import PreguntaTiempo from '../components/elTiempo/PreguntaTiempo'
import PreguntaMeteo, { esMisionMeteo } from '../components/elTiempo/PreguntaMeteo'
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
             desc: { es: 'Qué ponerte, el mapa del tiempo, presentar el parte, perseguir la tormenta y organizar la excursión', en: 'What to wear, the weather map, presenting the forecast, chasing the storm and planning a trip', ca: 'Què posar-te, el mapa del temps, presentar el parte, perseguir la tempesta i organitzar l’excursió' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Con viento y previsión por horas, alertas, isobaras y comparar hoy con mañana', en: 'With wind and hourly forecasts, warnings, isobars and comparing today with tomorrow', ca: 'Amb vent i previsió per hores, avisos, isòbares i comparar avui amb demà' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Dirección del viento, dibujar isobaras, el frente frío y la tormenta a varias horas', en: 'Wind direction, drawing isobars, the cold front and the storm several hours ahead', ca: 'Direcció del vent, dibuixar isòbares, el front fred i la tempesta a diverses hores' } },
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
  // Bolsa de variedad por partida (lib/meteoMisiones): todas las misiones del
  // nivel antes de repetir, nunca la misma dos veces seguidas. Fuera del
  // setState (StrictMode llama dos veces a los updaters).
  const bolsaRef = useRef(nuevaBolsaMeteo())
  const next = useCallback(niv => {
    setRonda(genMisionMeteo(niv, { bolsa: bolsaRef.current }))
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
    bolsaRef.current = nuevaBolsaMeteo()
    // Solo en desarrollo: ?mecanica=tormenta fuerza un tipo para revisarlo
    if (import.meta.env.DEV) { const m = new URLSearchParams(window.location.search).get('mecanica'); if (m) bolsaRef.current.mecs = Array(200).fill(m) }
    empezar()
    next(niv)
  }, [next, empezar])

  function responder(r) {
    if (ritmo.fase !== 'jugando' || !ronda) return
    setElegida(r)
    const bien = esCorrectaMeteo(ronda, r)
    if (bien) { aciertosRef.current += 1; setAciertos(aciertosRef.current); setStreak(s => s + 1) } else setStreak(0)
    ritmo.responder(bien)
  }

  const seo = {
    title: tr({ es: 'El Tiempo — Juego de leer la previsión meteorológica', en: 'The Weather — Reading the weather forecast game', ca: 'El Temps — Joc de llegir la previsió meteorològica' }),
    desc: tr({
      es: 'Juego del tiempo atmosférico sobre el mapa real de España: persigue la tormenta en el radar, presenta el parte, activa las alertas, lee las isobaras y el viento, el frente frío y qué ponerte según la previsión. Tres niveles. Gratis.',
      en: 'A weather game on the real map of Spain: chase the storm on the radar, present the forecast, issue warnings, read isobars and the wind, track a cold front and decide what to wear. Three levels. Free.',
      ca: 'Joc del temps atmosfèric sobre el mapa real d’Espanya: persegueix la tempesta al radar, presenta el parte, activa els avisos, llegeix les isòbares i el vent, el front fred i què posar-te segons la previsió. Tres nivells. Gratis.',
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
              <p>{tr({ es: 'Las reglas de la ropa: con menos de 10 °C, abrigo; de 10 a 18 °C, chaqueta; con más de 18 °C, camiseta. Con frío y viento cuenta la sensación térmica (la que dan las apps del tiempo). Paraguas si la probabilidad de lluvia llega al 50 %, y en difícil, gafas de sol y crema si el índice UV es 6 o más.', en: 'The clothing rules: below 10 °C, a coat; 10 to 18 °C, a jacket; above 18 °C, a T-shirt. In cold, windy weather the wind chill counts (the "feels like" figure weather apps show). An umbrella if the chance of rain reaches 50%, and on hard, sunglasses and sun cream if the UV index is 6 or more.', ca: 'Les regles de la roba: amb menys de 10 °C, abric; de 10 a 18 °C, jaqueta; amb més de 18 °C, samarreta. Amb fred i vent compta la sensació tèrmica (la que donen les apps del temps). Paraigua si la probabilitat de pluja arriba al 50 %, i en difícil, ulleres de sol i crema si l’índex UV és 6 o més.' })}</p>
              <p>{tr({ es: 'Además, misiones sobre el mapa real de España: persigue la tormenta en el radar (mira por dónde ha venido y adivina qué ciudad se mojará después), presenta el tiempo poniendo cada símbolo en su ciudad, activa las alertas pintando las provincias, organiza una excursión con la previsión por horas y compara el mapa de hoy con el de mañana. En los niveles altos, las isobaras: dónde sopla más viento (líneas juntas), hacia dónde sopla (gira alrededor de la borrasca al revés que las agujas del reloj), dibujar una isobara y leer un frente frío: sus triángulos marcan hacia dónde avanza y detrás queda el aire frío.', en: 'There are also missions on the real map of Spain: chase the storm on the radar (see where it has come from and work out which city gets wet next), present the weather by putting each symbol on its city, issue warnings by colouring the provinces, plan a trip using the hourly forecast and compare today’s map with tomorrow’s. On the higher levels, isobars: where the wind is strongest (lines close together), which way it blows (anticlockwise around a low), drawing an isobar and reading a cold front: its triangles show which way it is moving, with cold air behind it.', ca: 'A més, missions sobre el mapa real d’Espanya: persegueix la tempesta al radar (mira per on ha vingut i endevina quina ciutat es mullarà després), presenta el temps posant cada símbol a la seva ciutat, activa els avisos pintant les províncies, organitza una excursió amb la previsió per hores i compara el mapa d’avui amb el de demà. Als nivells alts, les isòbares: on bufa més vent (línies juntes), cap on bufa (gira al voltant de la borrasca al revés de les agulles del rellotge), dibuixar una isòbara i llegir un front fred: els triangles marquen cap on avança i darrere queda l’aire fred.' })}</p>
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
        {esMisionMeteo(ronda)
          ? <PreguntaMeteo key={ronda.uid} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
          : <PreguntaTiempo key={ronda.uid} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />}
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
