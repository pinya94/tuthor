import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { PERSONAJES_TODOS, PERSONAJES_GCE, PERSONAJES_WWII, PERSONAJES_USA, PERSONAJES_GLOBAL, PERSONAJES_FRANQUISMO, PERSONAJES_EDADMEDIA, PERSONAJES_EDADMODERNA, PERSONAJES_CIENCIA, montarTablero, nombreDe, generarPistas } from '../data/personajes'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import { saveActivity } from '../lib/activity'
import { computeCoins } from '../lib/games'
import { miles } from '../lib/numeros'
import { useRitmoPartida } from '../lib/useRitmoPartida'
import { useEsperas } from '../lib/esperas'
import GameEndScreen from '../components/GameEndScreen'
import { HudPartida, PanelRespuesta, Vidas } from '../components/RitmoPartida'
import { ComoSeJuega } from '../components/IntroJuego'
import SEOHead from '../components/SEOHead'
import { ArteJuego } from '../components/arte'
import Retrato from '../components/quienEsQuien/Retrato'
import { useArranqueDirecto } from '../lib/arranqueDirecto'

const BOARD_SIZE = 12
const MAX_FALLOS = 2
// Descartar lleva su tiempo: cada personaje da 15 s, con un tope para que la
// partida se acabe siempre.
const PERFIL = { base: 60, porAcierto: 15, porAccion: 0, porFallo: 10, bonusMax: 90, revelarOkMs: 1200, autoSeguirMs: null }
const POOL_LABEL = {
  es: {
    gce: 'Guerra Civil Española', wwii: 'Segunda Guerra Mundial',
    usa: 'Independencia Americana', primaria: 'Personajes históricos de todas las épocas',
    global: 'Personajes de todas las épocas, de la historia y de la ciencia',
    franquismo: 'Franquismo', 'edad-media': 'Edad Media', 'edad-moderna': 'Edad Moderna', ciencia: 'Historia de la ciencia',
  },
  en: {
    gce: 'Spanish Civil War', wwii: 'World War II',
    usa: 'American Independence', primaria: 'Historical figures from all eras',
    global: 'Figures from every era, from history and science',
    franquismo: 'Francoism', 'edad-media': 'The Middle Ages', 'edad-moderna': 'The Early Modern Period', ciencia: 'History of Science',
  },
  ca: {
    gce: 'Guerra Civil Espanyola', wwii: 'Segona Guerra Mundial',
    usa: 'Independència Americana', primaria: 'Personatges històrics de totes les èpoques',
    global: 'Personatges de totes les èpoques, de la història i de la ciència',
    franquismo: 'Franquisme', 'edad-media': 'Edat Mitjana', 'edad-moderna': 'Edat Moderna', ciencia: 'Història de la ciència',
  },
}

const QUI = {
  es: {
    titulo: '¿Quién es Quién?', desc: 'Adivina el personaje secreto',
    pista: 'Pista', adivinar: 'Adivinar', tachar: 'Tachar',
    esPersonaje: '¿Es', correcto: '¡Correcto!', incorrecto: 'Incorrecto',
    era: 'Era', puntos: 'Puntos', intentos: 'Intentos',
    nuevaPartida: 'Nueva partida', volver: '← Volver',
    seleccionaParaAdivinar: 'Selecciona un personaje para adivinar',
    fallosRestantes: 'intentos restantes',
  },
  en: {
    titulo: 'Who is Who?', desc: 'Guess the secret figure',
    pista: 'Clue', adivinar: 'Guess', tachar: 'Cross out',
    esPersonaje: 'Is it', correcto: 'Correct!', incorrecto: 'Wrong',
    era: 'It was', puntos: 'Points', intentos: 'Attempts',
    nuevaPartida: 'New game', volver: '← Back',
    seleccionaParaAdivinar: 'Select a figure to guess',
    fallosRestantes: 'attempts left',
  },
  ca: {
    titulo: 'Qui és qui?', desc: 'Endevina el personatge secret',
    pista: 'Pista', adivinar: 'Endevinar', tachar: 'Ratlla',
    esPersonaje: 'És', correcto: 'Correcte!', incorrecto: 'Incorrecte',
    era: 'Era', puntos: 'Punts', intentos: 'Intents',
    nuevaPartida: 'Nova partida', volver: '← Tornar',
    seleccionaParaAdivinar: 'Selecciona un personatge per endevinar',
    fallosRestantes: 'intents restants',
  },
}

