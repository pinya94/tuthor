import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/etiqueta'
import PreguntaEtiqueta from '../components/etiqueta/PreguntaEtiqueta'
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
             desc: { es: 'Toca la etiqueta con más y echa los terrones de azúcar al vaso', en: 'Tap the label with more and drop the sugar cubes in the glass', ca: 'Toca l’etiqueta amb més i tira els terrossos de sucre al got' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Ordena tres etiquetas, teclea los gramos por ración y pinta el semáforo', en: 'Order three labels, type grams per serving and colour the traffic light', ca: 'Ordena tres etiquetes, tecleja els grams per ració i pinta el semàfor' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'La trampa de la ración en la balanza: lo que cuenta es lo que te comes', en: 'The serving trap on the scales: what counts is what you eat', ca: 'La trampa de la ració a la balança: el que compta és el que et menges' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[lee-la-etiqueta] los niveles de la pantalla no coinciden con NIVELES')
}

export default function LeeLaEtiqueta() {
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
    setRonda(genRonda(niv))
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
          type: 'juego', game: 'lee-la-etiqueta', category: 'nutricion',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('lee-la-etiqueta', { score: pts }),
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
    title: tr({ es: 'Lee la Etiqueta — Juego de etiquetas nutricionales', en: 'Read the Label — Nutrition label game', ca: 'Llegeix l’Etiqueta — Joc d’etiquetes nutricionals' }),
    desc: tr({
      es: 'Aprende a leer la etiqueta nutricional: azúcar, sal y grasas por 100 g y por ración, terrones de azúcar y el semáforo nutricional. 24 productos del súper, tres niveles. Juego gratis.',
      en: 'Learn to read nutrition labels: sugar, salt and fat per 100 g and per serving, sugar cubes and traffic-light labels. 24 supermarket products, three levels. Free game.',
      ca: 'Aprèn a llegir l’etiqueta nutricional: sucre, sal i greixos per 100 g i per ració, terrossos de sucre i el semàfor nutricional. 24 productes del súper, tres nivells. Joc gratis.',
    }),
    path: '/juegos/lee-la-etiqueta',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="lee-la-etiqueta"
            badge={tr({ es: 'Ciencias · Nutrición', en: 'Science · Nutrition', ca: 'Ciències · Nutrició' })}
            titulo={tr({ es: '🏷️ Lee la Etiqueta', en: '🏷️ Read the Label', ca: '🏷️ Llegeix l’Etiqueta' })}
            sub={tr({ es: '¿Qué hay de verdad en lo que comes?', en: 'What is really in what you eat?', ca: 'Què hi ha de debò en el que menges?' })} />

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
              <p>{tr({ es: 'Salen etiquetas nutricionales como las de los envases del súper y un reto sin opciones: tocar las etiquetas de más a menos azúcar, echar al vaso los terrones que lleva una lata, teclear los gramos de sal de una ración o pintar el semáforo del envase.', en: 'Nutrition labels like the ones on supermarket packs appear with a challenge and no options: tap the labels from most to least sugar, drop into the glass the cubes in a can, type the grams of salt in a serving or colour in the pack’s traffic light.', ca: 'Surten etiquetes nutricionals com les dels envasos del súper i un repte sense opcions: tocar les etiquetes de més a menys sucre, tirar al got els terrossos que porta una llauna, teclejar els grams de sal d’una ració o pintar el semàfor de l’envàs.' })}</p>
              <p>{tr({ es: 'Las reglas: la tabla da los valores por 100 g o 100 ml; en una ración hay valor × gramos de la ración / 100; un terrón de azúcar son 4 g. Semáforo por 100 g: azúcar alto por encima de 22,5 g y bajo hasta 5 g; grasas, 17,5 y 3; saturadas, 5 y 1,5; sal, 1,5 y 0,3. En las bebidas, la mitad.', en: 'The rules: the table gives values per 100 g or 100 ml; a serving contains value × serving grams / 100; a sugar cube is 4 g. Traffic light per 100 g: sugar high above 22.5 g and low up to 5 g; fat 17.5 and 3; saturates 5 and 1.5; salt 1.5 and 0.3. For drinks, half.', ca: 'Les regles: la taula dona els valors per 100 g o 100 ml; en una ració hi ha valor × grams de la ració / 100; un terròs de sucre són 4 g. Semàfor per 100 g: sucre alt per sobre de 22,5 g i baix fins a 5 g; greixos, 17,5 i 3; saturats, 5 i 1,5; sal, 1,5 i 0,3. En les begudes, la meitat.' })}</p>
              <p>{tr({ es: 'En difícil llega la trampa de la ración, con una balanza donde se cargan los gramos de cada ración: la crema de cacao tiene muchísimo más azúcar por 100 g que el zumo, pero una cucharada aporta menos que un vaso. Lo que cuenta es lo que te comes. Los valores son típicos de productos genéricos, sin marcas.', en: 'On hard comes the serving trap, with scales loaded with the grams in each serving: chocolate spread has far more sugar per 100 g than juice, but a spoonful gives less than a glass. What counts is what you eat. Values are typical of generic products, no brands.', ca: 'En difícil arriba la trampa de la ració, amb una balança on es carreguen els grams de cada ració: la crema de cacau té moltíssim més sucre per 100 g que el suc, però una cullerada n’aporta menys que un got. El que compta és el que et menges. Els valors són típics de productes genèrics, sense marques.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Buena lectura!' : '¡Ya no te la cuelan! 🏷️',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'Well read!' : 'Nobody fools you now! 🏷️',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Bona lectura!' : 'Ja no te la colen! 🏷️',
    })
    const shareText = tr({
      es: `He leído bien ${aciertos} etiquetas en Lee la Etiqueta 🏷️ — ¿puedes superarme? https://tuthor.es/juegos/lee-la-etiqueta`,
      en: `I read ${aciertos} labels right in Read the Label 🏷️ — can you beat me? https://tuthor.es/juegos/lee-la-etiqueta`,
      ca: `He llegit bé ${aciertos} etiquetes a Llegeix l’Etiqueta 🏷️ — em pots superar? https://tuthor.es/juegos/lee-la-etiqueta`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="lee-la-etiqueta" emoji="🏷️" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaEtiqueta key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
