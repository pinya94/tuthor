import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/climograma'
import PreguntaClima from '../components/climograma/PreguntaClima'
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
             desc: { es: 'Toca el mes más cálido o el más lluvioso y clasifica climas muy distintos', en: 'Tap the warmest or wettest month and sort very different climates', ca: 'Toca el mes més càlid o el més plujós i classifica climes molt diferents' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Siete climas a su caja, amplitud térmica y meses secos', en: 'Seven climates into their boxes, temperature range and dry months', ca: 'Set climes a la seva caixa, amplitud tèrmica i mesos secs' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Toca el verano (también en el hemisferio sur) y lectura fina', en: 'Tap the summer (southern hemisphere too) and close reading', ca: 'Toca l’estiu (també a l’hemisferi sud) i lectura fina' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[climograma] los niveles de la pantalla no coinciden con NIVELES')
}

export default function Climograma() {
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

  const next = useCallback(niv => {
    setRonda(prev => genRonda(niv, { evitar: prev?.clave }))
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
          type: 'juego', game: 'climograma', category: 'fisica',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('climograma', { score: pts }),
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
    title: tr({ es: 'Climograma — Juego para leer climogramas y reconocer climas', en: 'Climate Graph — Game for reading climate graphs and climates', ca: 'Climograma — Joc per llegir climogrames i reconèixer climes' }),
    desc: tr({
      es: 'Climogramas generados de los siete climas: ecuatorial, tropical, desértico, mediterráneo, oceánico, continental y polar. Toca en la gráfica el mes más cálido, los meses secos o el verano, teclea la amplitud y coloca cada climograma en su clima. Juego gratis.',
      en: 'Generated climate graphs for seven climates: equatorial, tropical, desert, Mediterranean, oceanic, continental and polar. Tap the warmest month, the dry months or the summer on the graph, type the range and sort each graph into its climate.',
      ca: 'Climogrames generats dels set climes: equatorial, tropical, desèrtic, mediterrani, oceànic, continental i polar. Toca a la gràfica el mes més càlid, els mesos secs o l’estiu, tecleja l’amplitud i col·loca cada climograma al seu clima. Joc gratis.',
    }),
    path: '/juegos/climograma',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="climograma"
            badge={tr({ es: 'Geografía · El clima', en: 'Geography · Climate', ca: 'Geografia · El clima' })}
            titulo={tr({ es: '🌧️ Climograma', en: '🌧️ Climate Graph', ca: '🌧️ Climograma' })}
            sub={tr({ es: 'Barras de lluvia, línea de temperatura: ¿qué clima es?', en: 'Rain bars, temperature line: which climate is it?', ca: 'Barres de pluja, línia de temperatura: quin clima és?' })} />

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
              <p>{tr({ es: 'Sale un climograma: las barras azules son la lluvia de cada mes (en mm, eje derecho) y la línea roja, la temperatura media (en °C, eje izquierdo). No hay opciones: todo se hace sobre la gráfica. Tocas la columna del mes más cálido o más lluvioso, marcas todos los meses secos o los tres de verano, señalas el mes más cálido y el más frío y tecleas la amplitud térmica, o colocas tres climogramas pequeños en la caja de su clima.', en: 'A climate graph appears: the blue bars are each month’s rainfall (in mm, right axis) and the red line is the average temperature (in °C, left axis). There are no options: everything happens on the graph. You tap the column of the warmest or wettest month, mark every dry month or the three summer months, point to the warmest and coldest month and type the temperature range, or drop three small graphs into their climate’s box.', ca: 'Surt un climograma: les barres blaves són la pluja de cada mes (en mm, eix dret) i la línia vermella, la temperatura mitjana (en °C, eix esquerre). No hi ha opcions: tot es fa sobre la gràfica. Toques la columna del mes més càlid o més plujós, marques tots els mesos secs o els tres d’estiu, assenyales el mes més càlid i el més fred i tecleges l’amplitud tèrmica, o col·loques tres climogrames petits a la caixa del seu clima.' })}</p>
              <p>{tr({ es: 'La lluvia va a doble escala que la temperatura (20 mm a la altura de 10 °C): así, un mes es seco cuando su barra no llega a la línea. Ojo con el hemisferio sur: allí el verano cae en diciembre, enero y febrero.', en: 'Rainfall is on double the temperature scale (20 mm level with 10 °C): that way a month is dry when its bar does not reach the line. Watch out for the southern hemisphere: there, summer falls in December, January and February.', ca: 'La pluja va a doble escala que la temperatura (20 mm a l’altura de 10 °C): així, un mes és sec quan la seva barra no arriba a la línia. Compte amb l’hemisferi sud: allà l’estiu cau al desembre, gener i febrer.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Ya lees climogramas como un geógrafo!' : '¡Previsión: un 10 seguro! 🌧️',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'You read climate graphs like a geographer!' : 'Forecast: top marks guaranteed! 🌧️',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Ja llegeixes climogrames com un geògraf!' : 'Previsió: un 10 segur! 🌧️',
    })
    const shareText = tr({
      es: `He leído bien ${aciertos} climogramas en Tuthor 🌧️ — ¿puedes superarme? https://tuthor.es/juegos/climograma`,
      en: `I read ${aciertos} climate graphs right on Tuthor 🌧️ — can you beat me? https://tuthor.es/juegos/climograma`,
      ca: `He llegit bé ${aciertos} climogrames a Tuthor 🌧️ — em pots superar? https://tuthor.es/juegos/climograma`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="climograma" emoji="🌧️" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaClima key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