// Fondo del retrato: el color del personaje, rebajado hacia el azul de la web
// para que destaque la cara y no la tarjeta.
function fondoRetrato(hex) {
  const n = parseInt(String(hex).slice(1), 16)
  if (Number.isNaN(n)) return '#3A4A6B'
  const base = [70, 88, 124]
  const mezcla = [n >> 16, (n >> 8) & 255, n & 255].map((c, i) => Math.round(c * 0.35 + base[i] * 0.65))
  return `rgb(${mezcla.join(',')})`
}

// ── AVATAR ────────────────────────────────────────────────────────────────────
function Avatar({ p, nombre, tachado, modoAdivinar, resultado, onClick }) {
  // resultado: null | 'correcto' | 'incorrecto' | 'revelado'
  const cursor = tachado ? 'cursor-default' : 'cursor-pointer'

  let overlay = null
  let opacidad = 'opacity-100'
  let escala = 'scale-100'
  let anillo = ''

  if (resultado === 'correcto') {
    anillo = 'ring-2 ring-green-400'
    escala = 'scale-110'
  } else if (resultado === 'incorrecto') {
    opacidad = 'opacity-40'
  } else if (resultado === 'revelado') {
    anillo = 'ring-2 ring-amber-400'
    escala = 'scale-105'
  } else if (tachado) {
    opacidad = 'opacity-20'
    overlay = (
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg className="w-8 h-8 text-white/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
          <line x1="4" y1="4" x2="20" y2="20" /><line x1="20" y1="4" x2="4" y2="20" />
        </svg>
      </div>
    )
  } else if (modoAdivinar) {
    anillo = 'ring-2 ring-amber-300/60 hover:ring-amber-300'
    escala = 'hover:scale-105'
  } else {
    escala = 'hover:scale-105'
    opacidad = 'hover:opacity-90'
  }

  return (
    <div
      className={`relative rounded-xl shadow transition-all duration-200 select-none ${cursor} ${opacidad} ${escala} ${anillo}`}
      style={{ width: '100%', paddingBottom: '136%' }}
      onClick={onClick}
    >
      <div className="absolute inset-0 rounded-xl overflow-hidden flex flex-col border border-white/10 bg-[#141b2e]">
        <>
            {/* El retrato ocupa la tarjeta: la cara es lo que se mira al jugar */}
            <div className="flex-1 min-h-0" style={{ backgroundColor: fondoRetrato(p.color) }}>
              <Retrato p={p} className="w-full h-full block" />
            </div>
            {/* Con una palabra larga (Montgomery, Eisenhower) la letra baja un
                poco para que no se parta por la mitad */}
            <p className="shrink-0 min-h-[26px] sm:min-h-[34px] px-0.5 py-0.5 flex items-center justify-center text-white font-bold text-center leading-[1.1]" style={{ fontSize: Math.max(...nombre.split(' ').map(w => w.length)) >= 10 ? 'clamp(9px, 2.45vw, 12px)' : 'clamp(10px, 2.7vw, 13px)', wordBreak: 'break-word', hyphens: 'auto' }}>
              {nombre}
            </p>
        </>
      </div>
      {(resultado === 'correcto' || resultado === 'revelado') && (
        <span className={`absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full flex items-center justify-center text-black font-black text-sm ${resultado === 'correcto' ? 'bg-green-400' : 'bg-amber-400'}`}>
          {resultado === 'correcto' ? '✓' : '★'}
        </span>
      )}
      {overlay}
    </div>
  )
}

