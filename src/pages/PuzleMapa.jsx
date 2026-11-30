import { useState, useRef, useCallback, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, MAPAS, ordenPiezas, genPinta, tocaPintar, esPieza, mapaPorDefecto, siguienteMapa, tx } from '../lib/puzleMapa'
import TableroMapa from '../components/puzleMapa/TableroMapa'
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
             desc: { es: 'Se ven todas las fronteras y salen primero las piezas grandes', en: 'All the borders are shown and the big pieces come first', ca: 'Es veuen totes les fronteres i surten primer les peces grans' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Solo el contorno: las fronteras aparecen al ir colocando', en: 'Only the outline: borders appear as you place the pieces', ca: 'Només el contorn: les fronteres apareixen a mesura que col·loques' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Sin fronteras ni referencias: lo que colocas no se queda pintado', en: 'No borders or landmarks: what you place does not stay coloured in', ca: 'Sense fronteres ni referències: el que col·loques no es queda pintat' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[puzle-mapa] los niveles de la pantalla no coinciden con NIVELES')
}

export default function PuzleMapa() {
  const { lang, localPath, tr } = useLang()
  const { user } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const l = lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es'
  const backPath = location.state?.backPath
  // Sin selector de mapa (29-nov, el usuario: «si tienes que elegir entre 50
  // mapas…»): el del tema si se entra por un tema o un examen; si no, el que
  // toca por idioma. Al acabar, «Otro mapa» pasa al siguiente.
  const temaInicial = MAPAS[location.state?.tema] ? location.state.tema : mapaPorDefecto(l)

  const [screen, setScreen] = useState('intro')
  const [mapa, setMapa] = useState(temaInicial)
  const [datos, setDatos] = useState(null) // { W, H, RECUADRO_CANARIAS, piezas }
  const [nivel, setNivel] = useState('facil')
  const [aciertos, setAciertos] = useState(0)
  const [streak, setStreak] = useState(0)
  const [ronda, setRonda] = useState(null)
  const [resultado, setResultado] = useState(null)
  const [colocadas, setColocadas] = useState({}) // id → 'ok' | 'mal'
  const [completos, setCompletos] = useState(0)
  const [jugado, setJugado] = useState(0)
  const nivelRef = useRef('facil')
  const mapaRef = useRef(temaInicial)
  const datosRef = useRef(null)
  const ordenRef = useRef([])
  const nRef = useRef(0)
  const pintaRef = useRef([])
  const aciertosRef = useRef(0)

  // Cargar la geometría del mapa elegido (un chunk por mapa)
  const cargar = useCallback(async m => {
    const mod = await MAPAS[m].cargar()
    const d = { mapa: m, W: mod.W, H: mod.H, RECUADRO_CANARIAS: mod.RECUADRO_CANARIAS, piezas: mod.default }
    datosRef.current = d
    setDatos(d)
    return d
  }, [])
  // Precarga al elegir mapa en la presentación (el setState va en el then)
  useEffect(() => {
    let vivo = true
    MAPAS[mapa].cargar().then(mod => {
      if (!vivo) return
      const d = { mapa, W: mod.W, H: mod.H, RECUADRO_CANARIAS: mod.RECUADRO_CANARIAS, piezas: mod.default }
      datosRef.current = d
      setDatos(d)
    }).catch(() => {})
    return () => { vivo = false }
  }, [mapa])

  // Siguiente ronda. Los generadores van fuera de los setState (StrictMode
  // llama dos veces a los actualizadores).
  const next = useCallback(niv => {
    const d = datosRef.current, m = mapaRef.current
    const n = nRef.current++
    setResultado(null)
    if (tocaPintar(n)) {
      const r = genPinta(m, d.piezas, { evitar: pintaRef.current })
      pintaRef.current = [...pintaRef.current, r.clave].slice(-3)
      setRonda({ ...r, uid: Math.random() })
      return
    }
    if (!ordenRef.current.length) {
      // mapa terminado (o primera ronda): empezar uno nuevo
      if (n > 0) setCompletos(c => c + 1)
      ordenRef.current = ordenPiezas(m, d.piezas, niv)
      setColocadas({})
    }
    const id = ordenRef.current.shift()
    setRonda({ tipo: 'puzle', id, uid: Math.random() })
  }, [])

  const ritmo = useRitmoPartida(PERFIL, {
    onSiguiente: () => next(nivelRef.current),
    onFin: ({ jugadoSeg }) => {
      setJugado(jugadoSeg)
      setScreen('end')
      const pts = aciertosRef.current * 10
      if (user) {
        saveActivity(user.uid, {
          type: 'juego', game: 'puzle-mapa', category: mapaRef.current,
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('puzle-mapa', { score: pts }),
          userName: user.displayName, userPhoto: user.photoURL,
        }).catch(() => {})
      }
    },
  })
  const { empezar } = ritmo

  const startGame = useCallback(async (niv = 'facil') => {
    const d = datosRef.current?.mapa === mapaRef.current ? datosRef.current : await cargar(mapaRef.current)
    if (!d) return
    setNivel(niv); nivelRef.current = niv
    setScreen('playing')
    aciertosRef.current = 0
    nRef.current = 0; ordenRef.current = []; pintaRef.current = []
    setAciertos(0); setStreak(0); setJugado(0); setCompletos(0); setColocadas({})
    empezar()
    next(niv)
  }, [next, empezar, cargar])

  function responder(res) {
    if (ritmo.fase !== 'jugando' || !ronda) return
    const bien = res.ok
    setResultado(res)
    if (ronda.tipo === 'puzle') setColocadas(c => ({ ...c, [ronda.id]: bien ? 'ok' : 'mal' }))
    if (bien) { aciertosRef.current += 1; setAciertos(aciertosRef.current); setStreak(s => s + 1) } else setStreak(0)
    ritmo.responder(bien)
  }

  const otroMapa = () => {
    const m = siguienteMapa(mapaRef.current, l)
    mapaRef.current = m
    setMapa(m)
    startGame(nivelRef.current)
  }

  const seo = {
    title: tr({ es: 'Puzle de Mapas — Comarcas de Cataluña, provincias y comunidades de España', en: 'Map Puzzle — US states, and Spain’s provinces and regions', ca: 'Puzle de Mapes — Comarques de Catalunya, províncies i comunitats d’Espanya' }),
    desc: tr({
      es: 'Juego de mapas: arrastra cada comarca de Cataluña, provincia o comunidad autónoma de España, o cada estado de EE. UU., a su sitio y pinta las que forman cada veguería o comunidad. Tres niveles, para Primaria y ESO. Gratis y sin registro.',
      en: 'US states map game: drag each state into place and colour the states of each Census division or those that border Mexico. Also Spain’s provinces and regions. Three levels. Free, no sign-up.',
      ca: 'Joc de mapes: arrossega cada comarca de Catalunya, província o comunitat autònoma d’Espanya al seu lloc i pinta les que formen cada vegueria o comunitat. Tres nivells, per a Primària i ESO. Gratis i sense registre.',
    }),
    path: '/juegos/puzle-mapa',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="puzle-mapa"
            badge={tr({ es: 'Geografía · Mapa político', en: 'Geography · Political map', ca: 'Geografia · Mapa polític' })}
            titulo={tr({ es: '🧩 Puzle de Mapas', en: '🧩 Map Puzzle', ca: '🧩 Puzle de Mapes' })}
            sub={tr({ es: 'Encaja cada pieza en su sitio antes de que se acabe el tiempo', en: 'Fit each piece into place before time runs out', ca: 'Encaixa cada peça al seu lloc abans que s’acabi el temps' })} />

          <p className="text-center text-white/70 text-sm font-bold mb-4">{MAPAS[mapa].emoji} {tx(MAPAS[mapa].label, l)}</p>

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

          <button onClick={() => startGame(nivel)} disabled={!datos}
            className="w-full py-3.5 rounded-2xl bg-[#EDAE49] text-black font-black text-lg hover:bg-amber-400 transition-colors disabled:opacity-50">
            {tr({ es: '▶ Empezar', en: '▶ Start', ca: '▶ Començar' })}
          </button>
          <ComoSeJuega>
            <div className="space-y-2 text-white/70 text-sm">
              <p>{tr({ es: 'Hay cuatro mapas: las comarcas de Cataluña, las provincias y las comunidades de España y los estados de EE. UU.; al acabar la partida se pasa al siguiente. Abajo aparece una pieza con su forma real: arrástrala hasta su sitio en el mapa (o tócala y luego toca el mapa). Si encaja, se queda pintada; el mapa se va llenando a lo largo de la partida.', en: 'There are four maps: the US states, Spain’s provinces and regions, and the comarques of Catalonia; when the game ends you can move on to the next one. A piece with its real shape appears below the map: drag it into place (or tap it, then tap the map). If it fits, it stays coloured in, and the map fills up as you play.', ca: 'Hi ha quatre mapes: les comarques de Catalunya, les províncies i les comunitats d’Espanya i els estats dels EUA; en acabar la partida es passa al següent. A sota apareix una peça amb la seva forma real: arrossega-la fins al seu lloc del mapa (o toca-la i després toca el mapa). Si encaixa, es queda pintada; el mapa es va omplint al llarg de la partida.' })}</p>
              <p>{tr({ es: 'De vez en cuando toca pintar: todas las comarcas de una veguería, las provincias de una comunidad o las comunidades que limitan con Portugal. Toca las piezas que lo forman y pulsa Comprobar.', en: 'Every so often you have to colour a set: the provinces of a region, or the regions that border Portugal. Tap the pieces that make it up and press Check.', ca: 'De tant en tant toca pintar: totes les comarques d’una vegueria, les províncies d’una comunitat o les comunitats que limiten amb Portugal. Toca les peces que el formen i prem Comprovar.' })}</p>
              <p className="text-white/40 text-xs pt-1">⏱️ {PF.base}s · {tr({ es: `Acierto +10 y +${PF.porAcierto}s · Fallo −${PF.porFallo}s · el reloj se para mientras lees la corrección`, en: `Correct +10 and +${PF.porAcierto}s · Wrong −${PF.porFallo}s · the clock stops while you read the correction`, ca: `Encert +10 i +${PF.porAcierto}s · Error −${PF.porFallo}s · el rellotge s’atura mentre llegeixes la correcció` })}</p>
            </div>
          </ComoSeJuega>
        </div>
      </div>
    )
  }

  if (screen === 'end') {
    const pts = aciertos * 10
    const etiqueta = tx(MAPAS[mapa].label, l)
    const msg = tr({
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 8 ? 'Buen comienzo' : aciertos < 20 ? '¡Buen cartógrafo!' : '¡Te sabes el mapa!',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 8 ? 'Good start' : aciertos < 20 ? 'Great map-maker!' : 'You know the map!',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 8 ? 'Bon començament' : aciertos < 20 ? 'Bon cartògraf!' : 'Et saps el mapa!',
    })
    const shareText = tr({
      es: `He colocado ${aciertos} piezas del mapa (${etiqueta}) en Tuthor 🧩 — ¿puedes superarme? https://tuthor.es/juegos/puzle-mapa`,
      en: `I placed ${aciertos} map pieces (${etiqueta}) on Tuthor 🧩 — can you beat me? https://tuthor.es/en/juegos/puzle-mapa`,
      ca: `He col·locat ${aciertos} peces del mapa (${etiqueta}) a Tuthor 🧩 — em pots superar? https://tuthor.es/ca/juegos/puzle-mapa`,
    })
    const secondary = [
      { label: `${MAPAS[siguienteMapa(mapa, l)].emoji} ${tr({ es: 'Otro mapa', en: 'Another map', ca: 'Un altre mapa' })}: ${tx(MAPAS[siguienteMapa(mapa, l)].label, l)}`, onClick: otroMapa },
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="puzle-mapa" emoji="🧩" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
        stats={[{ label: tr({ es: 'piezas', en: 'pieces', ca: 'peces' }), value: aciertos, emoji: '✅' },
          ...(completos ? [{ label: tr({ es: 'mapas completos', en: 'maps completed', ca: 'mapes complets' }), value: completos, emoji: '🗺️' }] : []),
          { label: tr({ es: 'segundos', en: 'seconds', ca: 'segons' }), value: jugado, emoji: '⏱️' }]}
        shareText={shareText} user={user} lang={l}
        onPlayAgain={() => startGame(nivel)} secondaryActions={secondary} />
    )
  }

  if (!ronda || !datos) return null
  const isResult = ritmo.fase === 'acierto' || ritmo.fase === 'fallo'
  const total = datos.piezas.filter(p => esPieza(mapa, p)).length
  const hechas = Object.keys(colocadas).length

  return (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-3 sm:px-4 py-4">
      {head}
      <HudPartida niveles={DIFS} nivel={nivel} onCambiarNivel={startGame} puntos={aciertos * 10} racha={streak}
        restante={ritmo.restante} total={ritmo.total} fase={ritmo.fase} onTerminar={ritmo.terminar} />

      <div className="w-full max-w-[480px]">
        <p className="text-white/40 text-[11px] text-center mb-1">{tx(MAPAS[mapa].label, l)} · {hechas}/{total}{completos ? ` · 🗺️×${completos}` : ''}</p>
        <TableroMapa key={ronda.uid} mapa={mapa} datos={datos} nivel={nivel} ronda={ronda} colocadas={colocadas}
          revelado={isResult} resultado={resultado} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
