import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/cazafiguras'
import PreguntaFigura from '../components/cazafiguras/PreguntaFigura'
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
             desc: { es: 'Metáfora, comparación, personificación, hipérbole y onomatopeya', en: 'Metaphor, simile, personification, hyperbole and onomatopoeia', ca: 'Metàfora, comparació, personificació, hipèrbole i onomatopeia' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Y además anáfora, aliteración, epíteto, hipérbaton, antítesis…', en: 'Plus anaphora, alliteration, epithet, hyperbaton, antithesis…', ca: 'I a més anàfora, al·literació, epítet, hipèrbaton, antítesi…' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Paradoja, oxímoron, sinestesia, metonimia, polisíndeton y asíndeton', en: 'Paradox, oxymoron, synaesthesia, metonymy, polysyndeton and asyndeton', ca: 'Paradoxa, oxímoron, sinestèsia, metonímia, polisíndeton i asíndeton' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[cazafiguras] los niveles de la pantalla no coinciden con NIVELES')
}

export default function Cazafiguras() {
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
          type: 'juego', game: 'cazafiguras', category: 'figuras',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('cazafiguras', { score: pts }),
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
    title: tr({ es: 'Cazafiguras — Juego de figuras literarias: metáfora, hipérbole, anáfora y más', en: 'Cazafiguras — Spanish literary devices game', ca: 'Cazafiguras — Joc de figures literàries en castellà' }),
    desc: tr({
      es: 'Versos de Garcilaso, Quevedo, Bécquer o Lorca y frases de ejemplo: toca las palabras que forman la metáfora, la anáfora, el oxímoron o la sinestesia, y empareja cada texto con su figura. Juego gratis.',
      en: 'Spanish verses and sentences: spot the metaphor, hyperbole, anaphora, paradox or synaesthesia, with the words highlighted. Free Spanish language game.',
      ca: 'Versos i frases en castellà: descobreix la metàfora, la hipèrbole, l’anàfora, la paradoxa o la sinestèsia, amb les paraules ressaltades. Joc de llengua gratis.',
    }),
    path: '/juegos/cazafiguras',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="cazafiguras"
            badge={tr({ es: 'Lengua · Figuras literarias', en: 'Spanish · Literary devices', ca: 'Castellà · Figures literàries' })}
            titulo={tr({ es: '🎭 Cazafiguras', en: '🎭 Cazafiguras', ca: '🎭 Cazafiguras' })}
            sub={tr({ es: 'Caza la figura dentro del verso', en: 'Hunt the device inside the verse', ca: 'Caça la figura dins del vers' })} />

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
              <p>{tr({ es: 'Sale un verso de un clásico (Garcilaso, Quevedo, Bécquer, Lorca…) o una frase de ejemplo, con cada palabra tocable, y te piden una figura: «la metáfora», «la anáfora». Toca las palabras que la forman y comprueba. En fácil tienes la definición a la vista.', en: 'A verse from a Spanish classic or a sample sentence appears, with every word tappable, and you are asked for one device. Tap the words that make it up and check.', ca: 'Surt un vers d’un clàssic o una frase d’exemple, amb cada paraula tocable, i et demanen una figura. Toca les paraules que la formen i comprova-ho.' })}</p>
              <p>{tr({ es: 'Otras rondas son de emparejar: tres textos (cuatro en difícil) y sus figuras; toca un texto y luego su figura. Muchos versos tienen más de una figura, así que nunca se juntan dos en los que una figura valdría para ambos.', en: 'Other rounds are for matching: three texts (four on hard) and their devices; tap a text and then its device.', ca: 'Altres rondes són d’aparellar: tres textos (quatre en difícil) i les seves figures; toca un text i després la seva figura.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Buen ojo literario!' : '¡Cazador de figuras! 🎭',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'Good literary eye!' : 'Device hunter! 🎭',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Bon ull literari!' : 'Caçador de figures! 🎭',
    })
    const shareText = tr({
      es: `He cazado ${aciertos} figuras literarias en Cazafiguras de Tuthor 🎭 — ¿puedes superarme? https://tuthor.es/juegos/cazafiguras`,
      en: `I spotted ${aciertos} literary devices in Cazafiguras on Tuthor 🎭 — can you beat me? https://tuthor.es/juegos/cazafiguras`,
      ca: `He caçat ${aciertos} figures literàries a Cazafiguras de Tuthor 🎭 — em pots superar? https://tuthor.es/juegos/cazafiguras`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="cazafiguras" emoji="🎭" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaFigura key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