// ── INTRO ─────────────────────────────────────────────────────────────────────
function Intro({ pool, onStart, lang }) {
  const { tr, localPath } = useLang()
  const en = lang === 'en'
  const q = QUI[lang] || QUI.es
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-8">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <ArteJuego slug="quien-es-quien" className="w-full max-w-[240px] mx-auto aspect-video block mb-3" />
          <h1 className="text-3xl font-black text-white mb-2">{q.titulo}</h1>
          <p className="text-white/50 text-sm">
            {(POOL_LABEL[lang] || POOL_LABEL.es)[pool] ?? pool}
          </p>
        </div>

        <button
          onClick={onStart}
          className="w-full bg-[#EDAE49] hover:bg-amber-300 text-black font-black text-lg py-4 rounded-2xl transition-all"
        >
          {lang === 'ca' ? 'Començar partida →' : en ? 'Start game →' : 'Empezar partida →'}
        </button>
        <Link to={localPath('/juegos/quien-es-quien/cientificas')} className="group mt-3 flex items-stretch rounded-2xl border border-white/10 hover:border-white/35 bg-[#141b2e] overflow-hidden transition-colors">
          <img src="/dias/cientificas.webp" alt="" width="640" height="360" loading="lazy" className="w-28 shrink-0 object-cover" />
          <span className="p-3 self-center">
            <span className="block text-white font-bold text-[15px] leading-tight">{tr({ es: 'Con 24 mujeres científicas', en: 'With 24 women scientists', ca: 'Amb 24 dones científiques' })} <span aria-hidden="true">→</span></span>
            <span className="block text-white/60 text-[13px] leading-snug mt-0.5">{tr({ es: 'En esta versión las preguntas las haces tú, y sin reloj.', en: 'In this version you ask the questions, and there is no clock.', ca: 'En aquesta versió les preguntes les fas tu, i sense rellotge.' })}</span>
          </span>
        </Link>
        <ComoSeJuega>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 space-y-4">
          {(lang === 'ca' ? [
            { icon: '🎴', title: 'Tauler de 12 personatges', desc: 'Cada partida, 12 figures diferents seleccionades a l\'atzar.' },
            { icon: '✂️', title: 'Ratlla els que descartis', desc: 'Toca un personatge per ratllar-lo. Toca\'l de nou per restaurar-lo. Descarta fins a quedar-te amb el correcte.' },
            { icon: '🧠', title: 'Només veus una pista alhora', desc: 'Cada pista nova substitueix l\'anterior — les hauràs de recordar! Com menys pistes necessitis, millor.' },
          ] : en ? [
            { icon: '🎴', title: 'Board of 12 figures', desc: 'Each game, 12 different figures selected at random.' },
            { icon: '✂️', title: 'Cross out to eliminate', desc: 'Tap a figure to cross them out. Tap again to restore. Eliminate until you find the right one.' },
            { icon: '🧠', title: 'One clue at a time', desc: "Each new clue replaces the last — you'll have to remember them! Fewer clues = better score." },
          ] : [
            { icon: '🎴', title: 'Tablero de 12 personajes', desc: 'Cada partida, 12 figuras distintas seleccionadas al azar.' },
            { icon: '✂️', title: 'Tacha a los que descartes', desc: 'Toca un personaje para tacharlo. Tócalo de nuevo para restaurarlo. Descarta hasta quedarte con el correcto.' },
            { icon: '🧠', title: 'Solo ves una pista a la vez', desc: 'Cada pista nueva sustituye a la anterior — ¡tendrás que recordarlas! Cuantas menos pistas necesites, mejor lo has hecho.' },
          ]).map(r => (
            <div key={r.title} className="flex items-start gap-4">
              <span className="text-2xl">{r.icon}</span>
              <div>
                <p className="text-white font-semibold text-sm">{r.title}</p>
                <p className="text-white/40 text-xs mt-0.5">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
        </ComoSeJuega>
      </div>
    </div>
  )
}

// ── JUEGO ─────────────────────────────────────────────────────────────────────
export default function QuienEsQuien() {
  const navigate  = useNavigate()
  const location  = useLocation()
  const { lang, localPath, tr } = useLang()
  const en = lang === 'en'
  const q = QUI[lang] || QUI.es
  const { user }  = useAuth()

  // Si venimos desde /estudiar/historia/gce usamos solo el pool GCE
  const poolKey  = location.state?.pool ?? 'global'
  const backPath = location.state?.backPath ?? '/juegos'
  const pool = poolKey === 'gce'          ? PERSONAJES_GCE
             : poolKey === 'wwii'         ? PERSONAJES_WWII
             : poolKey === 'usa'          ? PERSONAJES_USA
             : poolKey === 'franquismo'   ? PERSONAJES_FRANQUISMO
             : poolKey === 'edad-media'   ? PERSONAJES_EDADMEDIA
             : poolKey === 'edad-moderna' ? PERSONAJES_EDADMODERNA
             : poolKey === 'ciencia'      ? PERSONAJES_CIENCIA
             : poolKey === 'primaria'     ? PERSONAJES_GLOBAL
             : PERSONAJES_TODOS

  const [fase, setFase]         = useState('intro')
  const [tablero, setTablero]   = useState([])
  const [secreto, setSecreto]   = useState(null)
  const [pistas, setPistas]     = useState([])
  const [pistaIdx, setPistaIdx] = useState(0)
  const [tachados, setTachados] = useState(new Set())
  const [modoAdivinar, setModoAdivinar] = useState(false)
  const [fallos, setFallos]     = useState(0)
  const [resultados, setResultados] = useState({})
  const [animFallo, setAnimFallo]   = useState(false)
  const [popupFallo, setPopupFallo] = useState(null)
  const [popupConfirm, setPopupConfirm] = useState(null)

  const [puntos, setPuntos]         = useState(0)
  const [ganado, setGanado]         = useState(0) // puntos del último acierto
  const [rondas, setRondas]         = useState(0)
  const [combo, setCombo]           = useState(0)
  const [mejorCombo, setMejorCombo] = useState(0)

  const { espera, olvida } = useEsperas()
  const ritmo = useRitmoPartida(PERFIL, {
    onSiguiente: nuevaRonda,
    onFin: ({ jugadoSeg }) => {
      setFase('fin')
      if (!user || puntos <= 0) return
      saveActivity(user.uid, {
        type: 'juego', game: 'quien-es-quien', category: poolKey, score: puntos, passed: rondas > 0, timeSpent: jugadoSeg,
        coinsEarned: computeCoins('quien-es-quien', { score: puntos }),
        userName: user.displayName, userPhoto: user.photoURL,
      }).catch(() => {})
    },
  })

  function startGame() {
    olvida()
    setPuntos(0)
    setRondas(0)
    setCombo(0)
    setMejorCombo(0)
    nuevaRonda()
    setFase('jugando')
    ritmo.empezar()
  }

  function nuevaRonda() {
    const t = montarTablero(pool, BOARD_SIZE)
    const s = t[Math.floor(Math.random() * t.length)]
    setTablero(t)
    setSecreto(s)
    setPistas(generarPistas(s, t, lang))
    setPistaIdx(0)
    setTachados(new Set())
    setModoAdivinar(false)
    setFallos(0)
    setResultados({})
    setAnimFallo(false)
    setPopupFallo(null)
    setPopupConfirm(null)
  }

  function toggleTachado(p) {
    if (modoAdivinar || resultados[p.id] || ritmo.fase !== 'jugando') return
    setTachados(prev => {
      const next = new Set(prev)
      if (next.has(p.id)) next.delete(p.id)
      else next.add(p.id)
      return next
    })
  }

  function adivinar(p) {
    if (resultados[p.id] || ritmo.fase !== 'jugando') return // ya tiene resultado, ignorar

    // Si estaba tachado, lo destachamos antes de adivinar
    if (tachados.has(p.id)) {
      setTachados(prev => { const n = new Set(prev); n.delete(p.id); return n })
    }

    if (p.id === secreto.id) {
      setModoAdivinar(false)
      setResultados(prev => ({ ...prev, [p.id]: 'correcto' }))
      // Points: fewer clues = more points
      const pts = Math.max(50, 300 - pistaIdx * 50) + combo * 25
      setPuntos(prev => prev + pts)
      setGanado(pts)
      setRondas(r => r + 1)
      setCombo(combo + 1)
      setMejorCombo(m => Math.max(m, combo + 1))
      ritmo.responder(true)
    } else {
      const nuevosFallos = fallos + 1
      setFallos(nuevosFallos)
      setResultados(prev => ({ ...prev, [p.id]: 'incorrecto' }))
      setAnimFallo(true)
      setTimeout(() => setAnimFallo(false), 600)

      // Último intento: se para el reloj, se dice quién era y por qué
      if (nuevosFallos >= MAX_FALLOS) {
        setModoAdivinar(false)
        setResultados({ [secreto.id]: 'revelado' })
        setTachados(prev => new Set(prev).add(p.id))
        setCombo(0)
        ritmo.responder(false)
        return
      }
      espera(() => {
        setResultados(prev => { const n = { ...prev }; delete n[p.id]; return n })
        setTachados(prev => { const n = new Set(prev); n.add(p.id); return n })
        // Mostrar popup para que elija otra
        setPopupFallo({ fallosRestantes: MAX_FALLOS - nuevosFallos })
      }, 800)
    }
  }

  function siguientePista() {
    const idx = pistaIdx + 1
    setPistaIdx(idx)
    setModoAdivinar(false)
  }

  // Desde la lista se juega directamente
  useArranqueDirecto(startGame)

  if (fase === 'intro') return <><SEOHead title={lang==='en'?'Who is Who? — Historical Figures Deduction Game':lang==='ca'?'Qui és Qui? — Joc de Deducció de Personatges Històrics':'¿Quién es Quién? — Juego de Deducción con Personajes Históricos'} description={lang==='en'?'Guess the secret historical figure using logical clues. Cross out candidates and prove your knowledge in this free history game.':lang==='ca'?'Endevina el personatge històric secret amb pistes lògiques. Descarta candidats i demostra el teu coneixement.':'Adivina el personaje histórico secreto usando pistas lógicas. Tacha candidatos y demuestra tu conocimiento de la historia.'} path="/juegos/quien-es-quien" /><Intro pool={poolKey} onStart={startGame} lang={lang} /></>
  if (fase === 'fin') {
    const shareText = tr({
      es: `He conseguido ${miles(puntos, 'es')} pts en ¿Quién es Quién? 🕵️ — ¿puedes superarme? https://tuthor.es/juegos/quien-es-quien`,
      en: `I scored ${miles(puntos, 'en')} pts in Who is Who? 🕵️ — can you beat me? https://tuthor.es/en/juegos/quien-es-quien`,
      ca: `He aconseguit ${miles(puntos, 'ca')} pts a Qui és qui? 🕵️ — em pots superar? https://tuthor.es/ca/juegos/quien-es-quien`,
    })
    return (
      <GameEndScreen
        game="quien-es-quien"
        emoji="🕵️"
        title={lang === 'ca' ? "S'ha acabat el temps!" : en ? 'Time is up!' : '¡Tiempo agotado!'}
        score={puntos}
        stats={[
          { label: lang === 'ca' ? 'Rondes' : en ? 'Rounds' : 'Rondas', value: rondas },
          { label: lang === 'ca' ? 'Millor ratxa' : en ? 'Best streak' : 'Mejor racha', value: mejorCombo },
        ]}
        shareText={shareText}
        onPlayAgain={startGame}
        playAgainLabel={lang === 'ca' ? 'Tornar-ho a provar' : en ? 'Try again' : 'Intentarlo de nuevo'}
        secondaryActions={[
          { label: tr({ es: 'Jugar con 24 científicas', en: 'Play with 24 women scientists', ca: 'Jugar amb 24 científiques' }), onClick: () => navigate(localPath('/juegos/quien-es-quien/cientificas')) },
          { label: lang === 'ca' ? '← Tornar' : en ? '← Back' : '← Volver', onClick: () => navigate(localPath(backPath)) },
        ]}
        user={user} lang={lang}
      />
    )
  }

  const activosCount = tablero.filter(p => !tachados.has(p.id) && !resultados[p.id]).length
  const hayMasPistas = pistaIdx < pistas.length - 1
  const corregida = ritmo.fase === 'acierto' || ritmo.fase === 'fallo'

  return (
    <div className={`relative z-10 flex flex-col items-center min-h-[calc(100vh-4rem)] px-2 sm:px-6 py-3 transition-[filter] ${animFallo ? 'brightness-50' : ''}`}>

      {/* Popup confirmación último restante */}
      {popupConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-6" style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}>
          <div className="bg-[#0d0d1a] border border-white/10 rounded-2xl p-6 w-full max-w-sm text-center shadow-2xl">
            <span className="text-5xl block mb-3">🤔</span>
            <h3 className="text-white font-black text-xl mb-1">{tr({ es: 'Parece que apuntas a…', en: 'Looks like you’re going for…', ca: 'Sembla que apuntes a…' })}</h3>
            <div className="w-24 h-24 rounded-full overflow-hidden mx-auto my-3 shadow-lg" style={{ backgroundColor: fondoRetrato(popupConfirm.color) }}>
              <Retrato p={popupConfirm} className="w-full h-full" />
            </div>
            <p className="text-white font-bold text-lg mb-1">{nombreDe(popupConfirm, lang)}</p>
            <p className="text-white/40 text-sm mb-5">{tr({ es: '¿Quieres comprobarlo?', en: 'Want to check?', ca: 'Ho vols comprovar?' })}</p>
            <div className="flex gap-3">
              <button
                onClick={() => setPopupConfirm(null)}
                className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 font-bold py-3 rounded-xl transition-all"
              >
                {lang === 'ca' ? 'Cancel·lar' : en ? 'Cancel' : 'Cancelar'}
              </button>
              <button
                onClick={() => { setPopupConfirm(null); adivinar(popupConfirm) }}
                className="flex-1 font-black py-3 rounded-xl text-black"
                style={{ backgroundColor: '#EDAE49' }}
              >
                {lang === 'ca' ? 'Comprovar' : en ? 'Confirm' : 'Comprobar'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Popup tras fallo */}
      {popupFallo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-6" style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}>
          <div className="bg-[#0d0d1a] border border-white/10 rounded-2xl p-6 w-full max-w-sm text-center shadow-2xl">
            <span className="text-5xl block mb-3">❌</span>
            <h3 className="text-white font-black text-xl mb-1">{q.incorrecto}!</h3>
            <p className="text-white/40 text-sm mb-5">
              {lang === 'ca'
                ? (popupFallo.fallosRestantes === 1 ? 'Et queda 1 intent. Pensa-ho bé!' : `Et queden ${popupFallo.fallosRestantes} intents.`)
                : en
                ? `${popupFallo.fallosRestantes} ${popupFallo.fallosRestantes === 1 ? 'attempt' : 'attempts'} left.`
                : popupFallo.fallosRestantes === 1
                  ? 'Te queda 1 intento. ¡Piénsalo bien!'
                  : `Te quedan ${popupFallo.fallosRestantes} intentos.`}
            </p>
            <button
              onClick={() => { setPopupFallo(null); setModoAdivinar(true) }}
              className="w-full font-black py-3 rounded-xl text-black text-base"
              style={{ backgroundColor: '#EDAE49' }}
            >
              {lang === 'ca' ? 'Triar un altre personatge →' : en ? 'Pick another figure →' : 'Elegir otro personaje →'}
            </button>
          </div>
        </div>
      )}

      <HudPartida puntos={puntos} racha={combo} extra={<Vidas quedan={MAX_FALLOS - fallos} de={MAX_FALLOS} />}
        restante={ritmo.restante} total={ritmo.total} fase={ritmo.fase} onTerminar={ritmo.terminar} />

      {/* La regla, hasta que se tacha al primero; luego, cuántos quedan */}
      <p className="w-full max-w-[900px] text-center text-xs mb-2">
        {rondas === 0 && tachados.size === 0
          ? <span className="text-white/70 font-semibold">{tr({ es: 'Lee la pista y tacha a quien no encaje', en: 'Read the clue and cross out who doesn’t fit', ca: 'Llegeix la pista i ratlla qui no hi encaixi' })}</span>
          : <span className="text-white/50">{activosCount} {tr({ es: 'sin tachar', en: 'remaining', ca: 'sense ratllar' })}</span>}
      </p>

      {/* Tablero */}
      <div className={`w-full max-w-[900px] border rounded-2xl p-3 sm:p-4 transition-all flex-1 flex flex-col gap-3 ${modoAdivinar ? 'border-amber-500/50 bg-amber-900/10' : 'border-white/10 bg-white/5'}`}>

        {modoAdivinar && (
          <p className="text-amber-300 text-xs text-center font-semibold">
            {lang === 'ca' ? '👆 Toca qualsevol personatge per endevinar (fins i tot els ratllats)' : en ? '👆 Tap any figure to guess (even crossed-out ones)' : '👆 Toca cualquier personaje para adivinar (incluso los tachados)'}
          </p>
        )}

        <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 sm:gap-4 justify-items-center sm:content-start flex-1 w-full sm:max-w-[940px] mx-auto">
          {tablero.map(p => (
            <Avatar
              key={p.id}
              p={p}
              nombre={nombreDe(p, lang)}
              tachado={tachados.has(p.id)}
              modoAdivinar={modoAdivinar && !resultados[p.id]}
              resultado={resultados[p.id] ?? null}
              onClick={() => {
                if (resultados[p.id]) return
                if (modoAdivinar) adivinar(p)
                else toggleTachado(p)
              }}
            />
          ))}
        </div>

        {/* Pista y acciones: fijas abajo, para que en un móvil bajo no se
            queden fuera de la pantalla */}
        <div className="sticky bottom-0 -mx-3 sm:mx-0 px-3 sm:px-0 pt-2 pb-2 sm:pb-0 flex flex-col gap-3 bg-[#0b1020]/95 sm:bg-transparent backdrop-blur-sm sm:backdrop-blur-0 rounded-b-2xl z-10">
        {ritmo.fase === 'fallo' && (
          <div className="rounded-xl px-4 py-3 border border-amber-500/40 bg-amber-600/20 text-white text-sm sm:text-base leading-snug">
            <p className="font-black">{tr({ es: 'Era', en: 'It was', ca: 'Era' })} {nombreDe(secreto, lang)}</p>
            <p>{pistas.find(c => c.attr === 'única')?.texto}</p>
          </div>
        )}
        {corregida && <PanelRespuesta fase={ritmo.fase} delta={ritmo.delta} puntos={ganado} racha={combo} onSeguir={ritmo.seguir} />}
        {/* Pista actual */}
        {!corregida && pistas[pistaIdx] && (
          <div className={`flex items-start gap-3 rounded-xl px-4 py-3 border text-white text-sm sm:text-base ${
            pistas[pistaIdx].negativa
              ? 'border-red-500/40 bg-red-900/20'
              : 'border-amber-500/40 bg-amber-600/20'
          }`}>
            <span className={`font-black shrink-0 text-xs mt-0.5 ${pistas[pistaIdx].negativa ? 'text-red-400' : 'text-amber-300'}`}>
              {pistas[pistaIdx].negativa ? '✕' : `#${pistaIdx + 1}`}
            </span>
            <span className="leading-relaxed">{pistas[pistaIdx].texto}</span>
          </div>
        )}
        {!corregida && pistaIdx > 0 && (
          <p className="text-white/25 text-xs text-center -mt-1">
            {pistaIdx} {pistaIdx > 1
              ? tr({ es: 'pistas anteriores — ¡recuérdalas!', en: 'previous clues — remember them!', ca: 'pistes anteriors — recorda-les!' })
              : tr({ es: 'pista anterior — ¡recuérdala!', en: 'previous clue — remember it!', ca: 'pista anterior — recorda-la!' })}
          </p>
        )}

        {/* Acciones */}
        <div className="flex gap-2">
          {(() => {
            if (corregida) return null
            const unicoRestante = activosCount === 1
              ? tablero.find(p => !tachados.has(p.id) && !resultados[p.id])
              : null

            // Queda solo uno — confirmar directamente
            if (unicoRestante) return (
              <button
                onClick={() => setPopupConfirm(unicoRestante)}
                className="flex-1 font-black py-3 sm:py-4 rounded-xl transition-all text-black text-base"
                style={{ backgroundColor: '#EDAE49' }}
              >
                {tr({ es: `¿Es ${nombreDe(unicoRestante, lang)}?`, en: `Is it ${nombreDe(unicoRestante, lang)}?`, ca: `És ${nombreDe(unicoRestante, lang)}?` })}
              </button>
            )

            // Modo adivinar activo — cancelar o pedir nueva pista
            if (modoAdivinar) return (
              <>
                {hayMasPistas && (
                  <button
                    onClick={() => { siguientePista() }}
                    className="bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white font-medium px-5 py-3 rounded-xl transition-all whitespace-nowrap"
                  >
                    💡 {lang === 'ca' ? `Pista ${pistaIdx + 2}` : en ? `Clue ${pistaIdx + 2}` : `Pista ${pistaIdx + 2}`}
                  </button>
                )}
                <button
                  onClick={() => setModoAdivinar(false)}
                  className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 font-medium py-3 rounded-xl transition-all text-sm"
                >
                  {lang === 'ca' ? 'Cancel·lar' : en ? 'Cancel' : 'Cancelar'}
                </button>
              </>
            )

            // Normal — nueva pista + adivinar
            if (hayMasPistas) return (
              <>
                <button
                  onClick={siguientePista}
                  className="flex-1 font-black py-3 sm:py-4 rounded-xl transition-all text-black text-base"
                  style={{ backgroundColor: '#EDAE49' }}
                >
                  {lang === 'ca' ? '💡 Nova pista' : en ? '💡 Next clue' : '💡 Nueva pista'}
                </button>
                <button
                  onClick={() => setModoAdivinar(true)}
                  className="bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white font-medium px-5 py-3 rounded-xl transition-all whitespace-nowrap"
                >
                  🎯 {lang === 'ca' ? 'Endevinar' : en ? 'Guess' : 'Adivinar'}
                </button>
              </>
            )

            // Sin más pistas — solo adivinar
            return (
              <button
                onClick={() => setModoAdivinar(true)}
                className="flex-1 font-black py-3 sm:py-4 rounded-xl transition-all text-black text-base"
                style={{ backgroundColor: '#EDAE49' }}
              >
                🎯 {lang === 'ca' ? 'Endevinar' : en ? 'Guess' : 'Adivinar'}
              </button>
            )
          })()}
        </div>
        </div>

      </div>
    </div>
  )
}
