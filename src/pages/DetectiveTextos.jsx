import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/detectiveTextos'
import PreguntaTexto from '../components/detectiveTextos/PreguntaTexto'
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
             desc: { es: 'Narración, descripción, diálogo e instrucción; emisor, receptor y mensaje', en: 'Narrative, description, dialogue and instructions; sender, receiver and message', ca: 'Narració, descripció, diàleg i instrucció; emissor, receptor i missatge' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Exposición y argumentación, canal y código, y las primeras funciones del lenguaje', en: 'Exposition and argument, channel and code, and the first language functions', ca: 'Exposició i argumentació, canal i codi, i les primeres funcions del llenguatge' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Las seis funciones del lenguaje: fática, metalingüística, poética…', en: 'All six language functions: phatic, metalinguistic, poetic…', ca: 'Les sis funcions del llenguatge: fàtica, metalingüística, poètica…' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[detective-textos] los niveles de la pantalla no coinciden con NIVELES')
}

export default function DetectiveTextos() {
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
          type: 'juego', game: 'detective-textos', category: 'textos',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('detective-textos', { score: pts }),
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
    title: tr({ es: 'Detective de Textos — Juego de tipos de texto, elementos de la comunicación y funciones del lenguaje', en: 'Detective de Textos — Spanish text types game', ca: 'Detective de Textos — Joc de tipus de text en castellà' }),
    desc: tr({
      es: 'Monta el esquema de la comunicación (emisor, receptor, mensaje, canal y código) y coloca fragmentos y frases en su tipo de texto o su función del lenguaje. Juego de lengua gratis.',
      en: 'Read a Spanish fragment and identify its text type, the elements of communication and the language functions. Free Spanish language game.',
      ca: 'Llegeix un fragment en castellà i descobreix-ne el tipus de text, els elements de la comunicació i les funcions del llenguatge. Joc de llengua gratis.',
    }),
    path: '/juegos/detective-textos',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="detective-textos"
            badge={tr({ es: 'Lengua · Los textos', en: 'Spanish · Texts', ca: 'Castellà · Els textos' })}
            titulo={tr({ es: '📑 Detective de Textos', en: '📑 Detective de Textos', ca: '📑 Detective de Textos' })}
            sub={tr({ es: 'Monta el esquema y coloca cada texto en su caja', en: 'Build the diagram and put each text in its box', ca: 'Munta l’esquema i col·loca cada text a la seva caixa' })} />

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
              <p>{tr({ es: 'Sale una escena de comunicación (un wasap, una clase, un semáforo, la radio…) con su esquema: emisor → mensaje → receptor, y en los niveles altos también el canal y el código. Toca cada pieza de la escena y luego su hueco.', en: 'A communication scene appears with its diagram: sender → message → receiver, plus channel and code on higher levels. Tap each piece and then its slot.', ca: 'Surt una escena de comunicació amb el seu esquema: emissor → missatge → receptor, i en els nivells alts també el canal i el codi. Toca cada peça i després el seu buit.' })}</p>
              <p>{tr({ es: 'Otras rondas traen tres fragmentos o tres frases, de uno en uno: colócalos en su caja, sea el tipo de texto (narración, descripción, diálogo, exposición, argumentación, instrucción) o la función del lenguaje. Siempre hay una caja de más.', en: 'Other rounds bring three passages or sentences, one at a time: put each in its box, the text type or the language function. There is always one box too many.', ca: 'Altres rondes porten tres fragments o tres frases, d’un en un: col·loca’ls a la seva caixa, sigui el tipus de text o la funció del llenguatge. Sempre hi ha una caixa de més.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Buen olfato de detective!' : '¡Caso resuelto! 📑',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'A good detective’s nose!' : 'Case closed! 📑',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Bon olfacte de detectiu!' : 'Cas resolt! 📑',
    })
    const shareText = tr({
      es: `He resuelto ${aciertos} casos en Detective de Textos de Tuthor 📑 — ¿puedes superarme? https://tuthor.es/juegos/detective-textos`,
      en: `I solved ${aciertos} cases in Detective de Textos on Tuthor 📑 — can you beat me? https://tuthor.es/juegos/detective-textos`,
      ca: `He resolt ${aciertos} casos a Detective de Textos de Tuthor 📑 — em pots superar? https://tuthor.es/juegos/detective-textos`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="detective-textos" emoji="📑" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaTexto key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
