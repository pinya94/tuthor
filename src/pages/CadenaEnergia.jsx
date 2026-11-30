import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/cadenaEnergia'
import PreguntaEnergia from '../components/cadenaEnergia/PreguntaEnergia'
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
             desc: { es: 'Reparte cosas en cajas de energía y monta cada aparato', en: 'Sort things into energy boxes and build each device', ca: 'Reparteix coses en caixes d’energia i munta cada aparell' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Completa cadenas enteras de transformaciones', en: 'Complete whole chains of transformations', ca: 'Completa cadenes senceres de transformacions' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Teclea rendimiento, energía perdida y Ep = m·g·h', en: 'Type efficiency, energy lost and Ep = m·g·h', ca: 'Tecleja rendiment, energia perduda i Ep = m·g·h' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[cadena-energia] los niveles de la pantalla no coinciden con NIVELES')
}

export default function CadenaEnergia() {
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
          type: 'juego', game: 'cadena-energia', category: 'energia',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('cadena-energia', { score: pts }),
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
    title: tr({ es: 'Cadena de energía — Juego de formas y transformaciones de la energía', en: 'Energy Chain — Forms and transformations of energy game', ca: 'Cadena d’energia — Joc de formes i transformacions de l’energia' }),
    desc: tr({
      es: 'Cinética, potencial, química, eléctrica, térmica, luminosa: di qué energía tiene cada cosa, qué transforma cada aparato, completa cadenas como la de una central y calcula rendimientos y Ep = m·g·h. Juego de física gratis.',
      en: 'Kinetic, potential, chemical, electrical, thermal, light: say what energy each thing has, what each device transforms, complete chains like a power station’s and work out efficiency and Ep = m·g·h. Free physics game.',
      ca: 'Cinètica, potencial, química, elèctrica, tèrmica, lluminosa: digues quina energia té cada cosa, què transforma cada aparell, completa cadenes com la d’una central i calcula rendiments i Ep = m·g·h. Joc de física gratis.',
    }),
    path: '/juegos/cadena-energia',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="cadena-energia"
            badge={tr({ es: 'Física · La energía', en: 'Physics · Energy', ca: 'Física · L’energia' })}
            titulo={tr({ es: '🔆 Cadena de energía', en: '🔆 Energy Chain', ca: '🔆 Cadena d’energia' })}
            sub={tr({ es: 'La energía no se crea ni se destruye: sigue su pista de una forma a otra', en: 'Energy is neither created nor destroyed: follow it from one form to another', ca: 'L’energia no es crea ni es destrueix: segueix-ne la pista d’una forma a una altra' })} />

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
              <p>{tr({ es: 'La energía tiene muchas formas: cinética (lo que se mueve), potencial (lo que está en alto), elástica, química (pilas, comida, combustibles), eléctrica, térmica, luminosa, sonora y nuclear. Los aparatos la transforman de una forma en otra: una bombilla convierte la eléctrica en luminosa, una dinamo la cinética en eléctrica.', en: 'Energy comes in many forms: kinetic (moving things), potential (things up high), elastic, chemical (batteries, food, fuels), electrical, thermal, light, sound and nuclear. Devices turn it from one form into another: a bulb turns electrical into light, a dynamo kinetic into electrical.', ca: 'L’energia té moltes formes: cinètica (el que es mou), potencial (el que és a dalt), elàstica, química (piles, menjar, combustibles), elèctrica, tèrmica, lluminosa, sonora i nuclear. Els aparells la transformen d’una forma en una altra: una bombeta converteix l’elèctrica en lluminosa, una dinamo la cinètica en elèctrica.' })}</p>
              <p>{tr({ es: 'Nunca se aprovecha toda: siempre se escapa una parte, casi siempre en calor. El rendimiento es la parte útil: útil ÷ total × 100. Y en difícil, la energía potencial de algo en alto es Ep = m·g·h; si cae sin rozamiento, se convierte toda en cinética.', en: 'It is never all used: some always escapes, almost always as heat. Efficiency is the useful part: useful ÷ total × 100. And on hard, the potential energy of something up high is Ep = m·g·h; if it falls without friction, it all becomes kinetic.', ca: 'Mai no s’aprofita tota: sempre se n’escapa una part, gairebé sempre en calor. El rendiment és la part útil: útil ÷ total × 100. I en difícil, l’energia potencial d’una cosa a dalt és Ep = m·g·h; si cau sense fregament, es converteix tota en cinètica.' })}</p>
              <p>{tr({ es: 'No hay opciones: repartes cosas en las cajas de su forma de energía, montas cada aparato poniéndole la energía que entra y la útil que sale, completas los huecos de una cadena entera y, en difícil, tecleas el resultado.', en: 'There are no options: you sort things into the box for their form of energy, build each device by giving it the energy that goes in and the useful energy that comes out, fill the gaps of a whole chain and, on hard, type the answer.', ca: 'No hi ha opcions: reparteixes coses a les caixes de la seva forma d’energia, muntes cada aparell posant-hi l’energia que entra i la útil que surt, completes els buits d’una cadena sencera i, en difícil, teclejes el resultat.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Tienes mucha energía!' : '¡Rendimiento del 100 %! 🔆',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'Full of energy!' : '100% efficiency! 🔆',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Tens molta energia!' : 'Rendiment del 100 %! 🔆',
    })
    const shareText = tr({
      es: `He acertado ${aciertos} preguntas de energía en Tuthor 🔆 — ¿puedes superarme? https://tuthor.es/juegos/cadena-energia`,
      en: `I got ${aciertos} energy questions right on Tuthor 🔆 — can you beat me? https://tuthor.es/juegos/cadena-energia`,
      ca: `He encertat ${aciertos} preguntes d’energia a Tuthor 🔆 — em pots superar? https://tuthor.es/juegos/cadena-energia`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="cadena-energia" emoji="🔆" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaEnergia key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
