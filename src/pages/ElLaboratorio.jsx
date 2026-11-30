import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/laboratorio'
import PreguntaLab from '../components/laboratorio/PreguntaLab'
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
             desc: { es: 'Lleva cada mezcla al instrumento que la separa', en: 'Take each mixture to the equipment that separates it', ca: 'Porta cada mescla a l’instrument que la separa' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Más instrumentos, une cada método con su propiedad y clasifica mezclas', en: 'More equipment, match methods to properties and sort mixtures', ca: 'Més instruments, uneix cada mètode amb la propietat i classifica mescles' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Monta los pasos en orden para mezclas de tres', en: 'Build the steps in order for three-part mixtures', ca: 'Munta els passos en ordre per a mescles de tres' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[el-laboratorio] los niveles de la pantalla no coinciden con NIVELES')
}

export default function ElLaboratorio() {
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
    setRonda(prev => genRonda(niv, { evitar: prev?.mezcla }))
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
          type: 'juego', game: 'el-laboratorio', category: 'mezclas-separacion',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('el-laboratorio', { score: pts }),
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
    title: tr({ es: 'El Laboratorio — Juego de separación de mezclas', en: 'The Lab — Separating mixtures game', ca: 'El Laboratori — Joc de separació de mescles' }),
    desc: tr({
      es: 'Agua con arena, hierro con azufre, agua y aceite, tinta de rotulador: elige cómo separar cada mezcla (filtrar, tamizar, imán, decantar, evaporar, destilar, cromatografía) y en qué orden. Juego de química gratis.',
      en: 'Sand in water, iron and sulphur, oil and water, felt-tip ink: choose how to separate each mixture (filter, sieve, magnet, decant, evaporate, distil, chromatography) and in what order. Free chemistry game.',
      ca: 'Aigua amb sorra, ferro amb sofre, aigua i oli, tinta de retolador: tria com separar cada mescla (filtrar, tamisar, imant, decantar, evaporar, destil·lar, cromatografia) i en quin ordre. Joc de química gratis.',
    }),
    path: '/juegos/el-laboratorio',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="el-laboratorio"
            badge={tr({ es: 'Química · Mezclas y separación', en: 'Chemistry · Mixtures and separation', ca: 'Química · Mescles i separació' })}
            titulo={tr({ es: '🥼 El Laboratorio', en: '🥼 The Lab', ca: '🥼 El Laboratori' })}
            sub={tr({ es: 'Elige cómo separar cada mezcla… y en qué orden', en: 'Choose how to separate each mixture… and in what order', ca: 'Tria com separar cada mescla… i en quin ordre' })} />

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
              <p>{tr({ es: 'Sale una mezcla dibujada en un vaso: granos en el fondo, líquidos en capas o una disolución de un solo color. Tienes que elegir cómo separarla. Cada método aprovecha una propiedad: el imán, que el hierro es magnético; el filtro, que la arena no se disuelve; la decantación, que el aceite flota sobre el agua; la destilación, que el alcohol hierve antes que el agua.', en: 'A mixture appears drawn in a beaker: grains at the bottom, liquids in layers or a one-colour solution. You choose how to separate it. Each method uses a property: the magnet, that iron is magnetic; the filter, that sand does not dissolve; decanting, that oil floats on water; distilling, that alcohol boils before water.', ca: 'Surt una mescla dibuixada en un got: grans al fons, líquids en capes o una dissolució d’un sol color. Has de triar com separar-la. Cada mètode aprofita una propietat: l’imant, que el ferro és magnètic; el filtre, que la sorra no es dissol; la decantació, que l’oli sura sobre l’aigua; la destil·lació, que l’alcohol bull abans que l’aigua.' })}</p>
              <p>{tr({ es: 'No hay opciones: llevas cada mezcla al instrumento que la separa (o a la caja de homogénea o heterogénea), unes cada método con la propiedad en que se basa y, en difícil, montas los pasos tú mismo eligiendo instrumentos de la mesa, donde sobran algunos.', en: 'There are no options: you take each mixture to the equipment that separates it (or to the homogeneous or heterogeneous box), match each method with the property it relies on and, on hard, build the steps yourself by picking equipment from the bench, where some is not needed.', ca: 'No hi ha opcions: portes cada mescla a l’instrument que la separa (o a la caixa d’homogènia o heterogènia), uneixes cada mètode amb la propietat en què es basa i, en difícil, muntes els passos tu mateix triant instruments de la taula, on en sobren alguns.' })}</p>
              <p>{tr({ es: 'En difícil hay que elegir qué pasos seguir y en qué orden. Ojo: dos sólidos secos no se filtran (primero hay que disolver uno), y si evaporas antes de filtrar vuelves a tenerlo todo mezclado.', en: 'On hard you pick which steps to follow and in what order. Careful: two dry solids cannot be filtered (dissolve one first), and if you evaporate before filtering you are back to a mixture.', ca: 'En difícil s’ha de triar quins passos seguir i en quin ordre. Compte: dos sòlids secs no es filtren (primer cal dissoldre’n un), i si evapores abans de filtrar tornes a tenir-ho tot barrejat.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Buena mano en el laboratorio!' : '¡Química de bata blanca! 🥼',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'Handy in the lab!' : 'A true lab-coat chemist! 🥼',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Bona mà al laboratori!' : 'Química de bata blanca! 🥼',
    })
    const shareText = tr({
      es: `He separado ${aciertos} mezclas en El Laboratorio de Tuthor 🥼 — ¿puedes superarme? https://tuthor.es/juegos/el-laboratorio`,
      en: `I separated ${aciertos} mixtures in Tuthor’s Lab 🥼 — can you beat me? https://tuthor.es/juegos/el-laboratorio`,
      ca: `He separat ${aciertos} mescles a El Laboratori de Tuthor 🥼 — em pots superar? https://tuthor.es/juegos/el-laboratorio`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="el-laboratorio" emoji="🥼" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaLab key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
