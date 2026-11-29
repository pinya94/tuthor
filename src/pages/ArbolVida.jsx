import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/arbolVida'
import PreguntaArbol from '../components/arbolVida/PreguntaArbol'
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
             desc: { es: 'Colocar rasgos en el árbol, ordenar la historia de la vida y Darwin frente a Lamarck', en: 'Placing traits on the tree, ordering the history of life and Darwin versus Lamarck', ca: 'Col·locar trets a l’arbre, ordenar la història de la vida i Darwin davant Lamarck' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'También colocar especies y tocar el antepasado común; órganos homólogos y análogos', en: 'Also placing species and tapping the common ancestor; homologous and analogous organs', ca: 'També col·locar espècies i tocar l’avantpassat comú; òrgans homòlegs i anàlegs' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Árboles más largos, parentescos con trampa y pruebas de la evolución', en: 'Longer trees, tricky relationships and evidence for evolution', ca: 'Arbres més llargs, parentius amb trampa i proves de l’evolució' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[arbol-vida] los niveles de la pantalla no coinciden con NIVELES')
}

export default function ArbolVida() {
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
          type: 'juego', game: 'arbol-vida', category: 'evolucion',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('arbol-vida', { score: pts }),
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
    title: tr({ es: 'Árbol de la Vida — Juego de evolución: Darwin, árboles evolutivos y pruebas', en: 'Tree of Life — Evolution game: Darwin, evolutionary trees and evidence', ca: 'Arbre de la Vida — Joc d’evolució: Darwin, arbres evolutius i proves' }),
    desc: tr({
      es: 'Coloca rasgos y especies en árboles evolutivos, toca el antepasado común de dos especies, ordena la historia de la vida y distingue a Darwin de Lamarck. Juego de evolución gratis.',
      en: 'Place traits and species on evolutionary trees, tap the common ancestor of two species, order the history of life and tell Darwin from Lamarck. Free evolution game.',
      ca: 'Col·loca trets i espècies en arbres evolutius, toca l’avantpassat comú de dues espècies, ordena la història de la vida i distingeix Darwin de Lamarck. Joc d’evolució gratis.',
    }),
    path: '/juegos/arbol-vida',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="arbol-vida"
            badge={tr({ es: 'Biología · Evolución', en: 'Biology · Evolution', ca: 'Biologia · Evolució' })}
            titulo={tr({ es: '🦒 Árbol de la Vida', en: '🦒 Tree of Life', ca: '🦒 Arbre de la Vida' })}
            sub={tr({ es: '¿Quién es pariente de quién? Darwin tiene la respuesta', en: 'Who is related to whom? Darwin has the answer', ca: 'Qui és parent de qui? Darwin té la resposta' })} />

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
              <p>{tr({ es: 'Aquí no se elige: se coloca. En los árboles en escalera, toca un rasgo («Cuatro patas», «Semillas», «Plumas») y luego el tramo del tronco donde aparece; todos los que salen después lo heredan. En otras rondas los rasgos ya están y colocas a cada ser vivo en su rama.', en: 'You don’t pick here: you place. On the ladder trees, tap a trait (“Four limbs”, “Seeds”, “Feathers”) and then the part of the trunk where it appears; everything branching off later inherits it. In other rounds the traits are set and you place each living thing on its branch.', ca: 'Aquí no es tria: es col·loca. En els arbres en escala, toca un tret («Quatre potes», «Llavors», «Plomes») i després el tram del tronc on apareix; tots els que surten després l’hereten. En altres rondes els trets ja hi són i col·loques cada ésser viu a la seva branca.' })}</p>
              <p>{tr({ es: 'También: tocar el antepasado común de dos especies (el punto donde se separan sus ramas), ordenar los grandes grupos del más antiguo al más reciente y clasificar tarjetas: Darwin o Lamarck, órganos homólogos, análogos o vestigiales.', en: 'Also: tap the common ancestor of two species (where their branches split), put the major groups in order from oldest to newest and sort cards: Darwin or Lamarck, homologous, analogous or vestigial organs.', ca: 'També: tocar l’avantpassat comú de dues espècies (on se separen les branques), ordenar els grans grups del més antic al més recent i classificar targetes: Darwin o Lamarck, òrgans homòlegs, anàlegs o vestigials.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Te adaptas rápido!' : '¡Darwin te fichaba para el Beagle! 🦒',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'You adapt fast!' : 'Darwin would sign you up for the Beagle! 🦒',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'T’adaptes de pressa!' : 'Darwin et fitxaria per al Beagle! 🦒',
    })
    const shareText = tr({
      es: `He acertado ${aciertos} de evolución en Árbol de la Vida de Tuthor 🦒 — ¿puedes superarme? https://tuthor.es/juegos/arbol-vida`,
      en: `I got ${aciertos} evolution questions right in Tree of Life on Tuthor 🦒 — can you beat me? https://tuthor.es/juegos/arbol-vida`,
      ca: `He encertat ${aciertos} d’evolució a Arbre de la Vida de Tuthor 🦒 — em pots superar? https://tuthor.es/juegos/arbol-vida`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="arbol-vida" emoji="🦒" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaArbol key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
