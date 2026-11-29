import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/recetaQuimica'
import PreguntaReceta from '../components/recetaQuimica/PreguntaReceta'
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
             desc: { es: 'Masa molar, gramos a moles y proporciones sencillas', en: 'Molar mass, grams to moles and simple ratios', ca: 'Massa molar, grams a mols i proporcions senzilles' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Proporciones con los coeficientes, Avogadro y de gramos a gramos', en: 'Ratios with coefficients, Avogadro and grams to grams', ca: 'Proporcions amb els coeficients, Avogadro i de grams a grams' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'De gramos a gramos y el reactivo limitante', en: 'Grams to grams and the limiting reactant', ca: 'De grams a grams i el reactiu limitant' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[receta-quimica] los niveles de la pantalla no coinciden con NIVELES')
}

export default function RecetaQuimica() {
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
          type: 'juego', game: 'receta-quimica', category: 'estequiometria',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('receta-quimica', { score: pts }),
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
    title: tr({ es: 'La Receta Química — Juego de estequiometría: moles, masa molar y reactivo limitante', en: 'The Chemical Recipe — Stoichiometry game: moles, molar mass and limiting reactant', ca: 'La Recepta Química — Joc d’estequiometria: mols, massa molar i reactiu limitant' }),
    desc: tr({
      es: 'La reacción ajustada como receta: masa molar, de gramos a moles, proporciones con los coeficientes, de gramos a gramos, número de Avogadro y reactivo limitante, con la cuenta explicada. Juego de química gratis.',
      en: 'The balanced reaction as a recipe: molar mass, grams to moles, ratios from coefficients, grams to grams, Avogadro’s number and the limiting reactant, with the working explained. Free chemistry game.',
      ca: 'La reacció ajustada com a recepta: massa molar, de grams a mols, proporcions amb els coeficients, de grams a grams, nombre d’Avogadro i reactiu limitant, amb el compte explicat. Joc de química gratis.',
    }),
    path: '/juegos/receta-quimica',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="receta-quimica"
            badge={tr({ es: 'Química · Estequiometría', en: 'Chemistry · Stoichiometry', ca: 'Química · Estequiometria' })}
            titulo={tr({ es: '🥣 La Receta Química', en: '🥣 The Chemical Recipe', ca: '🥣 La Recepta Química' })}
            sub={tr({ es: 'Una reacción ajustada es una receta: aprende a seguirla con moles', en: 'A balanced reaction is a recipe: learn to follow it in moles', ca: 'Una reacció ajustada és una recepta: aprèn a seguir-la amb mols' })} />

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
              <p>{tr({ es: 'Una reacción ajustada es como una receta: 2 H₂ + O₂ → 2 H₂O dice que 2 moles de hidrógeno reaccionan con 1 de oxígeno y dan 2 de agua. Los coeficientes hablan de moles, no de gramos.', en: 'A balanced reaction is like a recipe: 2 H₂ + O₂ → 2 H₂O says 2 moles of hydrogen react with 1 of oxygen to give 2 of water. The coefficients are about moles, not grams.', ca: 'Una reacció ajustada és com una recepta: 2 H₂ + O₂ → 2 H₂O diu que 2 mols d’hidrogen reaccionen amb 1 d’oxigen i en donen 2 d’aigua. Els coeficients parlen de mols, no de grams.' })}</p>
              <p>{tr({ es: 'Sale la ecuación con el dato debajo de una sustancia y un «?» bajo la que se busca. Para pasar de gramos a moles se divide entre la masa molar; para pasar de una sustancia a otra se usan los coeficientes; y para volver a gramos se multiplica por la masa molar.', en: 'The equation appears with the data under one substance and a «?» under the one you want. To go from grams to moles divide by the molar mass; to go from one substance to another use the coefficients; and to get back to grams multiply by the molar mass.', ca: 'Surt l’equació amb la dada sota una substància i un «?» sota la que es busca. Per passar de grams a mols es divideix per la massa molar; per passar d’una substància a una altra es fan servir els coeficients; i per tornar a grams es multiplica per la massa molar.' })}</p>
              <p>{tr({ es: 'No hay opciones: el resultado se teclea con su unidad. Las moléculas, en notación científica: la cifra con el teclado y el exponente de 10 con − y +.', en: 'There are no options: you type the result with its unit. Molecules go in scientific notation: the number on the keypad and the power of 10 with − and +.', ca: 'No hi ha opcions: el resultat es tecleja amb la unitat. Les molècules, en notació científica: la xifra amb el teclat i l’exponent de 10 amb − i +.' })}</p>
              <p>{tr({ es: 'En el nivel difícil, el reactivo limitante: el que se acaba primero según la receta, que no tiene por qué ser el que hay en menor cantidad.', en: 'On the hard level, the limiting reactant: the one that runs out first according to the recipe, which is not necessarily the one there is least of.', ca: 'Al nivell difícil, el reactiu limitant: el que s’acaba primer segons la recepta, que no ha de ser per força el que hi ha en menys quantitat.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Te sale la receta!' : '¡Chef de laboratorio! 🥣',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'You have got the recipe!' : 'Lab chef! 🥣',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Et surt la recepta!' : 'Xef de laboratori! 🥣',
    })
    const shareText = tr({
      es: `He acertado ${aciertos} de estequiometría en La Receta Química de Tuthor 🥣 — ¿puedes superarme? https://tuthor.es/juegos/receta-quimica`,
      en: `I got ${aciertos} stoichiometry questions right in The Chemical Recipe on Tuthor 🥣 — can you beat me? https://tuthor.es/juegos/receta-quimica`,
      ca: `He encertat ${aciertos} d’estequiometria a La Recepta Química de Tuthor 🥣 — em pots superar? https://tuthor.es/juegos/receta-quimica`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="receta-quimica" emoji="🥣" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaReceta key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
