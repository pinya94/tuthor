import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/senalASenal'
import PreguntaSenal from '../components/senalASenal/PreguntaSenal'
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
             desc: { es: 'Cuatro formas con su tipo escrito y tres dibujos', en: 'Four shapes with their type written and three symbols', ca: 'Quatre formes amb el tipus escrit i tres dibuixos' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Sin pistas, y con parar y estacionar', en: 'No hints, and with no stopping and no parking', ca: 'Sense pistes, i amb parar i estacionar' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Todas las formas, STOP y ceda el paso incluidos', en: 'Every shape, STOP and give way included', ca: 'Totes les formes, STOP i cediu el pas inclosos' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[senal-a-senal] los niveles de la pantalla no coinciden con NIVELES')
}

export default function SenalASenal() {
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
          type: 'juego', game: 'senal-a-senal', category: 'seguridad-vial',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('senal-a-senal', { score: pts }),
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
    title: tr({ es: 'Señal a Señal — Juego de señales de tráfico y seguridad vial', en: 'Sign by Sign — Road signs and road safety game', ca: 'Senyal a Senyal — Joc de senyals de trànsit i seguretat viària' }),
    desc: tr({
      es: 'Monta señales de tráfico eligiendo su forma y su dibujo, y clasifícalas por tipo: peligro, prohibición, obligación, indicación y prioridad. Juego de seguridad vial gratis para Primaria y ESO.',
      en: 'Build road signs by choosing their shape and symbol, and sort them by type: warning, prohibition, mandatory, information and priority. Free road safety game.',
      ca: 'Munta senyals de trànsit triant la forma i el dibuix, i classifica’ls per tipus: perill, prohibició, obligació, indicació i prioritat. Joc de seguretat viària gratis.',
    }),
    path: '/juegos/senal-a-senal',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="senal-a-senal"
            badge={tr({ es: 'Vida práctica · Seguridad vial', en: 'Life skills · Road safety', ca: 'Vida pràctica · Seguretat viària' })}
            titulo={tr({ es: '🚸 Señal a Señal', en: '🚸 Sign by Sign', ca: '🚸 Senyal a Senyal' })}
            sub={tr({ es: 'La forma y el color ya te dicen la mitad', en: 'Shape and colour already tell you half the story', ca: 'La forma i el color ja et diuen la meitat' })} />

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
              <p>{tr({ es: 'Te dicen lo que significa una señal («Prohibido el paso a bicicletas») y tienes que montarla: elige la forma y el dibujo y mira cómo queda. La forma y el color lo dicen casi todo: triángulo rojo, peligro; círculo rojo, prohibición; círculo azul, obligación; cuadrado azul, indicación. La misma bici sirve para tres señales distintas.', en: 'You are told what a sign means (“No cycling”) and you build it: choose the shape and the symbol and see how it looks. Shape and colour say almost everything: red triangle, warning; red circle, prohibition; blue circle, mandatory; blue square, information. The same bike makes three different signs.', ca: 'Et diuen què vol dir un senyal («Prohibit el pas a bicicletes») i l’has de muntar: tria la forma i el dibuix i mira com queda. La forma i el color ho diuen gairebé tot: triangle vermell, perill; cercle vermell, prohibició; cercle blau, obligació; quadrat blau, indicació. La mateixa bici serveix per a tres senyals diferents.' })}</p>
              <p>{tr({ es: 'Otras rondas son de clasificar: toca una señal y luego su tipo, hasta colocar las cuatro.', en: 'Other rounds are for sorting: tap a sign and then its type, until all four are placed.', ca: 'Altres rondes són de classificar: toca un senyal i després el seu tipus, fins a col·locar-ne els quatre.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Vas muy seguro!' : '¡Agente de tráfico! 🚸',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'Very safe!' : 'Traffic officer! 🚸',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Vas molt segur!' : 'Agent de trànsit! 🚸',
    })
    const shareText = tr({
      es: `He acertado ${aciertos} señales en Señal a Señal de Tuthor 🚸 — ¿puedes superarme? https://tuthor.es/juegos/senal-a-senal`,
      en: `I got ${aciertos} road signs right in Sign by Sign on Tuthor 🚸 — can you beat me? https://tuthor.es/juegos/senal-a-senal`,
      ca: `He encertat ${aciertos} senyals a Senyal a Senyal de Tuthor 🚸 — em pots superar? https://tuthor.es/juegos/senal-a-senal`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="senal-a-senal" emoji="🚸" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaSenal key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
