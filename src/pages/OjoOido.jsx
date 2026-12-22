import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta, tiempoPartida, SEG_POR_ACIERTO } from '../lib/ojoOido'
import PreguntaOjoOido from '../components/ojoOido/PreguntaOjoOido'
import GameEndScreen from '../components/GameEndScreen'
import SEOHead from '../components/SEOHead'
import { CabeceraJuego, NivelBarras, ComoSeJuega } from '../components/IntroJuego'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import { HudPartida, PanelRespuesta } from '../components/RitmoPartida'
import { useRitmoPartida } from '../lib/useRitmoPartida'
import { PERFILES, textoTiempo } from '../lib/ritmoPartida'

// Tocar una parte es rápido; el recorrido, algo más: 120 s y +10 s por acierto.
// Ritmo de partida común (lib/ritmoPartida): el tiempo extra tiene tope, así que
// la partida se acaba siempre, y el reloj se para mientras se lee la corrección.
const PERFIL = Object.fromEntries(['facil', 'medio', 'dificil'].map(n =>
  [n, { ...PERFILES.rapido, base: tiempoPartida(n), porAcierto: SEG_POR_ACIERTO, revelarOkMs: 2400 }]))

const DIFS = {
  facil:   { emoji: '💚', label: { es: 'Fácil', en: 'Easy', ca: 'Fàcil' },
             desc: { es: 'Toca cada parte del ojo y del oído por su nombre', en: 'Tap each part of the eye and ear by its name', ca: 'Toca cada part de l’ull i de l’orella pel seu nom' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Encuentra la parte por lo que hace: enfocar, captar la luz, el equilibrio…', en: 'Find the part from what it does: focusing, detecting light, balance…', ca: 'Troba la part pel que fa: enfocar, captar la llum, l’equilibri…' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'El camino de la luz y del sonido, en orden, hasta el cerebro', en: 'The path of light and sound, in order, all the way to the brain', ca: 'El camí de la llum i del so, en ordre, fins al cervell' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[ojo-y-oido] los niveles de la pantalla no coinciden con NIVELES')
}

export default function OjoOido() {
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

  const aciertosRef = useRef(0)

  const next = useCallback(niv => {
    setRonda({ ...genRonda(niv), uid: Math.random() })
  }, [])

  const ritmo = useRitmoPartida(PERFIL.facil, {
    onSiguiente: () => next(nivel),
    onFin: ({ jugadoSeg }) => {
      setScreen('end')
      const pts = aciertosRef.current * 10
      if (user) {
        saveActivity(user.uid, {
          type: 'juego', game: 'ojo-y-oido', category: 'los-sentidos',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('ojo-y-oido', { score: pts }),
          userName: user.displayName, userPhoto: user.photoURL,
        }).catch(() => {})
      }
    },
  })
  const { empezar } = ritmo

  const startGame = useCallback((niv = 'facil') => {
    setNivel(niv); setScreen('playing')
    setAciertos(0); setStreak(0)
    aciertosRef.current = 0
    empezar(PERFIL[niv])
    next(niv)
  }, [next, empezar])

  function responder(r) {
    if (ritmo.fase !== 'jugando') return
    if (esCorrecta(ronda, r)) {
      aciertosRef.current += 1
      setAciertos(aciertosRef.current)
      setStreak(s => s + 1)
      ritmo.responder(true)
    } else {
      setStreak(0)
      ritmo.responder(false)
    }
  }

  const seo = {
    title: tr({ es: 'Ojo y Oído — Juego de los sentidos: partes del ojo y del oído', en: 'Eye and Ear — Senses game: parts of the eye and ear', ca: 'Ull i Orella — Joc dels sentits: parts de l’ull i de l’orella' }),
    desc: tr({
      es: 'Juego de los sentidos: toca las partes del ojo y del oído dibujados en corte, por su nombre o por su función, y sigue el camino de la luz y del sonido hasta que se convierten en señales para el cerebro. Primaria y ESO. Gratis.',
      en: 'Senses game: tap the parts of the eye and ear in cross-section, by name or by what they do, and follow the path of light and sound until they become signals for the brain. Free.',
      ca: 'Joc dels sentits: toca les parts de l’ull i de l’orella dibuixats en secció, pel nom o per la funció, i segueix el camí de la llum i del so fins que es converteixen en senyals per al cervell. Primària i ESO. Gratis.',
    }),
    path: '/juegos/ojo-y-oido',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="ojo-y-oido"
            badge={tr({ es: 'Biología · Los sentidos', en: 'Biology · The senses', ca: 'Biologia · Els sentits' })}
            titulo={tr({ es: '👂 Ojo y Oído', en: '👂 Eye and Ear', ca: '👂 Ull i Orella' })}
            sub={tr({ es: 'Las partes del ojo y del oído, y el camino de la luz y del sonido', en: 'The parts of the eye and ear, and the path of light and sound', ca: 'Les parts de l’ull i de l’orella, i el camí de la llum i del so' })} />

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
              <p>{tr({ es: 'Sale el ojo o el oído dibujado en corte, sin nombres. En fácil te decimos qué parte tocar; en medio, solo lo que hace (enfocar la imagen, captar la luz, el equilibrio…); en difícil, tienes que seguir el camino de la luz o del sonido tocando las partes en orden.', en: 'The eye or the ear appears in cross-section, without labels. On Easy we tell you which part to tap; on Medium, only what it does (focusing the image, detecting light, balance…); on Hard, you follow the path of light or sound by tapping the parts in order.', ca: 'Surt l’ull o l’orella dibuixat en secció, sense noms. En fàcil et diem quina part tocar; en mitjà, només el que fa (enfocar la imatge, captar la llum, l’equilibri…); en difícil, has de seguir el camí de la llum o del so tocant les parts en ordre.' })}</p>
              <p>{tr({ es: 'La luz entra por la córnea, pasa por la pupila y el cristalino y llega a la retina, que la convierte en señales nerviosas; el nervio óptico las lleva al cerebro. El sonido entra por el pabellón y el conducto, hace vibrar el tímpano y los huesecillos, y la cóclea convierte la vibración en señales nerviosas que el nervio auditivo lleva al cerebro.', en: 'Light enters through the cornea, passes through the pupil and the lens and reaches the retina, which turns it into nerve signals; the optic nerve carries them to the brain. Sound enters through the pinna and the ear canal, makes the eardrum and ossicles vibrate, and the cochlea turns the vibration into nerve signals that the auditory nerve carries to the brain.', ca: 'La llum entra per la còrnia, passa per la pupil·la i el cristal·lí i arriba a la retina, que la converteix en senyals nerviosos; el nervi òptic els porta al cervell. El so entra pel pavelló i el conducte, fa vibrar el timpà i els ossets, i la còclea converteix la vibració en senyals nerviosos que el nervi auditiu porta al cervell.' })}</p>
              <p className="text-white/40 text-xs pt-1">⏱️ {tr(textoTiempo(PERFIL[nivel]))} {tr({ es: '10 puntos por acierto.', en: '10 points per right answer.', ca: '10 punts per encert.' })}</p>
            </div>
          </ComoSeJuega>
        </div>
      </div>
    )
  }

  if (screen === 'end') {
    const pts = aciertos * 10
    const msg = tr({
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 4 ? 'Buen comienzo' : aciertos < 8 ? '¡Buen ojo (y buen oído)!' : '¡Experto en los sentidos!',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 4 ? 'Good start' : aciertos < 8 ? 'A good eye (and a good ear)!' : 'Senses expert!',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 4 ? 'Bon començament' : aciertos < 8 ? 'Bon ull (i bona orella)!' : 'Expert en els sentits!',
    })
    const shareText = tr({
      es: `He acertado ${aciertos} partes del ojo y del oído en Tuthor 👂 — ¿puedes superarme? https://tuthor.es/juegos/ojo-y-oido`,
      en: `I got ${aciertos} parts of the eye and ear right on Tuthor 👂 — can you beat me? https://tuthor.es/en/juegos/ojo-y-oido`,
      ca: `He encertat ${aciertos} parts de l’ull i de l’orella a Tuthor 👂 — em pots superar? https://tuthor.es/ca/juegos/ojo-y-oido`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="ojo-y-oido" emoji="👂" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
        stats={[{ label: tr({ es: 'aciertos', en: 'correct', ca: 'encerts' }), value: aciertos, emoji: '✅' }]}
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
        <PreguntaOjoOido key={ronda.uid} ronda={ronda} revelado={isResult} onResponder={responder} />
        {isResult && (
          <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
        )}
      </div>
    </div>
  )
}
