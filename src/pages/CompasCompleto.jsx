import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/compasCompleto'
import PreguntaCompas from '../components/compasCompleto/PreguntaCompas'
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
             desc: { es: 'Redonda, blanca, negra y corchea, y completar compases', en: 'Semibreve, minim, crotchet and quaver, and completing bars', ca: 'Rodona, blanca, negra i corxera, i completar compassos' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Con puntillos, silencios y el compás de 3/4', en: 'With dots, rests and 3/4 time', ca: 'Amb punts, silencis i el compàs de 3/4' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Descubre el compás sumando los tiempos', en: 'Work out the time signature by adding the beats', ca: 'Descobreix el compàs sumant els temps' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[compas-completo] los niveles de la pantalla no coinciden con NIVELES')
}

export default function CompasCompleto() {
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
          type: 'juego', game: 'compas-completo', category: 'ritmo',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('compas-completo', { score: pts }),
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
    title: tr({ es: 'Compás Completo — Juego de ritmo: figuras, silencios y compases', en: 'Full Bar — Rhythm game: note values, rests and time signatures', ca: 'Compàs Complet — Joc de ritme: figures, silencis i compassos' }),
    desc: tr({
      es: 'Redondas, blancas, negras, corcheas y semicorcheas en el pentagrama: cómo se llama cada figura, cuántos tiempos dura, qué falta para completar el compás y qué compás es. Juego de música gratis.',
      en: 'Semibreves, minims, crotchets, quavers and semiquavers on the staff: what each note is called, how many beats it lasts, what completes the bar and what the time signature is. Free music game.',
      ca: 'Rodones, blanques, negres, corxeres i semicorxeres al pentagrama: com es diu cada figura, quants temps dura, què falta per completar el compàs i quin compàs és. Joc de música gratis.',
    }),
    path: '/juegos/compas-completo',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="compas-completo"
            badge={tr({ es: 'Música · Ritmo', en: 'Music · Rhythm', ca: 'Música · Ritme' })}
            titulo={tr({ es: '🥁 Compás Completo', en: '🥁 Full Bar', ca: '🥁 Compàs Complet' })}
            sub={tr({ es: 'Cada figura vale unos tiempos: ¿qué falta para llenar el compás?', en: 'Every note is worth some beats: what fills the bar?', ca: 'Cada figura val uns temps: què falta per omplir el compàs?' })} />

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
              <p>{tr({ es: 'No hay opciones. Unas rondas son tres figuras dibujadas: toca una y después su nombre. Otras, una figura y una regla de cuatro tiempos: toca dónde acaba, con la negra como un tiempo (la redonda vale 4, la blanca 2, la corchea ½ y la semicorchea ¼; el puntillo suma la mitad).', en: 'There are no options. Some rounds show three notes: tap one and then its name. Others show a note and a four-beat ruler: tap where it ends, with the crotchet as one beat (semibreve 4, minim 2, quaver ½, semiquaver ¼; a dot adds half).', ca: 'No hi ha opcions. Unes rondes són tres figures dibuixades: toca’n una i després el seu nom. Altres, una figura i un regle de quatre temps: toca on acaba, amb la negra com un temps (la rodona val 4, la blanca 2, la corxera ½ i la semicorxera ¼; el punt suma la meitat).' })}</p>
              <p>{tr({ es: 'En los compases con hueco, rellénalo con figuras de la paleta hasta que el compás sume justo (vale cualquier combinación que sume lo que falta). Y con la cifra a la vista, toca dónde va la barra que separa dos compases.', en: 'In bars with a gap, fill it with notes from the palette until the bar adds up exactly (any combination that adds up to what is missing counts). And with the time signature shown, tap where the bar line between two bars goes.', ca: 'Als compassos amb buit, omple’l amb figures de la paleta fins que el compàs sumi just (val qualsevol combinació que sumi el que falta). I amb la xifra a la vista, toca on va la barra que separa dos compassos.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 5 ? 'Buen comienzo' : aciertos < 10 ? '¡Llevas el ritmo!' : '¡Director de orquesta! 🥁',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 5 ? 'Good start' : aciertos < 10 ? 'You’ve got rhythm!' : 'Conductor! 🥁',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 5 ? 'Bon començament' : aciertos < 10 ? 'Portes el ritme!' : 'Director d’orquestra! 🥁',
    })
    const shareText = tr({
      es: `He completado ${aciertos} compases en Compás Completo de Tuthor 🥁 — ¿puedes superarme? https://tuthor.es/juegos/compas-completo`,
      en: `I completed ${aciertos} bars in Full Bar on Tuthor 🥁 — can you beat me? https://tuthor.es/juegos/compas-completo`,
      ca: `He completat ${aciertos} compassos a Compàs Complet de Tuthor 🥁 — em pots superar? https://tuthor.es/juegos/compas-completo`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="compas-completo" emoji="🥁" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaCompas key={ronda.id} ronda={ronda} revelado={isResult} elegida={elegida} onResponder={responder} />
        <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
      </div>
    </div>
  )
}
