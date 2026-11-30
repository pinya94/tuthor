import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/escalaUniverso'
import PreguntaEscala from '../components/escalaUniverso/PreguntaEscala'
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
             desc: { es: 'Coloca objetos en la regla (con un margen de una marca), corre la coma de números grandes y suma o resta exponentes', en: 'Place objects on the ruler (one mark of leeway), move the point in big numbers and add or subtract exponents', ca: 'Col·loca objectes a la regla (amb un marge d’una marca), mou la coma de nombres grans i suma o resta exponents' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'La regla exacta, números pequeños como 0,000008, potencia de una potencia y 5⁰ o 2⁻³', en: 'The exact ruler, small numbers like 0.000008, power of a power and 5⁰ or 2⁻³', ca: 'La regla exacta, nombres petits com 0,000008, potència d’una potència i 5⁰ o 2⁻³' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Opera en notación científica y normaliza el resultado tú mismo', en: 'Calculate in scientific notation and normalise the result yourself', ca: 'Opera en notació científica i normalitza el resultat tu mateix' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[escala-universo] los niveles de la pantalla no coinciden con NIVELES')
}

export default function EscalaUniverso() {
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
          type: 'juego', game: 'escala-universo', category: 'potencias',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('escala-universo', { score: pts }),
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
    title: tr({ es: 'Escala del Universo — Juego de potencias y notación científica', en: 'Universe Scale — Powers and scientific notation game', ca: 'Escala de l’Univers — Joc de potències i notació científica' }),
    desc: tr({
      es: 'Coloca un átomo, una célula, la Tierra o la Vía Láctea en una regla de potencias de 10, corre la coma para escribir en notación científica y ajusta exponentes. Juego de potencias gratis.',
      en: 'Place an atom, a cell, the Earth or the Milky Way on a powers-of-10 ruler, move the point to write in scientific notation and adjust exponents. Free powers game.',
      ca: 'Col·loca un àtom, una cèl·lula, la Terra o la Via Làctia en una regla de potències de 10, mou la coma per escriure en notació científica i ajusta exponents. Joc de potències gratis.',
    }),
    path: '/juegos/escala-universo',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="escala-universo"
            badge={tr({ es: 'Matemáticas · Potencias', en: 'Maths · Powers', ca: 'Matemàtiques · Potències' })}
            titulo={tr({ es: '🔭 Escala del Universo', en: '🔭 Universe Scale', ca: '🔭 Escala de l’Univers' })}
            sub={tr({ es: 'Del átomo a la galaxia, en potencias de 10', en: 'From the atom to the galaxy, in powers of 10', ca: 'De l’àtom a la galàxia, en potències de 10' })} />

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
              <p>{tr({ es: 'La regla va de 10⁻¹⁰ m (un átomo) a 10²¹ m (la Vía Láctea), y cada marca es diez veces la anterior. Elige un objeto, toca su sitio en la regla y afina con ÷10 y ×10. En otras rondas corres la coma de un número: cada paso a la izquierda sube el exponente en uno, hasta dejar una sola cifra antes de la coma.', en: 'The ruler goes from 10⁻¹⁰ m (an atom) to 10²¹ m (the Milky Way), each mark ten times the previous one. Pick an object, tap its place and fine-tune with ÷10 and ×10. In other rounds you move the decimal point: each step left raises the exponent by one, until one digit is left before the point.', ca: 'La regla va de 10⁻¹⁰ m (un àtom) a 10²¹ m (la Via Làctia), i cada marca és deu vegades l’anterior. Tria un objecte, toca el seu lloc i afina amb ÷10 i ×10. En altres rondes mous la coma d’un nombre: cada pas a l’esquerra puja l’exponent en u.' })}</p>
              <p>{tr({ es: 'Y con las propiedades de las potencias ajustas el exponente con − y + (al multiplicar se suman, al dividir se restan, en una potencia de potencia se multiplican) o escribes el valor con el teclado: 5⁰ = 1, 2⁻³ = 1/8, (−2)³ = −8.', en: 'And with the laws of powers you adjust the exponent with − and +, or type the value: 5⁰ = 1, 2⁻³ = 1/8, (−2)³ = −8.', ca: 'I amb les propietats de les potències ajustes l’exponent amb − i + o escrius el valor amb el teclat: 5⁰ = 1, 2⁻³ = 1/8, (−2)³ = −8.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Dominas los exponentes!' : '¡De escala astronómica! 🔭',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'You have the exponents sorted!' : 'Astronomical! 🔭',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Domines els exponents!' : 'D’escala astronòmica! 🔭',
    })
    const shareText = tr({
      es: `He acertado ${aciertos} de potencias en Escala del Universo de Tuthor 🔭 — ¿puedes superarme? https://tuthor.es/juegos/escala-universo`,
      en: `I got ${aciertos} powers questions right in Universe Scale on Tuthor 🔭 — can you beat me? https://tuthor.es/juegos/escala-universo`,
      ca: `He encertat ${aciertos} de potències a Escala de l’Univers de Tuthor 🔭 — em pots superar? https://tuthor.es/juegos/escala-universo`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="escala-universo" emoji="🔭" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaEscala key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
