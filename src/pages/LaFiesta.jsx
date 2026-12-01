import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/laFiesta'
import PreguntaFiesta from '../components/laFiesta/PreguntaFiesta'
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
             desc: { es: 'Recetas para el doble o el triple, la compra y directa o inversa', en: 'Recipes for twice or three times as many, the shopping, and direct or inverse', ca: 'Receptes per al doble o el triple, la compra i directa o inversa' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Cualquier número de invitados, tablas y proporcionalidad inversa', en: 'Any number of guests, tables and inverse proportion', ca: 'Qualsevol nombre de convidats, taules i proporcionalitat inversa' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Tablas inversas y repartir el premio de la rifa', en: 'Inverse tables and sharing out the raffle prize', ca: 'Taules inverses i repartir el premi de la rifa' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[la-fiesta] los niveles de la pantalla no coinciden con NIVELES')
}

export default function LaFiesta() {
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
  const [jugado, setJugado] = useState(0)
  const nivelRef = useRef('facil')

  const aciertosRef = useRef(0)

  // No repetir el tipo de ronda dos veces seguidas (fuera del setState)
  const tipoRef = useRef(null)
  const next = useCallback(niv => {
    const r = genRonda(niv, { evitar: tipoRef.current })
    tipoRef.current = r.tipo
    setRonda({ ...r, uid: Math.random() })
  }, [])

  const ritmo = useRitmoPartida(PERFIL, {
    onSiguiente: () => next(nivelRef.current),
    onFin: ({ jugadoSeg }) => {
      setJugado(jugadoSeg)
      setScreen('end')
      const pts = aciertosRef.current * 10
      if (user) {
        saveActivity(user.uid, {
          type: 'juego', game: 'la-fiesta', category: 'proporcionalidad',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('la-fiesta', { score: pts }),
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

  const [elegida, setElegida] = useState(null)
  function responder(r) {
    if (ritmo.fase !== 'jugando' || !ronda) return
    setElegida(r)
    const bien = esCorrecta(ronda, r)
    if (bien) { aciertosRef.current += 1; setAciertos(aciertosRef.current); setStreak(s => s + 1) } else setStreak(0)
    ritmo.responder(bien)
  }

  const seo = {
    title: tr({ es: 'La Fiesta — Juego de proporcionalidad directa e inversa', en: 'Party Planner — Direct and inverse proportion game', ca: 'La Festa — Joc de proporcionalitat directa i inversa' }),
    desc: tr({
      es: 'Juego de proporcionalidad directa e inversa preparando una fiesta: adapta la receta a los invitados, haz la compra con el dinero justo, completa tablas, reparte el premio de la rifa y distingue directa, inversa o ninguna. Regla de tres para 1.º y 2.º de ESO. Gratis.',
      en: 'Direct and inverse proportion game set at a party: scale the recipe for the guests, shop with the exact money, complete tables, share out the raffle prize and tell direct, inverse or neither apart. Free.',
      ca: 'Joc de proporcionalitat directa i inversa preparant una festa: adapta la recepta als convidats, fes la compra amb els diners justos, completa taules, reparteix el premi de la rifa i distingeix directa, inversa o cap. Regla de tres per a 1r i 2n d’ESO. Gratis.',
    }),
    path: '/juegos/la-fiesta',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="la-fiesta"
            badge={tr({ es: 'Matemáticas · Proporcionalidad', en: 'Maths · Proportion', ca: 'Matemàtiques · Proporcionalitat' })}
            titulo={tr({ es: '🎉 La Fiesta', en: '🎉 Party Planner', ca: '🎉 La Festa' })}
            sub={tr({ es: 'Más invitados, más pizza… ¿o menos trozos para cada uno?', en: 'More guests, more pizza… or fewer slices each?', ca: 'Més convidats, més pizza… o menys talls per a cadascú?' })} />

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
              <p>{tr({ es: 'Preparas una fiesta de cumpleaños. Llena el bol con bolsitas para que la receta llegue a todos, mete en el carro lo que puedes comprar con el dinero justo, completa tablas, manda cada situación a su caja y reparte el premio de la rifa en las huchas.', en: 'You are planning a birthday party. Fill the bowl with bags so the recipe feeds everyone, put in the trolley what you can buy with the exact money, complete tables, send each situation to its box and share out the raffle prize into the piggy banks.', ca: 'Prepares una festa d’aniversari. Omple el bol amb bossetes perquè la recepta arribi a tothom, posa al carro el que pots comprar amb els diners justos, completa taules, envia cada situació a la seva capsa i reparteix el premi de la rifa a les guardioles.' })}</p>
              <p>{tr({ es: 'Directa: si una cantidad se duplica, la otra también (invitados y pizza). Inversa: si una se duplica, la otra se reduce a la mitad (amigos inflando globos y minutos que tardan). El truco casi siempre es reducir a la unidad: cuánto para una persona, cuánto cuesta uno.', en: 'Direct: if one quantity doubles, so does the other (guests and pizza). Inverse: if one doubles, the other halves (friends blowing up balloons and the minutes it takes). The trick is almost always to work out one: how much for one person, how much one costs.', ca: 'Directa: si una quantitat es duplica, l’altra també (convidats i pizza). Inversa: si una es duplica, l’altra es redueix a la meitat (amics inflant globus i minuts que hi triguen). El truc gairebé sempre és reduir a la unitat: quant per a una persona, quant costa un.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 4 ? 'Buen comienzo' : aciertos < 8 ? '¡La fiesta va tomando forma!' : '¡Organizas fiestas como nadie!',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 4 ? 'Good start' : aciertos < 8 ? 'The party is taking shape!' : 'Party planner extraordinaire!',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 4 ? 'Bon començament' : aciertos < 8 ? 'La festa va agafant forma!' : 'Organitzes festes com ningú!',
    })
    const shareText = tr({
      es: `He preparado la fiesta con ${aciertos} aciertos en Tuthor 🎉 — ¿puedes superarme? https://tuthor.es/juegos/la-fiesta`,
      en: `I planned the party with ${aciertos} right answers on Tuthor 🎉 — can you beat me? https://tuthor.es/en/juegos/la-fiesta`,
      ca: `He preparat la festa amb ${aciertos} encerts a Tuthor 🎉 — em pots superar? https://tuthor.es/ca/juegos/la-fiesta`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="la-fiesta" emoji="🎉" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaFiesta key={ronda.uid} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
