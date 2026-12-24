import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/placasMovimiento'
import PreguntaPlacas from '../components/placasMovimiento/PreguntaPlacas'
import GameEndScreen from '../components/GameEndScreen'
import SEOHead from '../components/SEOHead'
import { CabeceraJuego, NivelBarras, ComoSeJuega } from '../components/IntroJuego'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import { HudPartida, PanelRespuesta } from '../components/RitmoPartida'
import { useRitmoPartida } from '../lib/useRitmoPartida'
import { PERFILES } from '../lib/ritmoPartida'

// Ritmo de partida común (lib/ritmoPartida): el reloj se para al corregir,
// tras un fallo se sigue con «Seguir» y el bonus tiene tope por partida.
// Al acertar se espera más: el dibujo tarda 2,4 s en formarse (y hay «Seguir»).
const PF = { ...PERFILES.pasos, revelarOkMs: 5000 }

const DIFS = {
  facil:   { emoji: '💚', label: { es: 'Fácil', en: 'Easy', ca: 'Fàcil' },
             desc: { es: 'Clasifica bordes por sus flechas y monta el borde que forma un relieve', en: 'Sort boundaries by their arrows and build the boundary behind a landform', ca: 'Classifica vores per les fletxes i munta la vora que forma un relleu' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Además, toca la placa que se hunde y monta lugares reales: Andes, Himalaya, Japón…', en: 'Plus tap the plate that sinks and build real places: Andes, Himalayas, Japan…', ca: 'A més, toca la placa que s’enfonsa i munta llocs reals: Andes, Himàlaia, Japó…' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Monta el borde a partir de un lugar o de unos síntomas', en: 'Build the boundary from a place or from some clues', ca: 'Munta la vora a partir d’un lloc o d’uns símptomes' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[placas-movimiento] los niveles de la pantalla no coinciden con NIVELES')
}

export default function PlacasMovimiento() {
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

  const ritmo = useRitmoPartida(PF, {
    onSiguiente: () => next(nivelRef.current),
    onFin: ({ jugadoSeg }) => {
      setJugado(jugadoSeg)
      setScreen('end')
      const pts = aciertosRef.current * 10
      if (user) {
        saveActivity(user.uid, {
          type: 'juego', game: 'placas-movimiento', category: 'placas-tectonicas',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('placas-movimiento', { score: pts }),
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
    title: tr({ es: 'Placas en Movimiento — Juego de placas tectónicas y bordes de placa', en: 'Moving Plates — Plate tectonics and plate boundaries game', ca: 'Plaques en Moviment — Joc de plaques tectòniques i vores de placa' }),
    desc: tr({
      es: 'Un corte de la Tierra con dos placas y sus flechas: ¿borde convergente, divergente o transformante? ¿Se forma una dorsal, una fosa con volcanes, un arco de islas o una cordillera? Andes, Himalaya, Japón y San Andrés. Juego de geología gratis.',
      en: 'A cross-section of the Earth with two plates and their arrows: convergent, divergent or transform boundary? Does a ridge, a trench with volcanoes, an island arc or a mountain range form? Andes, Himalayas, Japan and San Andreas. Free geology game.',
      ca: 'Un tall de la Terra amb dues plaques i les seves fletxes: vora convergent, divergent o transformant? Es forma una dorsal, una fossa amb volcans, un arc d’illes o una serralada? Andes, Himàlaia, Japó i Sant Andreu. Joc de geologia gratis.',
    }),
    path: '/juegos/placas-movimiento',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="placas-movimiento"
            badge={tr({ es: 'Geología · Placas tectónicas', en: 'Geology · Plate tectonics', ca: 'Geologia · Plaques tectòniques' })}
            titulo={tr({ es: '🌋 Placas en Movimiento', en: '🌋 Moving Plates', ca: '🌋 Plaques en Moviment' })}
            sub={tr({ es: 'Mira hacia dónde se mueven las placas y descubre qué se forma', en: 'See which way the plates move and find out what forms', ca: 'Mira cap on es mouen les plaques i descobreix què s’hi forma' })} />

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
            className="w-full py-3.5 rounded-2xl bg-[#EDAE49] text-black font-black text-lg hover:bg-amber-300 transition-colors">
            {tr({ es: '▶ Empezar', en: '▶ Start', ca: '▶ Començar' })}
          </button>
          <ComoSeJuega>
            <div className="space-y-2 text-white/70 text-sm">
              <p>{tr({ es: 'Sale un corte de la Tierra: el manto abajo, dos placas encima (la oceánica, fina y bajo el mar; la continental, gruesa) y unas flechas que dicen hacia dónde se mueve cada una. Si se acercan, el borde es convergente; si se separan, divergente; si se deslizan de lado, transformante.', en: 'You see a cross-section of the Earth: the mantle below, two plates on top (oceanic, thin and under the sea; continental, thick) and arrows showing which way each one moves. If they move together the boundary is convergent; if they move apart, divergent; if they slide sideways, transform.', ca: 'Surt un tall de la Terra: el mantell a baix, dues plaques a sobre (l’oceànica, prima i sota el mar; la continental, gruixuda) i unes fletxes que diuen cap on es mou cadascuna. Si s’acosten, la vora és convergent; si se separen, divergent; si llisquen de costat, transformant.' })}</p>
              <p>{tr({ es: 'No hay opciones: pones cada borde en la caja de su tipo, montas el borde (tocas cada placa para hacerla oceánica o continental y eliges si se separan, chocan o se deslizan) o tocas la placa que se hunde. Al responder se dibuja lo que se forma de verdad: una dorsal, un valle de rift, una fosa con volcanes, un arco de islas, una cordillera plegada o una falla que parte una carretera. Y la explicación cuenta dónde pasa en el mundo real.', en: 'There are no options: you put each boundary in the box for its type, build the boundary (tap each plate to make it oceanic or continental and choose whether they move apart, collide or slide) or tap the plate that sinks. When you answer, what really forms is drawn: a ridge, a rift valley, a trench with volcanoes, an island arc, folded mountains or a fault that splits a road. The explanation tells you where it happens in the real world.', ca: 'No hi ha opcions: poses cada vora a la caixa del seu tipus, muntes la vora (toques cada placa per fer-la oceànica o continental i tries si se separen, xoquen o llisquen) o toques la placa que s’enfonsa. En respondre es dibuixa el que es forma de debò: una dorsal, una vall de rift, una fossa amb volcans, un arc d’illes, una serralada plegada o una falla que parteix una carretera. I l’explicació explica on passa al món real.' })}</p>
              <p>{tr({ es: 'La clave está en qué placas se encuentran: la oceánica es más densa y se hunde bajo la continental (subducción) y ahí salen volcanes; dos continentales no se hunden, chocan y levantan montañas altísimas casi sin volcanes.', en: 'The key is which plates meet: oceanic crust is denser and sinks under continental crust (subduction), and that is where volcanoes appear; two continental plates do not sink, they collide and push up huge mountains with almost no volcanoes.', ca: 'La clau és quines plaques es troben: l’oceànica és més densa i s’enfonsa sota la continental (subducció) i allà surten volcans; dues continentals no s’enfonsen, xoquen i aixequen muntanyes altíssimes gairebé sense volcans.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Tienes los pies en tierra firme!' : '¡Ni un terremoto te mueve! 🌋',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'You are on solid ground!' : 'Not even an earthquake shakes you! 🌋',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Tens els peus a terra ferma!' : 'Ni un terratrèmol et mou! 🌋',
    })
    const shareText = tr({
      es: `He acertado ${aciertos} bordes de placa en Placas en Movimiento de Tuthor 🌋 — ¿puedes superarme? https://tuthor.es/juegos/placas-movimiento`,
      en: `I got ${aciertos} plate boundaries right in Moving Plates on Tuthor 🌋 — can you beat me? https://tuthor.es/juegos/placas-movimiento`,
      ca: `He encertat ${aciertos} vores de placa a Plaques en Moviment de Tuthor 🌋 — em pots superar? https://tuthor.es/juegos/placas-movimiento`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="placas-movimiento" emoji="🌋" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaPlacas key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta conBoton fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
