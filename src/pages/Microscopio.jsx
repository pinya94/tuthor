import { useState, useRef, useEffect, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { CELULAS } from '../data/organulos'
import { genRound, esCorrecta, enunciado } from '../lib/microscopio'
import { nuevaRonda } from '../lib/preparaciones'
import CelulaSVG, { OrganuloIcono, aspectoCelula } from '../components/CelulaSVG'
import GameEndScreen from '../components/GameEndScreen'
import SEOHead from '../components/SEOHead'
import { CabeceraJuego, ComoSeJuega, NivelBarras } from '../components/IntroJuego'
import { Racha } from '../components/Iconos'
import SelectorNivel from '../components/SelectorNivel'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import { NIVELES_HUD } from '../lib/nivelPartida'

const GAME_TIME = 20
const WRONG_TIME = 5
const CORRECT_TIME = 3
const REVEAL_MS = 3000
const MEMORIA = 5

const C = {
  badge:   { es: 'Biología · La célula', en: 'Biology · The cell', ca: 'Biologia · La cèl·lula' },
  title:   { es: '🔬 Bajo el Microscopio', en: '🔬 Under the Microscope', ca: '🔬 Sota el Microscopi' },
  sub:     { es: 'Toca el orgánulo que se te pide', en: 'Tap the organelle you are asked for', ca: 'Toca l\'orgànul que se\'t demana' },
  queEs:   { es: '¿De qué va?', en: 'What is it about?', ca: 'De què va?' },
  q1:      { es: 'Aparece una célula dibujada —a veces animal, a veces vegetal— y tienes que tocar la parte que se te pide.', en: 'A drawn cell appears — sometimes animal, sometimes plant — and you tap the part you are asked for.', ca: 'Apareix una cèl·lula dibuixada —a vegades animal, a vegades vegetal— i has de tocar la part que se\'t demana.' },
  q2:      { es: 'Unas veces te dicen el nombre y otras solo lo que hace, que es como se pregunta en un examen.', en: 'Sometimes you get the name, sometimes only what it does — which is how an exam asks.', ca: 'De vegades et diuen el nom i d\'altres només què fa, que és com es pregunta en un examen.' },
  q3:      { es: 'Fíjate en qué célula te ha tocado: los cloroplastos y la pared solo están en la vegetal, y los centriolos solo en la animal.', en: 'Watch which cell you got: chloroplasts and the wall are only in the plant one, centrioles only in the animal one.', ca: 'Fixa\'t en quina cèl·lula t\'ha tocat: els cloroplasts i la paret només són a la vegetal.' },
  q4:      { es: 'O cambia a preparaciones reales: fotos de verdad al microscopio —un piojo, polen, diatomeas, el ojo de una mosca, un pelo tuyo, un copo de nieve— con una zona señalada que tienes que identificar.', en: 'Or switch to real slides: actual microscope photos —a louse, pollen, diatoms, a fly\'s eye, one of your hairs, a snowflake— with one area circled for you to identify.', ca: 'O canvia a preparacions reals: fotos de veritat al microscopi —un poll, pol·len, diatomees, l\'ull d\'una mosca, un pèl teu, un floc de neu— amb una zona marcada que has d\'identificar.' },
  how:     { es: 'Cómo funciona', en: 'How it works', ca: 'Com funciona' },
  ptsVal:  { es: 'Acierto +1 y +3s · Fallo −5s', en: 'Correct +1 and +3s · Wrong −5s', ca: 'Encert +1 i +3s · Error −5s' },
  start:   { es: '▶ Empezar', en: '▶ Start', ca: '▶ Començar' },
  fuente:  { es: '¿Qué quieres mirar?', en: 'What do you want to look at?', ca: 'Què vols mirar?' },
  fCelula: { es: '🧫 Célula dibujada', en: '🧫 Drawn cell', ca: '🧫 Cèl·lula dibuixada' },
  fPrep:   { es: '📷 Preparaciones reales', en: '📷 Real slides', ca: '📷 Preparacions reals' },
  quEs:    { es: '¿Qué es lo señalado?', en: 'What is circled?', ca: 'Què és el que està marcat?' },
  buscar:  { es: 'Toca', en: 'Tap', ca: 'Toca' },
  elQue:   { es: 'Toca el que…', en: 'Tap the one that…', ca: 'Toca el que…' },
  end:     { es: 'Tiempo', en: "Time's up", ca: 'Temps' },
  hits:    { es: 'aciertos', en: 'correct', ca: 'encerts' },
  hit:     { es: 'acierto', en: 'correct', ca: 'encert' },
  realLbl: { es: 'Preparación real', en: 'Real slide', ca: 'Preparació real' },
  era:     { es: 'Era', en: 'It was', ca: 'Era' },
  back:    { es: '← Volver', en: '← Back', ca: '← Tornar' },
  otroModo:{ es: 'Cambiar de modo', en: 'Change mode', ca: 'Canviar de mode' },
}
const T = (k, l) => C[k]?.[l] ?? C[k]?.es ?? k

// Solo en desarrollo: ?depurar-celula pinta las zonas táctiles encima del dibujo
const DEPURAR = import.meta.env.DEV && typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('depurar-celula')

// Niveles de la célula dibujada (las preparaciones reales no tienen). Una
// sola mecánica; cambia la ayuda del enunciado:
//   facil   → el nombre y, al lado, el dibujo del orgánulo («así se ve»)
//   medio   → solo el nombre
//   dificil → mezclado: unas veces el nombre y otras solo lo que hace
const NIVELES = {
  facil:   { modo: 'nombre', icono: true,  label: { es: 'Fácil', en: 'Easy', ca: 'Fàcil' }, desc: { es: 'Te enseñamos cómo es cada orgánulo', en: 'We show you what each organelle looks like', ca: 'T’ensenyem com és cada orgànul' } },
  medio:   { modo: 'nombre', icono: false, label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' }, desc: { es: 'Solo el nombre: tienes que reconocerlo', en: 'Just the name: you have to recognise it', ca: 'Només el nom: l’has de reconèixer' } },
  dificil: { modo: 'mixto',  icono: false, label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' }, desc: { es: 'Unas veces el nombre, otras lo que hace', en: 'Sometimes the name, sometimes what it does', ca: 'De vegades el nom, d’altres el que fa' } },
}

function IntroScreen({ onStart, l }) {
  // 'celula' = la célula dibujada de siempre (se PULSA el orgánulo, cada uno
  // es una forma del SVG). 'prep' = fotos reales con una zona ya señalada, y
  // se IDENTIFICA entre opciones: sobre una foto no hay formas que pulsar.
  const [fuente, setFuente] = useState('celula')
  const [nivel, setNivel] = useState('facil')
  return (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-4 py-8">
      <div className="max-w-md w-full">
        <CabeceraJuego slug="microscopio" badge={T('badge', l)} titulo={T('title', l)} sub={T('sub', l)} />


        <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-2">{T('fuente', l)}</p>
        <div className="grid grid-cols-2 gap-1.5 mb-4">
          {[{ id: 'celula', txt: T('fCelula', l) }, { id: 'prep', txt: T('fPrep', l) }].map(f => (
            <button key={f.id} onClick={() => setFuente(f.id)}
              className={`px-2 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all border ${
                fuente === f.id ? 'bg-white/15 border-white/20 text-white' : 'bg-white/5 border-white/10 text-white/40 hover:text-white/70'}`}>
              {f.txt}
            </button>
          ))}
        </div>

        {fuente === 'celula' && (
          <>
            <div className="flex justify-center gap-1.5 p-1 bg-white/5 border border-white/10 rounded-xl mb-2 mx-auto w-fit">
              {Object.entries(NIVELES).map(([id, n], i) => (
                <button key={id} onClick={() => setNivel(id)}
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition-all ${nivel === id ? 'bg-white/15 text-white shadow-sm' : 'text-white/40 hover:text-white/70'}`}>
                  <NivelBarras clave={id} i={i} />{n.label[l] ?? n.label.es}
                </button>
              ))}
            </div>
            <p className="text-white/45 text-xs text-center mb-2">{NIVELES[nivel].desc[l] ?? NIVELES[nivel].desc.es}</p>
          </>
        )}
        <p className="text-white/40 text-xs text-center mb-5">⏱️ {GAME_TIME}s · {T('ptsVal', l)}</p>

        <button onClick={() => onStart(fuente, nivel)}
          className="w-full py-3.5 rounded-2xl bg-[#EDAE49] text-black font-black text-lg hover:bg-amber-400 transition-colors">
          {T('start', l)}
        </button>
        <ComoSeJuega>
          <div className="space-y-2 text-white/70 text-sm"><p>{T('q1', l)}</p>
          <p>{T('q2', l)}</p>
          <p>{T('q3', l)}</p>
          <p>{T('q4', l)}</p></div>
        </ComoSeJuega>
      </div>
    </div>
  )
}

export default function Microscopio() {
  const { lang, localPath } = useLang()
  const { user } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const l = lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es'

  const backPath = location.state?.backPath

  const [screen, setScreen] = useState('intro')
  // Siempre mezclado: preguntar unas veces por el nombre y otras por la
  // función es lo que hace un examen, y elegirlo de antemano quitaba la mitad
  // de la gracia. Antes era un selector de tres botones en la pantalla de
  // inicio; sobraba.
  const [nivel, setNivel] = useState('facil')
  const MODO = NIVELES[nivel].modo
  const [fuente, setFuente] = useState('celula')
  const [timeLeft, setTimeLeft] = useState(GAME_TIME)
  const [correctCount, setCorrectCount] = useState(0)
  const [streak, setStreak] = useState(0)
  const [round, setRound] = useState(null)
  const [elegido, setElegido] = useState(null)
  const [phase, setPhase] = useState('choose')

  const timerRef = useRef(null)
  const nextRef = useRef(null)
  const vistosRef = useRef([])
  const correctRef = useRef(0)
  useEffect(() => { correctRef.current = correctCount }, [correctCount])

  const next = useCallback((m, f) => {
    // Dos generadores, una sola pantalla: la ronda de preparación se
    // reconoce por traer `preparacion`. La memoria de vistos evita repetir
    // lo mismo seguido en los dos casos.
    const r = f === 'prep'
      ? nuevaRonda('todas', l)
      : genRound(m, { evitar: vistosRef.current })
    vistosRef.current = [r.preparacion ? `${r.preparacion.id}:${r.zona.id}` : r.organulo.id, ...vistosRef.current].slice(0, MEMORIA)
    setRound(r)
    setElegido(null)
    setPhase('choose')
  }, [l])

  const startGame = useCallback((f = 'celula', niv = 'facil') => {
    clearTimeout(nextRef.current)
    setFuente(f)
    setNivel(niv)
    setScreen('playing')
    setCorrectCount(0); setStreak(0)
    setTimeLeft(GAME_TIME)
    vistosRef.current = []
    next(NIVELES[niv].modo, f)
  }, [next])

  // Declarada antes del reloj que la llama, para que el intervalo no se quede
  // atado a una versión vieja.
  function finish() {
    clearTimeout(nextRef.current)
    setScreen('end')
    const pts = correctRef.current * 10
    if (user) {
      saveActivity(user.uid, {
        type: 'juego', game: 'microscopio',
        // Sin categoría en las preparaciones: si guardaran 'celula', un
        // alumno completaría una tarea de la célula nombrando patas de
        // pulga (ver taskMatchesPlay en topicCatalog.js).
        category: fuente === 'celula' ? 'celula' : null,
        score: pts, timeSpent: GAME_TIME,
        coinsEarned: computeCoins('microscopio', { score: pts }),
        userName: user.displayName, userPhoto: user.photoURL,
      }).catch(() => {})
    }
  }

  useEffect(() => {
    // Parado mientras se lee la explicación: el tiempo de leer por qué era esa
    // la respuesta no debe costar la partida.
    if (screen !== 'playing' || phase === 'result') return
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timerRef.current); finish(); return 0 }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(timerRef.current)
  }, [screen, phase]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => clearTimeout(nextRef.current), [])

  // En la célula `id` es el id del orgánulo pulsado; en una preparación es
  // el texto de la opción elegida, que se compara con el nombre de la zona.
  const acierta = (r, id) => (r.preparacion
    ? id === (r.zona.nombre[l] ?? r.zona.nombre.es)
    : esCorrecta(r, id))

  function pick(id) {
    if (phase !== 'choose') return
    setElegido(id)
    setPhase('result')
    if (acierta(round, id)) {
      setCorrectCount(c => c + 1)
      setStreak(s => s + 1)
      setTimeLeft(t => t + CORRECT_TIME)
    } else {
      setStreak(0)
      setTimeLeft(t => Math.max(0, t - WRONG_TIME))
    }
    nextRef.current = setTimeout(() => next(MODO, fuente), REVEAL_MS)
  }

  const seo = {
    es: { title: 'Bajo el Microscopio — La célula y preparaciones reales', desc: 'Toca el orgánulo que se te pide sobre una célula animal o vegetal (núcleo, mitocondrias, cloroplastos…) o identifica lo señalado en fotos de verdad al microscopio: un piojo, una pulga, una hoja, sangre y cristales de sal. Juego de biología gratis.', path: '/juegos/microscopio' },
    en: { title: 'Under the Microscope — The cell and real slides', desc: 'Tap the organelle you are asked for on an animal or plant cell (nucleus, mitochondria, chloroplasts…) or identify what is circled in real microscope photos: a louse, a flea, a leaf, blood and salt crystals. Free biology game.', path: '/en/juegos/microscopio' },
    ca: { title: 'Sota el Microscopi — La cèl·lula i preparacions reals', desc: 'Toca l\'orgànul que se\'t demana sobre una cèl·lula animal o vegetal, o identifica el que està marcat en fotos de veritat al microscopi: un poll, una puça, una fulla, sang i cristalls de sal. Joc de biologia gratis.', path: '/ca/juegos/microscopio' },
  }[l]

  useArranqueDirecto(() => startGame('celula', 'facil'))

  if (screen === 'intro') {
    return (<><SEOHead title={seo.title} description={seo.desc} path={seo.path} lang={l} /><IntroScreen onStart={startGame} l={l} /></>)
  }

  if (screen === 'end') {
    const pts = correctCount * 10
    const msg = {
      es: correctCount === 0 ? '¡Sigue practicando!' : correctCount < 5 ? 'Buen comienzo' : correctCount < 10 ? '¡Bien hecho!' : '¡Célula dominada! 🔬',
      en: correctCount === 0 ? 'Keep practising!' : correctCount < 5 ? 'Good start' : correctCount < 10 ? 'Well done!' : 'Cell mastered! 🔬',
      ca: correctCount === 0 ? 'Segueix practicant!' : correctCount < 5 ? 'Bon començament' : correctCount < 10 ? 'Ben fet!' : 'Cèl·lula dominada! 🔬',
    }[l]
    const shareText = l === 'en'
      ? `I found ${correctCount} organelles in Under the Microscope 🔬 — can you beat me? https://tuthor.es/juegos/microscopio`
      : l === 'ca'
      ? `He trobat ${correctCount} orgànuls a Sota el Microscopi 🔬 — pots superar-me? https://tuthor.es/juegos/microscopio`
      : `He encontrado ${correctCount} orgánulos en Bajo el Microscopio 🔬 — ¿puedes superarme? https://tuthor.es/juegos/microscopio`
    const secondary = [{ label: T('otroModo', l), onClick: () => setScreen('intro') }]
    if (backPath) secondary.push({ label: T('back', l), onClick: () => navigate(localPath(backPath)) })
    return (
      <GameEndScreen game="microscopio" emoji="🔬" title={T('end', l)} score={pts} message={msg}
        stats={[{ label: T('hits', l), value: correctCount, emoji: '✅' }]}
        shareText={shareText} user={user} lang={l}
        onPlayAgain={() => startGame(fuente, nivel)}
        secondaryActions={secondary} />
    )
  }

  if (!round) return null

  const timerColor = timeLeft > GAME_TIME * 0.66 ? '#22c55e' : timeLeft > GAME_TIME * 0.28 ? '#f59e0b' : '#ef4444'
  const timerPct = timeLeft / GAME_TIME
  const isResult = phase === 'result'
  const acerto = isResult && acierta(round, elegido)
  const esPrep = Boolean(round.preparacion)
  const aciertos = (
    <p className="text-white font-bold text-lg flex items-center gap-2">
      {correctCount} {T(correctCount === 1 ? 'hit' : 'hits', l)}
      {streak >= 2 && <span className="flex items-center gap-0.5 text-orange-400 text-sm font-black"><Racha className="w-4 h-4" />{streak}</span>}
    </p>
  )
  const celula = esPrep ? null : CELULAS[round.tipo]
  const nombreZona = esPrep ? (round.zona.nombre[l] ?? round.zona.nombre.es) : null

  return (
    <div className="relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-2 sm:px-4 py-4">
      <SEOHead title={seo.title} description={seo.desc} path={seo.path} lang={l} />

      <div className="w-full max-w-[560px] flex items-center justify-between mb-3 px-1">
        {esPrep ? <div>
          {/* En preparaciones NO se nombra la foto hasta responder: decir
              "piojo humano" aquí resolvería la pregunta sin mirar la marca,
              porque bastaría descartar las opciones de los otros bichos. */}
          <p className="text-white/40 text-xs uppercase tracking-widest">
            {T('realLbl', l)}
          </p>
            {aciertos}
          </div> : (
          <SelectorNivel niveles={NIVELES_HUD} nivel={nivel} onCambiar={niv => startGame('celula', niv)} racha={streak}>
            <p className="text-white/40 text-xs uppercase tracking-widest">{celula.label[l] ?? celula.label.es}</p>
            {aciertos}
          </SelectorNivel>
        )}
        <div className="relative w-14 h-14 shrink-0">
          <svg className="absolute inset-0" viewBox="0 0 56 56">
            <circle cx="28" cy="28" r="24" fill="none" stroke="#ffffff15" strokeWidth="4" />
            <circle cx="28" cy="28" r="24" fill="none" stroke={timerColor} strokeWidth="4"
              strokeDasharray={`${2 * Math.PI * 24}`} strokeDashoffset={`${2 * Math.PI * 24 * (1 - timerPct)}`}
              strokeLinecap="round" style={{ transform: 'rotate(-90deg)', transformOrigin: 'center', transition: 'stroke-dashoffset 1s linear' }} />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-black text-sm" style={{ color: timerColor }}>{timeLeft}</span>
          </div>
        </div>
      </div>

      {!esPrep && (
        <p className="text-white/50 text-xs uppercase tracking-widest mb-1">
          {round.preguntaPor === 'nombre' ? T('buscar', l) : T('elQue', l)}
        </p>
      )}
      <div className="flex items-center justify-center gap-3 mb-3 px-2">
        {/* Nivel fácil: el dibujo del orgánulo al lado del nombre */}
        {!esPrep && NIVELES[nivel].icono && round.preguntaPor === 'nombre' && (
          <span className="shrink-0 rounded-xl bg-[#eef3f8] border border-white/10 p-1">
            <OrganuloIcono id={round.organulo.id} tipo={round.tipo} className="w-11 h-11" />
          </span>
        )}
        <p className="text-white text-lg sm:text-xl font-bold text-center leading-snug">
          {esPrep ? T('quEs', l) : enunciado(round, l)}
        </p>
      </div>

      {esPrep ? (
        <>
          {/* La marca va como capa encima, nunca tocando el fichero: además
              de ser más simple, evita crear una obra derivada de la foto
              (ver public/microscopio/PROCEDENCIA.md). Se dimensiona en % del
              ANCHO con aspect-square para que siga siendo un círculo sea
              cual sea la proporción de la imagen. */}
          <div className="relative w-full max-w-[420px] rounded-2xl overflow-hidden border border-white/10 mb-3">
            <img src={round.preparacion.foto} alt="" className="w-full block" />
            {/* Se coloca por el CENTRO y se centra con translate(-50%,-50%),
                no restando el radio a la esquina. Restarlo mezclaba dos
                unidades distintas: el tamaño va en % del ANCHO (con
                aspect-square, para que sea un círculo y no un óvalo), pero
                `top` iba en % del ALTO. En una foto cuadrada coincidía; en
                una vertical como sal.jpg (960×1280) la marca salía ~13
                puntos más arriba de lo debido, y el error crecía con el
                radio — por eso "campo del microscopio" era el peor caso.
                Con translate el desplazamiento lo calcula el navegador
                sobre la caja real del elemento, así que no depende de la
                proporción de la imagen. */}
            <span
              className="absolute rounded-full border-[3px] border-cyan-300 shadow-[0_0_0_9999px_rgba(0,0,0,0.35)] aspect-square pointer-events-none"
              style={{
                left: `${round.zona.marca.cx}%`,
                top: `${round.zona.marca.cy}%`,
                width: `${round.zona.marca.r * 2}%`,
                transform: 'translate(-50%, -50%)',
              }}
            />
          </div>

          <div className="w-full max-w-[420px] grid grid-cols-2 gap-2 mb-3">
            {round.opciones.map(op => {
              const esta = elegido === op
              const buena = isResult && op === nombreZona
              return (
                <button key={op} type="button" disabled={isResult} onClick={() => pick(op)}
                  className={`px-3 py-3 rounded-xl text-[13px] font-bold border transition-colors ${
                    buena ? 'bg-green-500/20 border-green-500/50 text-green-300'
                      : esta ? 'bg-red-500/20 border-red-500/50 text-red-300'
                      : 'bg-white/5 border-white/10 text-white/75 hover:bg-white/10'}`}>
                  {op}
                </button>
              )
            })}
          </div>
        </>
      ) : (
        <div className="w-full rounded-2xl border border-white/[0.08] bg-[#141b2e] p-1.5 mb-3"
          style={{ maxWidth: `min(600px, calc((100dvh - 22rem) * ${aspectoCelula(round.tipo).toFixed(3)}))` }}>
          {/* El ancho sale también del alto libre (y de la proporción de cada
              ilustración: la animal es apaisada, la vegetal casi cuadrada):
              así la explicación de debajo cabe en el móvil sin bajar. */}
          <CelulaSVG tipo={round.tipo} onPick={isResult ? null : pick} depurar={DEPURAR}
            elegido={elegido} correcto={isResult ? round.organulo.id : null} revelado={isResult} />
        </div>
      )}

      {isResult && (
        <div className="w-full max-w-[520px] px-1 space-y-2">
          <p className={`text-center font-black ${acerto ? 'text-green-400' : 'text-red-400'}`}>
            {acerto ? '✓' : '✗'} {T('era', l)}: {esPrep ? nombreZona : (round.organulo.nombre[l] ?? round.organulo.nombre.es)}
          </p>
          {/* El detalle es lo que de verdad enseña: sale siempre, se acierte o no */}
          <div className="rounded-xl px-3 py-2.5 bg-white/5 border border-white/10">
            <p className="text-white/70 text-sm">
              💡 {esPrep
                ? (round.zona.dato[l] ?? round.zona.dato.es)
                : (round.organulo.detalle[l] ?? round.organulo.detalle.es)}
            </p>
          </div>
          {/* Ahora sí: qué era la foto y de quién es. Antes de responder, ese
              título habría dado la respuesta. */}
          {esPrep && (
            <p className="text-center text-white/35 text-[11px]">
              {round.preparacion.titulo[l] ?? round.preparacion.titulo.es} · {round.preparacion.credito}
            </p>
          )}
          <p className="text-center text-xs font-bold">
            {acerto
              ? <span className="text-green-400">+1 · +{CORRECT_TIME}s ⏱️{streak >= 2 ? ` · 🔥 ${streak}` : ''}</span>
              : <span className="text-red-400">−{WRONG_TIME}s ⏱️</span>}
          </p>
        </div>
      )}

      {/* Ya no se pasa por la pantalla de inicio: lo que se mira se cambia aquí */}
      <button type="button" onClick={() => startGame(esPrep ? 'celula' : 'prep', nivel)}
        className="mt-6 px-4 py-2 rounded-xl text-sm font-semibold bg-white/5 border border-white/10 text-white/60 hover:text-white transition-colors">
        {T(esPrep ? 'fCelula' : 'fPrep', l)} →
      </button>
    </div>
  )
}
