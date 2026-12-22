import { useState, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { NIVELES, genRonda, esCorrecta } from '../lib/cuantoCabe'
import PreguntaCuantoCabe from '../components/cuantoCabe/PreguntaCuantoCabe'
import GameEndScreen from '../components/GameEndScreen'
import SEOHead from '../components/SEOHead'
import { CabeceraJuego, NivelBarras, ComoSeJuega } from '../components/IntroJuego'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import { HudPartida, PanelRespuesta } from '../components/RitmoPartida'
import { useRitmoPartida } from '../lib/useRitmoPartida'
import { PERFILES, textoTiempo } from '../lib/ritmoPartida'

// Estas cuentas se hacen en papel: contar cubitos es rápido; un cono o el
// área de un cilindro, casi un minuto. El reloj da para pensar, no para correr
// (y se para mientras se lee la corrección).
// Ritmo de partida común (lib/ritmoPartida): el tiempo extra tiene tope, así que
// la partida se acaba siempre, y el reloj se para mientras se lee la corrección.
const PERFIL = {
  facil: { ...PERFILES.largo, base: 150, porAcierto: 10, bonusMax: 60, revelarOkMs: 8000 },
  medio: { ...PERFILES.largo, base: 240, porAcierto: 30, bonusMax: 60, revelarOkMs: 8000 },
  dificil: { ...PERFILES.largo, base: 300, porAcierto: 40, bonusMax: 60, revelarOkMs: 8000 },
}

const DIFS = {
  facil:   { emoji: '💚', label: { es: 'Fácil', en: 'Easy', ca: 'Fàcil' },
             desc: { es: 'Cajas de cubitos: cuéntalos (largo × ancho × alto)', en: 'Boxes of cubes: count them (length × width × height)', ca: 'Caixes de cubets: compta’ls (llarg × ample × alt)' } },
  medio:   { emoji: '💛', label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
             desc: { es: 'Volumen de prismas, cilindros, pirámides y conos', en: 'Volume of prisms, cylinders, pyramids and cones', ca: 'Volum de prismes, cilindres, piràmides i cons' } },
  dificil: { emoji: '🔴', label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
             desc: { es: 'Áreas totales, la esfera y el área lateral del cono', en: 'Total surface areas, the sphere and the curved surface of a cone', ca: 'Àrees totals, l’esfera i l’àrea lateral del con' } },
}
if (import.meta.env.DEV && Object.keys(DIFS).join() !== Object.keys(NIVELES).join()) {
  console.warn('[cuanto-cabe] los niveles de la pantalla no coinciden con NIVELES')
}

export default function CuantoCabe() {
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
          type: 'juego', game: 'cuanto-cabe', category: 'cuerpos-geometricos',
          score: pts, timeSpent: jugadoSeg,
          coinsEarned: computeCoins('cuanto-cabe', { score: pts }),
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
    title: tr({ es: '¿Cuánto Cabe? — Juego de volumen y área de cuerpos geométricos', en: 'How Much Fits? — Volume and surface area game', ca: 'Quant Hi Cap? — Joc de volum i àrea de cossos geomètrics' }),
    desc: tr({
      es: 'Juego de cuerpos geométricos: calcula el volumen y el área de prismas, cilindros, pirámides, conos y esferas dibujados con sus medidas, empezando por contar cubitos. Primaria y ESO. Gratis.',
      en: 'Solid shapes game: work out the volume and surface area of prisms, cylinders, pyramids, cones and spheres drawn with their measurements, starting by counting cubes. Free.',
      ca: 'Joc de cossos geomètrics: calcula el volum i l’àrea de prismes, cilindres, piràmides, cons i esferes dibuixats amb les mesures, començant per comptar cubets. Primària i ESO. Gratis.',
    }),
    path: '/juegos/cuanto-cabe',
  }
  const head = <SEOHead title={seo.title} description={seo.desc} path={seo.path} />

  // Desde la cuadrícula de juegos se entra jugando (ver lib/arranqueDirecto)
  useArranqueDirecto(startGame)

  if (screen === 'intro') {
    return (
      <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
        {head}
        <div className="max-w-md w-full">
          <CabeceraJuego slug="cuanto-cabe"
            badge={tr({ es: 'Matemáticas · Cuerpos geométricos', en: 'Maths · Solid shapes', ca: 'Matemàtiques · Cossos geomètrics' })}
            titulo={tr({ es: '📦 ¿Cuánto Cabe?', en: '📦 How Much Fits?', ca: '📦 Quant Hi Cap?' })}
            sub={tr({ es: 'Volumen y área de los cuerpos geométricos', en: 'Volume and surface area of solid shapes', ca: 'Volum i àrea dels cossos geomètrics' })} />

          <p className="text-white/40 text-xs uppercase tracking-widest text-center mb-2">{tr({ es: 'Elige nivel', en: 'Choose a level', ca: 'Tria nivell' })}</p>
          <div className="flex flex-wrap justify-center gap-1.5 p-1 bg-white/5 border border-white/10 rounded-xl mb-2">
            {Object.entries(DIFS).map(([id, d], i) => (
              <button key={id} onClick={() => setNivel(id)}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${nivel === id ? 'bg-white/15 text-white shadow-sm' : 'text-white/40 hover:text-white/70'}`}>
                <NivelBarras clave={id} i={i} />{tr(d.label)}
              </button>
            ))}
          </div>
          <p className="text-white/40 text-xs text-center mb-3">{tr(DIFS[nivel].desc)}</p>
          <p className="text-amber-200/90 text-sm text-center font-semibold rounded-xl border border-amber-300/20 bg-amber-300/5 px-3 py-2 mb-5">✏️ {tr({ es: 'Ten a mano papel y lápiz: estas cuentas se hacen mejor escritas. El reloj da tiempo de sobra.', en: 'Keep a pen and paper handy: these calculations are easier written down. The timer gives you plenty of time.', ca: 'Tingues a mà paper i llapis: aquests càlculs es fan millor per escrit. El rellotge dona temps de sobres.' })}</p>

          <button onClick={() => startGame(nivel)}
            className="w-full py-3.5 rounded-2xl bg-[#EDAE49] text-black font-black text-lg hover:bg-amber-300 transition-colors">
            {tr({ es: '▶ Empezar', en: '▶ Start', ca: '▶ Començar' })}
          </button>
          <ComoSeJuega>
            <div className="space-y-2 text-white/70 text-sm">
              <p>{tr({ es: 'Sale un cuerpo dibujado con sus medidas y tienes que calcular su volumen o su área y escribirlo con el teclado. En fácil son cajas hechas de cubitos: el volumen es cuántos caben (largo × ancho × alto). En medio, prismas, cilindros, pirámides y conos; en difícil, áreas totales y la esfera.', en: 'A solid appears with its measurements and you work out its volume or surface area and type it in. On Easy they are boxes made of cubes: the volume is how many fit (length × width × height). On Medium, prisms, cylinders, pyramids and cones; on Hard, total surface areas and the sphere.', ca: 'Surt un cos dibuixat amb les mesures i n’has de calcular el volum o l’àrea i escriure-ho amb el teclat. En fàcil són caixes fetes de cubets: el volum és quants n’hi caben (llarg × ample × alt). En mitjà, prismes, cilindres, piràmides i cons; en difícil, àrees totals i l’esfera.' })}</p>
              <p>{tr({ es: 'Fórmulas: prisma V = área de la base × h; cilindro V = π·r²·h; pirámide y cono, un tercio del prisma y del cilindro; esfera V = 4/3·π·r³. Con π vale 3,14 o el de la calculadora: redondea a las unidades.', en: 'Formulas: prism V = base area × h; cylinder V = π·r²·h; pyramid and cone, one third of the prism and cylinder; sphere V = 4/3·π·r³. For π, 3.14 or your calculator’s value is fine: round to the nearest whole number.', ca: 'Fórmules: prisma V = àrea de la base × h; cilindre V = π·r²·h; piràmide i con, un terç del prisma i del cilindre; esfera V = 4/3·π·r³. Amb π val 3,14 o el de la calculadora: arrodoneix a les unitats.' })}</p>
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
      es: aciertos === 0 ? '¡Sigue practicando!' : aciertos < 4 ? 'Buen comienzo' : aciertos < 8 ? '¡Buen ojo para el espacio!' : '¡Maestro de los volúmenes!',
      en: aciertos === 0 ? 'Keep practising!' : aciertos < 4 ? 'Good start' : aciertos < 8 ? 'Great spatial sense!' : 'Master of volumes!',
      ca: aciertos === 0 ? 'Segueix practicant!' : aciertos < 4 ? 'Bon començament' : aciertos < 8 ? 'Bon ull per a l’espai!' : 'Mestre dels volums!',
    })
    const shareText = tr({
      es: `He calculado ${aciertos} volúmenes y áreas en ¿Cuánto Cabe? de Tuthor 📦 — ¿puedes superarme? https://tuthor.es/juegos/cuanto-cabe`,
      en: `I worked out ${aciertos} volumes and areas in How Much Fits? on Tuthor 📦 — can you beat me? https://tuthor.es/en/juegos/cuanto-cabe`,
      ca: `He calculat ${aciertos} volums i àrees a Quant Hi Cap? de Tuthor 📦 — em pots superar? https://tuthor.es/ca/juegos/cuanto-cabe`,
    })
    const secondary = [
      { label: tr({ es: 'Cambiar nivel', en: 'Change level', ca: 'Canviar nivell' }), onClick: () => setScreen('intro') },
      ...(backPath ? [{ label: tr({ es: '← Volver', en: '← Back', ca: '← Tornar' }), onClick: () => navigate(localPath(backPath)) }] : []),
    ]
    return (
      <GameEndScreen game="cuanto-cabe" emoji="📦" title={tr({ es: 'Tiempo', en: "Time's up", ca: 'Temps' })} score={pts} message={msg}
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
        <PreguntaCuantoCabe key={ronda.uid} ronda={ronda} revelado={isResult} onResponder={responder} />
        {!isResult && <p className="text-center text-white/35 text-xs mt-2">✏️ {tr({ es: 'Haz la cuenta en papel y escribe el resultado', en: 'Work it out on paper, then type the answer', ca: 'Fes el càlcul en paper i escriu el resultat' })}</p>}
        {isResult && (
          <PanelRespuesta conBoton fase={ritmo.fase} delta={ritmo.delta} racha={streak} onSeguir={ritmo.seguir} />
        )}
      </div>
    </div>
  )
}
