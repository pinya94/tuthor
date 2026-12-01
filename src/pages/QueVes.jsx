import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, TEMAS } from '../lib/queVes'
import { genMision, esCorrectaMision, nuevaBolsaQV } from '../lib/queVesMisiones'
import PreguntaQueVes from '../components/queVes/PreguntaQueVes'
import PreguntaMision from '../components/queVes/PreguntaMision'
import GameEndScreen from '../components/GameEndScreen'
import SEOHead from '../components/SEOHead'
import { CabeceraJuego, NivelBarras, ComoSeJuega } from '../components/IntroJuego'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import { HudPartida, PanelRespuesta } from '../components/RitmoPartida'
import { useRitmoPartida } from '../lib/useRitmoPartida'
import { PERFILES } from '../lib/ritmoPartida'

// Ritmo de partida común (lib/ritmoPartida): el reloj se para al corregir,
// tras un fallo se sigue con «Seguir» y el bonus tiene tope por partida.
const PERFIL = 'largo'
const PF = PERFILES[PERFIL]

const DIFS = {
  facil:   { emoji: '💚', label: { es: 'Fácil', en: 'Easy', ca: 'Fàcil' },
             desc: { es: 'Mira la lámina, encuentra, cuenta y completa frases de un hueco', en: 'Look at the scene, find, count and fill one-gap sentences', ca: 'Mira la làmina, troba, compta i completa frases d’un buit' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Y dónde está cada cosa (on, under, next to), frases de dos huecos y más preguntas de las láminas', en: 'Plus where things are (on, under, next to), two-gap sentences and more scene questions', ca: 'I on és cada cosa (on, under, next to), frases de dos buits i més preguntes de les làmines' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Preguntas y negativas (Is Tom swimming? — No, he isn’t.), is/are con la lámina y contar cuando no hay ninguno', en: 'Questions and negatives (Is Tom swimming? — No, he isn’t.), is/are with the scene and counting when there are none', ca: 'Preguntes i negatives (Is Tom swimming? — No, he isn’t.), is/are amb la làmina i comptar quan no n’hi ha cap' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[que-ves] los niveles de la pantalla no coinciden con NIVELES')
}

export default function QueVes() {
  const { lang, localPath, tr } = useLang()
  const { user } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const l = lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es'
  const backPath = location.state?.backPath
  // Desde un tema (o una tarea del profesor): solo frases de ese tema, y se
  // guarda como tal. Sin tema, los cinco mezclados.
  const temaFijo = TEMAS.includes(location.state?.tema) ? location.state.tema : null

  const [screen, setScreen] = useState('intro')
  const [nivel, setNivel] = useState('facil')
  const [aciertos, setAciertos] = useState(0)
  const [streak, setStreak] = useState(0)
  const [ronda, setRonda] = useState(null)
  const [jugado, setJugado] = useState(0)
  const nivelRef = useRef('facil')

  const aciertosRef = useRef(0)

  // Bolsa de variedad por partida (mecánicas, láminas y preguntas); se usa
  // fuera de los setState porque StrictMode llama dos veces a los updaters.
  const bolsaRef = useRef(nuevaBolsaQV())
  const next = useCallback(niv => {
    setRonda({ ...genMision(niv, { tema: temaFijo, bolsa: bolsaRef.current }), uid: Math.random() })
  }, [temaFijo])

  const ritmo = useRitmoPartida(PERFIL, {
    onSiguiente: () => next(nivelRef.current),
    onFin: ({ jugadoSeg }) => {
      setJugado(jugadoSeg)
      setScreen('end')
      const pts = aciertosRef.current * 10
      if (user) {
        saveActivity(user.uid, {
          type: 'juego', game: 'que-ves', category: temaFijo ?? 'mezcla',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('que-ves', { score: pts }),
          userName: user.displayName, userPhoto: user.photoURL,
        }).catch(() => {})
      }
    },
  })
  const { empezar } = ritmo

  // Empezar o reempezar (también al cambiar de nivel en plena partida).
  const startGame = useCallback((niv = 'facil') => {
    setNivel(niv); nivelRef.current = niv
    bolsaRef.current = nuevaBolsaQV()
    // Solo en desarrollo: ?mecanica=count fuerza un tipo de ronda para revisarlo
    if (import.meta.env.DEV) { const m = new URLSearchParams(window.location.search).get('mecanica'); if (m) bolsaRef.current.mecs = Array(200).fill(m) }
    setScreen('playing')
    aciertosRef.current = 0
    setAciertos(0); setStreak(0); setJugado(0)
    empezar()
    next(niv)
  }, [next, empezar])

  const [elegida, setElegida] = useState(null)
  function responder(r) {
    if (ritmo.fase !== 'jugando' || !ronda) return
    setElegida(r)
    const bien = esCorrectaMision(ronda, r)
    if (bien) { aciertosRef.current += 1; setAciertos(aciertosRef.current); setStreak(s => s + 1) } else setStreak(0)
    ritmo.responder(bien)
  }

  const seo = {
    title: tr({ es: '¿Qué Ves? — Juego de inglés para Primaria: there is, have got, can, -ing', en: 'What Can You See? — English game: there is, have got, can, -ing', ca: 'Què Hi Veus? — Joc d’anglès per a Primària: there is, have got, can, -ing' }),
    desc: tr({
      es: 'Juego de inglés para Primaria y 1.º de ESO tipo «veo veo»: mira láminas ilustradas (el parque, la clase, la granja, el zoo…), encuentra y cuenta objetos, colócalos (on, under, next to) y completa frases con there is / there are, has got, can, el present continuous y los posesivos. Gratis.',
      en: 'An I-spy English game for young learners: look at illustrated scenes (the park, the classroom, the farm, the zoo…), find and count things, put them in place (on, under, next to) and complete sentences with there is / there are, has got, can, the present continuous and possessives. Free.',
      ca: 'Joc d’anglès per a Primària i 1r d’ESO tipus «veig veig»: mira làmines il·lustrades (el parc, la classe, la granja, el zoo…), troba i compta objectes, col·loca’ls (on, under, next to) i completa frases amb there is / there are, has got, can, el present continuous i els possessius. Gratis.',
    }),
    path: '/juegos/que-ves',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="que-ves"
            badge={tr({ es: 'Inglés · Primaria', en: 'English · Young learners', ca: 'Anglès · Primària' })}
            titulo={tr({ es: '👀 ¿Qué Ves?', en: '👀 What Can You See?', ca: '👀 Què Hi Veus?' })}
            sub={tr({ es: 'Mira el dibujo y completa la frase en inglés', en: 'Look at the picture and complete the sentence', ca: 'Mira el dibuix i completa la frase en anglès' })} />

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
              <p>{tr({ es: 'Un «veo veo» en inglés con rondas de cinco tipos: una lámina (el parque, la clase, la cocina, el zoo…) con una pregunta que respondes montando las palabras; «Find the…», tocar el dibujo que se pide (con el botón 🔊 lo oyes); «How many…?», tocar todos los que haya; «Put the cat under the table», ponerlo en su sitio; y frases del parque con huecos.', en: 'An English I-spy game with five kinds of round: a scene (the park, the classroom, the kitchen, the zoo…) with a question you answer by putting the words together; “Find the…”, tap the right picture (press 🔊 to hear it); “How many…?”, tap every one you can see; “Put the cat under the table”, put it in the right place; and park sentences with gaps.', ca: 'Un «veig veig» en anglès amb rondes de cinc tipus: una làmina (el parc, la classe, la cuina, el zoo…) amb una pregunta que respons muntant les paraules; «Find the…», tocar el dibuix que es demana (amb el botó 🔊 l’escoltes); «How many…?», tocar tots els que hi hagi; «Put the cat under the table», posar-lo al seu lloc; i frases del parc amb buits.' })}</p>
              <p>{tr({ es: 'Practica cinco temas: there is / there are, has got / have got, can, el present continuous (is running) y los posesivos (his, her, its). Entre las fichas hay trampas: is en vez de are, have en vez de has, cans…', en: 'It practises five topics: there is / there are, has got / have got, can, the present continuous (is running) and possessives (his, her, its). Some tiles are traps: is instead of are, have instead of has, cans…', ca: 'Practica cinc temes: there is / there are, has got / have got, can, el present continuous (is running) i els possessius (his, her, its). Entre les fitxes hi ha paranys: is en lloc d’are, have en lloc de has, cans…' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 4 ? 'Buen comienzo' : aciertos < 8 ? '¡Qué buen ojo!' : '¡Great job!',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 4 ? 'Good start' : aciertos < 8 ? 'Sharp eyes!' : 'Great job!',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 4 ? 'Bon començament' : aciertos < 8 ? 'Quin bon ull!' : 'Great job!',
    })
    const shareText = tr({
      es: `He completado ${aciertos} frases en inglés en ¿Qué Ves? de Tuthor 👀 — ¿puedes superarme? https://tuthor.es/juegos/que-ves`,
      en: `I completed ${aciertos} sentences in What Can You See? on Tuthor 👀 — can you beat me? https://tuthor.es/en/juegos/que-ves`,
      ca: `He completat ${aciertos} frases en anglès a Què Hi Veus? de Tuthor 👀 — em pots superar? https://tuthor.es/ca/juegos/que-ves`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="que-ves" emoji="👀" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        {ronda.mecanica === 'grammar'
          ? <PreguntaQueVes key={ronda.uid} ronda={ronda} revelado={isResult} onResponder={responder} />
          : <PreguntaMision key={ronda.uid} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />}
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
