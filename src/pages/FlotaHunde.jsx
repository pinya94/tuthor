import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/flotaHunde'
import PreguntaFlota from '../components/flotaHunde/PreguntaFlota'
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
             desc: { es: 'Reparte objetos entre flota y se hunde, con su densidad a la vista', en: 'Sort objects into float and sink, with their density shown', ca: 'Reparteix objectes entre sura i s’enfonsa, amb la densitat a la vista' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Varios líquidos y solo masa y volumen: elige la botella en la que flota', en: 'Several liquids and only mass and volume: pick the bottle it floats in', ca: 'Diversos líquids i només massa i volum: tria l’ampolla on sura' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Coloca el bloque a la altura exacta a la que flotará', en: 'Place the block at the exact depth it will float at', ca: 'Col·loca el bloc a l’altura exacta on surarà' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[flota-o-se-hunde] los niveles de la pantalla no coinciden con NIVELES')
}

export default function FlotaHunde() {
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
          type: 'juego', game: 'flota-o-se-hunde', category: 'presion-fluidos',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('flota-o-se-hunde', { score: pts }),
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
    title: tr({ es: '¿Flota o se hunde? — Juego de densidad y flotación', en: 'Float or Sink? — Density and buoyancy game', ca: 'Sura o s’enfonsa? — Joc de densitat i flotació' }),
    desc: tr({
      es: 'Corcho, hielo, un huevo o una moneda en agua, aceite, miel o mercurio: predice si flota o se hunde y míralo caer. Densidad, principio de Arquímedes y parte sumergida. Juego de física gratis.',
      en: 'Cork, ice, an egg or a coin in water, oil, honey or mercury: predict whether it floats or sinks and watch it drop. Density, Archimedes’ principle and how much is submerged. Free physics game.',
      ca: 'Suro, gel, un ou o una moneda en aigua, oli, mel o mercuri: prediu si sura o s’enfonsa i mira’l caure. Densitat, principi d’Arquimedes i part submergida. Joc de física gratis.',
    }),
    path: '/juegos/flota-o-se-hunde',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="flota-o-se-hunde"
            badge={tr({ es: 'Física · Presión y fluidos', en: 'Physics · Pressure and fluids', ca: 'Física · Pressió i fluids' })}
            titulo={tr({ es: '🚢 ¿Flota o se hunde?', en: '🚢 Float or Sink?', ca: '🚢 Sura o s’enfonsa?' })}
            sub={tr({ es: 'Predice qué pasa al soltarlo en el líquido… y míralo caer', en: 'Predict what happens when it is dropped in the liquid… and watch it fall', ca: 'Prediu què passa quan el deixes anar al líquid… i mira’l caure' })} />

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
              <p>{tr({ es: 'No hay opciones. Repartes cuatro objetos entre «flota» y «se hunde», eliges en qué botella de líquido flotará (o se hundirá) un objeto, o, en difícil, colocas el bloque a la altura a la que flotará. Al responder, el objeto cae de verdad y se queda donde lo dice la física.', en: 'There are no options. You sort four objects into «floats» and «sinks», pick which bottle of liquid an object will float (or sink) in, or, on hard, set the block at the depth it will float at. When you answer, the object really falls and stays where physics says.', ca: 'No hi ha opcions. Reparteixes quatre objectes entre «sura» i «s’enfonsa», tries en quina ampolla de líquid surarà (o s’enfonsarà) un objecte, o, en difícil, col·loques el bloc a l’altura on surarà. En respondre, l’objecte cau de debò i es queda on diu la física.' })}</p>
              <p>{tr({ es: 'La regla es una sola: flota lo que tiene menos densidad que el líquido. No importa si es grande o pesado: un tronco enorme flota y una canica se hunde. La densidad es masa ÷ volumen; en el nivel medio te dan esos dos datos y la calculas tú.', en: 'There is just one rule: whatever is less dense than the liquid floats. Size and weight do not matter: a huge log floats and a marble sinks. Density is mass ÷ volume; on medium you get those two numbers and work it out.', ca: 'La regla és una sola: sura el que té menys densitat que el líquid. No importa si és gran o pesat: un tronc enorme sura i una bala s’enfonsa. La densitat és massa ÷ volum; al nivell mitjà et donen aquestes dues dades i la calcules tu.' })}</p>
              <p>{tr({ es: 'En difícil hay que bajar el bloque hasta donde quedará sumergido: es la densidad del objeto dividida entre la del líquido. Un bloque de 0,6 g/cm³ en agua se queda con el 60 % bajo la superficie. En el dibujo lo verás: la parte teñida por el líquido.', en: 'On hard you lower the block to how far it will sink: the object’s density divided by the liquid’s. A 0.6 g/cm³ block in water floats with 60% under the surface. You will see it in the drawing: the part tinted by the liquid.', ca: 'En difícil cal baixar el bloc fins on quedarà submergit: és la densitat de l’objecte dividida per la del líquid. Un bloc de 0,6 g/cm³ en aigua es queda amb el 60 % sota la superfície. Al dibuix ho veuràs: la part tenyida pel líquid.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Te mantienes a flote!' : '¡Arquímedes estaría orgulloso! 🚢',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'Staying afloat!' : 'Archimedes would be proud! 🚢',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Et mantens a flor d’aigua!' : 'Arquimedes n’estaria orgullós! 🚢',
    })
    const shareText = tr({
      es: `He acertado ${aciertos} veces si flota o se hunde en Tuthor 🚢 — ¿puedes superarme? https://tuthor.es/juegos/flota-o-se-hunde`,
      en: `I got ${aciertos} float-or-sink calls right on Tuthor 🚢 — can you beat me? https://tuthor.es/juegos/flota-o-se-hunde`,
      ca: `He encertat ${aciertos} vegades si sura o s’enfonsa a Tuthor 🚢 — em pots superar? https://tuthor.es/juegos/flota-o-se-hunde`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="flota-o-se-hunde" emoji="🚢" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaFlota key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
