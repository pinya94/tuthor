import { useState, useEffect, useCallback, useRef } from 'react'
import DondeVuelve from '../components/DondeVuelve'
import { bonusConTope } from '../lib/ritmoPartida'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { useAuth } from '../context/AuthContext'
import { saveActivity, saveDailyChallenge } from '../lib/activity'
import { computeCoins } from '../lib/games'
import GameEndScreen from '../components/GameEndScreen'
import SEOHead from '../components/SEOHead'
import { CabeceraJuego, IconoIntro, NivelBarras, ComoSeJuega } from '../components/IntroJuego'
import { HudPartida } from '../components/RitmoPartida'
import { useArranqueDirecto } from '../lib/arranqueDirecto'
import { NIVELES_HUD } from '../lib/nivelPartida'
import { useEsperas } from '../lib/esperas'

const DIFS = {
  facil:   { label: 'Fácil', labelEn: 'Easy', labelCa: 'Fàcil',     emoji: '💚', size: 5, time: 90,  bonus: 15, ops: ['+','-'],       goalsNeeded: 1 },
  medio:   { label: 'Medio', labelEn: 'Medium', labelCa: 'Mitjà',   emoji: '💛', size: 5, time: 60,  bonus: 10, ops: ['+','-','×'],   goalsNeeded: 1 },
  dificil: { label: 'Difícil', labelEn: 'Hard', labelCa: 'Difícil', emoji: '🔴', size: 5, time: 45,  bonus: 10, ops: ['+','-','×','÷'], goalsNeeded: 2 },
}

const OP_POOL = {
  '+': [
    { label: '+1', fn: s => s + 1 }, { label: '+2', fn: s => s + 2 },
    { label: '+3', fn: s => s + 3 }, { label: '+5', fn: s => s + 5 },
    { label: '+7', fn: s => s + 7 }, { label: '+10', fn: s => s + 10 },
  ],
  '-': [
    { label: '-1', fn: s => s - 1 }, { label: '-2', fn: s => s - 2 },
    { label: '-3', fn: s => s - 3 }, { label: '-5', fn: s => s - 5 },
  ],
  '×': [
    { label: '×2', fn: s => s * 2 }, { label: '×3', fn: s => s * 3 },
  ],
  '÷': [
    { label: '÷2', fn: s => Math.floor(s / 2) }, { label: '÷3', fn: s => Math.floor(s / 3) },
  ],
}

const GOALS_COUNT = 3

const UI = {
  es: {
    titulo: 'NumPath', desc: 'Navega por la cuadrícula y alcanza una meta con la puntuación exacta',
    empezar: '¡Empezar! →', salir: '← Salir',
    puntuacion: 'Puntuación', meta: 'Meta', tiempo: 'Tiempo',
    tableros: 'Tableros', tiempoAgotado: '¡Tiempo agotado!',
    compartir: '🔗 Compartir resultado', reintentar: 'Intentarlo de nuevo',
    cambiarDif: 'Cambiar dificultad', resetear: '🔄 Reiniciar tablero',
    comoFunciona: 'Cómo funciona', reglas: 'Reglas',
    paso1: 'Muévete por la cuadrícula tocando casillas adyacentes',
    paso2: 'Cada casilla aplica una operación a tu puntuación (un solo uso)',
    paso3: 'Llega a CUALQUIER meta con la puntuación exacta',
    paso4: 'Puedes reiniciar el tablero si te atascas (mismas casillas)',
    tiempoInicial: 'Tiempo inicial', bonusPorTablero: 'Al completar',
    metasDisponibles: 'Metas', soloUna: 'alcanza solo 1 de 3',
    operaciones: 'Operaciones',
  },
  en: {
    titulo: 'NumPath', desc: 'Navigate the grid and reach a goal with the exact score',
    empezar: 'Start! →', salir: '← Exit',
    puntuacion: 'Score', meta: 'Goal', tiempo: 'Time',
    tableros: 'Boards', tiempoAgotado: 'Time is up!',
    compartir: '🔗 Share result', reintentar: 'Try again',
    cambiarDif: 'Change difficulty', resetear: '🔄 Reset board',
    comoFunciona: 'How it works', reglas: 'Rules',
    paso1: 'Move across the grid by tapping adjacent cells',
    paso2: 'Each cell applies a maths operation to your score (single use)',
    paso3: 'Reach ANY goal with the exact score',
    paso4: 'You can reset the board if you get stuck (same cells)',
    tiempoInicial: 'Starting time', bonusPorTablero: 'On completion',
    metasDisponibles: 'Goals', soloUna: 'reach just 1 of 3',
    operaciones: 'Operations',
  },
  ca: {
    titulo: 'NumPath', desc: 'Navega per la quadrícula i arriba a una meta amb la puntuació exacta',
    empezar: 'Comença! →', salir: '← Sortir',
    puntuacion: 'Puntuació', meta: 'Meta', tiempo: 'Temps',
    tableros: 'Taulers', tiempoAgotado: 'Temps esgotat!',
    compartir: '🔗 Compartir resultat', reintentar: 'Tornar-ho a provar',
    cambiarDif: 'Canviar dificultat', resetear: '🔄 Reiniciar tauler',
    comoFunciona: 'Com funciona', reglas: 'Regles',
    paso1: 'Mou-te per la quadrícula tocant caselles adjacents',
    paso2: 'Cada casella aplica una operació a la teva puntuació (un sol ús)',
    paso3: 'Arriba a QUALSEVOL meta amb la puntuació exacta',
    paso4: 'Pots reiniciar el tauler si et quedes encallat (mateixes caselles)',
    tiempoInicial: 'Temps inicial', bonusPorTablero: 'En completar',
    metasDisponibles: 'Metes', soloUna: 'arriba només a 1 de 3',
    operaciones: 'Operacions',
  },
}

function rng(min, max) { return min + Math.floor(Math.random() * (max - min + 1)) }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)] }

function buildOps(allowedTypes) {
  const pool = []
  for (const t of allowedTypes) pool.push(...(OP_POOL[t] || []))
  return pool
}

function generateBoard(size, allowedOps, startScore) {
  const ops = buildOps(allowedOps)
  const grid = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => {
      const op = pick(ops)
      return { op, label: op.label, used: false }
    })
  )
  grid[0][0] = { op: null, label: '', used: true, isStart: true }

  // Place 3 goals at random positions (not start)
  const goals = []
  while (goals.length < GOALS_COUNT) {
    const r = rng(1, size - 1), c = rng(0, size - 1)
    if (goals.some(g => g.r === r && g.c === c)) continue
    goals.push({ r, c })
  }

  // For each goal, simulate a random walk from (0,0) to compute a reachable target
  goals.forEach(g => {
    let score = startScore
    let cr = 0, cc = 0
    // Random-ish path: go right then down, with some variation
    const steps = []
    while (cr !== g.r || cc !== g.c) {
      if (cr < g.r && (cc >= g.c || Math.random() > 0.5)) { cr++; steps.push([cr, cc]) }
      else if (cc < g.c) { cc++; steps.push([cr, cc]) }
      else if (cr > g.r) { cr--; steps.push([cr, cc]) }
      else break
    }
    for (const [sr, sc] of steps) {
      const cell = grid[sr][sc]
      if (cell.op && !cell.isGoal) score = cell.op.fn(score)
    }
    grid[g.r][g.c] = { op: null, label: '', used: false, isGoal: true, target: score }
  })

  return grid
}

const EXAM_TOTAL = 10

function calificacion(aciertos, lang) {
  if (aciertos >= 9)  return { label: lang === 'ca' ? 'Excel·lent' : lang === 'en' ? 'Outstanding' : 'Sobresaliente', color: 'text-green-400' }
  if (aciertos >= 7)  return { label: lang === 'ca' ? 'Notable' : lang === 'en' ? 'Good' : 'Notable', color: 'text-blue-400' }
  if (aciertos === 6) return { label: lang === 'ca' ? 'Bé' : lang === 'en' ? 'Fair' : 'Bien', color: 'text-yellow-300' }
  if (aciertos === 5) return { label: lang === 'ca' ? 'Suficient' : lang === 'en' ? 'Pass' : 'Suficiente', color: 'text-orange-400' }
  return { label: lang === 'ca' ? 'Insuficient' : lang === 'en' ? 'Fail' : 'Insuficiente', color: 'text-red-400' }
}

const EXTRA_MAX = 60

export default function NumPath() {
  const navigate = useNavigate()
  const location = useLocation()
  const { lang, localPath, tr } = useLang()
  const { user } = useAuth()
  const u = UI[lang] || UI.es
  const en = lang === 'en'
  const ca = lang === 'ca'
  const dl = d => ca ? (d.labelCa || d.label) : en ? (d.labelEn || d.label) : d.label

  // Exam mode from study section
  const modoExamen = location.state?.modoExamen === true
  const examOps = location.state?.ops
  const examBackPath = location.state?.backPath

  // Daily mode
  const modoDaily = location.state?.modoDaily === true

  const [fase, setFase] = useState(modoExamen || modoDaily ? 'jugando' : 'intro')
  const [difId, setDifId] = useState('medio')
  const [grid, setGrid] = useState([])
  const [origGrid, setOrigGrid] = useState([])
  const [pos, setPos] = useState({ r: 0, c: 0 })
  const [score, setScore] = useState(10)
  const [startScore, setStartScore] = useState(10)
  const [timeLeft, setTimeLeft] = useState(60)
  const [boards, setBoards] = useState(0)
  const [flash, setFlash] = useState(null)
  const [levelKey, setLevelKey] = useState(0)

  // Exam state
  const [exRonda, setExRonda] = useState(1)
  const [exAciertos, setExAciertos] = useState(0)
  const [exHistorial, setExHistorial] = useState([])

  const timerRef = useRef(null)
  const timeRef = useRef(60)
  const extraRef = useRef(0) // segundos ganados: con tope, para que la partida se acabe
  const autoStarted = useRef(false)
  const dailySavedRef = useRef(false)
  const examGuardadoRef = useRef(false)
  const inicioRef = useRef(0)
  const boardsRef = useRef(0)

  const dif = DIFS[difId]
  const { espera, olvida } = useEsperas()

  function initBoard(d) {
    const dd = d || dif
    const ops = examOps || dd.ops
    const ss = rng(1, 20)
    const g = generateBoard(dd.size, ops, ss)
    setGrid(g.map(row => row.map(c => ({ ...c }))))
    setOrigGrid(g.map(row => row.map(c => ({ ...c }))))
    setPos({ r: 0, c: 0 })
    setScore(ss)
    setStartScore(ss)
    setFlash(null)
  }

  function resetBoard() {
    setGrid(origGrid.map(row => row.map(c => ({ ...c }))))
    setPos({ r: 0, c: 0 })
    setScore(startScore)
    setFlash(null)
  }

  function startGame(selectedDif) {
    olvida()
    const d = DIFS[selectedDif || difId]
    setDifId(selectedDif || difId)
    if (modoDaily) {
      timeRef.current = 30
      setTimeLeft(30)
    } else if (!modoExamen) {
      timeRef.current = d.time
      extraRef.current = 0
      setTimeLeft(d.time)
    }
    setBoards(0)
    boardsRef.current = 0
    setExRonda(1)
    setExAciertos(0)
    setExHistorial([])
    examGuardadoRef.current = false
    inicioRef.current = Date.now()
    initBoard(d)
    setFase('jugando')
    setLevelKey(k => k + 1)
  }

  // Auto-start for exam/daily mode
  useEffect(() => {
    if (!autoStarted.current && (modoExamen || modoDaily)) {
      autoStarted.current = true
      startGame(difId)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (fase !== 'jugando') return
    if (modoExamen) return // No timer in exam mode
    timerRef.current = setInterval(() => {
      timeRef.current -= 1
      setTimeLeft(timeRef.current)
      if (timeRef.current <= 0) {
        clearInterval(timerRef.current)
        saveOnEnd()
        if (modoDaily) { setFase('resultado') }
        else { setFase('fin') }
      }
    }, 1000)
    return () => clearInterval(timerRef.current)
  }, [fase, levelKey])

  // El examen se guarda al acabar, como los demás: sin esto, la tarea de NumPath
  // que manda un profesor se quedaba pendiente aunque el alumno la hiciera.
  function acabaExamen(aciertos) {
    setFase('resultado')
    if (!user || examGuardadoRef.current) return
    examGuardadoRef.current = true
    const pts = aciertos * 100
    saveActivity(user.uid, {
      type: 'examen', game: 'numpath', score: pts, aciertos, total: EXAM_TOTAL, passed: aciertos >= 5,
      timeSpent: Math.round((Date.now() - inicioRef.current) / 1000),
      coinsEarned: computeCoins('numpath', { score: pts }), userName: user.displayName, userPhoto: user.photoURL,
    }).catch(() => {})
  }

  function skipBoard() {
    if (!modoExamen) return
    setExHistorial(h => [...h, { passed: false }])
    if (exRonda >= EXAM_TOTAL) {
      acabaExamen(exAciertos)
    } else {
      setExRonda(r => r + 1)
      initBoard()
    }
  }

  function move(nr, nc) {
    if (fase !== 'jugando' || !grid.length) return
    const size = dif.size
    if (nr < 0 || nr >= size || nc < 0 || nc >= size) return
    if (Math.abs(nr - pos.r) + Math.abs(nc - pos.c) !== 1) return
    if (!grid[nr] || !grid[nr][nc]) return

    const cell = grid[nr][nc]
    let newScore = score

    if (cell.op && !cell.used) {
      newScore = cell.op.fn(score)
      const newGrid = grid.map(row => row.map(c => ({ ...c })))
      newGrid[nr][nc] = { ...cell, used: true, label: '' }
      setGrid(newGrid)
    }

    setScore(newScore)
    setPos({ r: nr, c: nc })

    if (cell.isGoal && newScore === cell.target) {
      setFlash('correct')
      const newGrid = grid.map(row => row.map(c => ({ ...c })))
      newGrid[nr][nc] = { ...newGrid[nr][nc], cleared: true }
      setGrid(newGrid)

      const cleared = newGrid.flat().filter(c => c.isGoal && c.cleared).length
      const needed = modoExamen || modoDaily ? 1 : dif.goalsNeeded
      if (cleared >= needed) {
        if (modoExamen) {
          const newAciertos = exAciertos + 1
          setExAciertos(newAciertos)
          setExHistorial(h => [...h, { passed: true }])
          if (exRonda >= EXAM_TOTAL) {
            espera(() => acabaExamen(newAciertos), 800)
          } else {
            setExRonda(r => r + 1)
            espera(() => { initBoard(); setFlash(null) }, 800)
          }
        } else if (modoDaily) {
          setBoards(1); boardsRef.current = 1
          espera(() => setFase('resultado'), 800)
        } else {
          const extra = bonusConTope(dif.bonus, extraRef.current, EXTRA_MAX)
          extraRef.current += extra
          timeRef.current += extra
          setTimeLeft(timeRef.current)
          setBoards(b => { boardsRef.current = b + 1; return b + 1 })
          espera(() => { initBoard(); setFlash(null) }, 800)
        }
      } else {
        espera(() => setFlash(null), 500)
      }
    } else if (cell.isGoal) {
      setFlash('wrong')
      espera(() => setFlash(null), 400)
    }
  }

  const handleKey = useCallback((e) => {
    if (fase !== 'jugando' || !grid.length) return
    const map = { ArrowUp: [-1,0], ArrowDown: [1,0], ArrowLeft: [0,-1], ArrowRight: [0,1] }
    const d = map[e.key]
    if (d) { e.preventDefault(); move(pos.r + d[0], pos.c + d[1]) }
  }, [fase, pos, score, grid, difId])

  useEffect(() => {
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handleKey])

  useArranqueDirecto(() => startGame())

  // ── INTRO ─────────────────────────────────────────────────────────────────
  if (fase === 'intro') {
    const d = DIFS[difId]
    return (
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-8">
        <SEOHead title={en?'NumPath — Maths Strategy Grid Game':ca?'NumPath — Joc d\'Estratègia Matemàtica en Quadrícula':'NumPath — Juego de Estrategia Matemática en Cuadrícula'} description={en?'Navigate a grid of maths operations and reach goal cells with the exact score. Plan your route — each cell is single-use.':ca?'Navega per una quadrícula d\'operacions matemàtiques i arriba a les caselles meta. Cada casella és d\'un sol ús.':'Navega por una cuadrícula de operaciones matemáticas y llega a las casillas meta con la puntuación exacta. Cada casilla es de un solo uso.'} path={en?'/en/juegos/numpath':ca?'/ca/juegos/numpath':'/juegos/numpath'} lang={lang} />
        <div className="max-w-md w-full">
          <Link to={localPath('/juegos')}
            className="text-center text-white/30 hover:text-white/60 text-sm mb-6 flex items-center gap-1 transition-colors">
            <DondeVuelve to={localPath('/juegos')} />
          </Link>
          <CabeceraJuego slug="numpath" titulo={u.titulo} sub={u.desc} />


          <div className="flex gap-2 p-1 bg-white/5 border border-white/10 rounded-xl mb-5 w-fit mx-auto">
            {Object.entries(DIFS).map(([id, dd], i) => (
              <button key={id} onClick={() => setDifId(id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  difId === id ? 'bg-white/15 text-white shadow-sm' : 'text-white/40 hover:text-white/70'
                }`}>
                <NivelBarras clave={id} i={i} />{dl(dd)}
              </button>
            ))}
          </div>



          <button onClick={() => startGame(difId)}
            className="w-full py-4 bg-[#EDAE49] hover:bg-amber-300 text-black font-black text-xl rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-amber-500/30">
            {u.empezar}
          </button>
          <ComoSeJuega>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-5 space-y-2.5 text-sm">
            <p className="text-white/40 text-xs font-semibold uppercase tracking-widest">{u.reglas}</p>
            {[
              ['⏱️', u.tiempoInicial, `${d.time}s`],
              ['🎁', u.bonusPorTablero, `+${d.bonus}s (máx. ${EXTRA_MAX}s)`],
              ['🎯', u.metasDisponibles, d.goalsNeeded === 1 ? `3 — ${u.soloUna}` : `3 — ${lang === 'ca' ? `arriba a ${d.goalsNeeded}` : lang === 'en' ? `reach ${d.goalsNeeded}` : `alcanza ${d.goalsNeeded}`}`],
              ['🔢', u.operaciones, d.ops.join(' ')],
              ['📐', 'Grid', `${d.size}×${d.size}`],
            ].map(([e, k, v]) => (
              <div key={k} className="flex items-start justify-between gap-2">
                <span className="text-white/40 shrink-0">{e} {k}</span>
                <span className="text-white font-semibold text-right">{v}</span>
              </div>
            ))}
          </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-7">
            <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-3">{u.comoFunciona}</p>
            <div className="space-y-2">
              {[['🎮', u.paso1], ['🔢', u.paso2], ['🎯', u.paso3], ['♻️', u.paso4]].map(([e, t]) => (
                <div key={t} className="flex items-start gap-3 text-sm text-white/50">
                  <IconoIntro emoji={e} />
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </div>
          </ComoSeJuega>
        </div>
      </div>
    )
  }

  // Save score on game end — inside fase change handlers instead of useEffect
  function saveOnEnd() {
    if (!user) return
    const b = boardsRef.current
    const pts = b * 100
    if (pts > 0) saveActivity(user.uid, { type: 'juego', game: 'numpath', score: pts, passed: true, timeSpent: 0, coinsEarned: computeCoins('numpath', { score: pts }), userName: user.displayName, userPhoto: user.photoURL }).catch(() => {})
  }

  // ── RESULTADO (exam/daily) ─────────────────────────────────────────────────
  if (fase === 'resultado') {
    if (modoDaily) {
      const won = boards > 0
      if (user && !dailySavedRef.current) {
        dailySavedRef.current = true
        saveDailyChallenge(user.uid, won).catch(() => {})
      }
      return (
        <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-8">
          <div className="max-w-md w-full">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center mb-4">
              <div className="text-5xl mb-3">{won ? '🎉' : '😬'}</div>
              <h2 className="text-2xl font-black text-white mb-1">{won ? (ca ? 'Resolt!' : en ? 'Solved!' : '¡Resuelto!') : (ca ? 'No ha estat aquest cop' : en ? 'Not this time' : 'No ha sido esta vez')}</h2>
              <p className="text-white/40 text-sm mb-4">{ca ? 'Repte diari NumPath' : en ? 'NumPath daily challenge' : 'Reto diario NumPath'}</p>
              {won && <p className="text-amber-400 font-bold text-lg">💰 +1000 {ca ? 'monedes' : en ? 'coins' : 'monedas'}</p>}
            </div>
            <Link to={localPath('/diaria')}
              className="block text-center w-full bg-[#EDAE49] hover:bg-amber-300 text-black font-black py-3 rounded-xl transition-all mb-2">
              {ca ? '← Tornar al Repte Diari' : en ? '← Back to Daily Challenge' : '← Volver al Reto Diario'}
            </Link>
            <Link to={localPath('/juegos')}
              className="block text-center w-full text-white/40 hover:text-white/70 text-sm py-2 transition">
              {ca ? 'Anar a Jocs' : en ? 'Go to Games' : 'Ir a Juegos'}
            </Link>
          </div>
        </div>
      )
    }

    const aprobado = exAciertos >= 5
    const cal = calificacion(exAciertos, lang)
    const monedas = computeCoins('numpath', { score: exAciertos * 100 })
    return (
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-8">
        <div className="max-w-md w-full">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center mb-4">
            <div className="text-5xl mb-3">{aprobado ? '🎉' : '😬'}</div>
            <div className={`text-xs uppercase tracking-widest font-semibold mb-1 ${aprobado ? 'text-green-400' : 'text-red-400'}`}>
              {aprobado ? (ca ? 'Aprovat' : en ? 'Passed' : 'Aprobado') : (ca ? 'Suspès' : en ? 'Failed' : 'Suspenso')}
            </div>
            <h2 className="text-2xl font-black text-white mb-1">{cal.label}</h2>
            <p className={`text-5xl font-black mb-1 ${cal.color}`}>{exAciertos}/{EXAM_TOTAL}</p>
            <p className="text-white/40 text-sm">{ca ? 'Taulers resolts a l\'examen NumPath' : en ? 'Boards solved in the NumPath exam' : 'Tableros resueltos en el examen NumPath'}</p>
            {user && monedas > 0 && <p className="text-amber-400 font-bold mt-2">💰 +{monedas} {tr({ es: 'monedas', en: 'coins', ca: 'monedes' })}</p>}
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-5">
            <p className="text-white/30 text-xs uppercase tracking-widest mb-3 font-semibold">{ca ? 'Detall per tauler' : en ? 'Detail per board' : 'Detalle por tablero'}</p>
            <div className="flex gap-2 flex-wrap">
              {exHistorial.map((h, i) => (
                <div key={i} className={`flex items-center justify-center w-8 h-8 rounded-full border-2 text-xs font-bold ${
                  h.passed ? 'bg-green-400/20 border-green-400 text-green-400' : 'bg-red-400/20 border-red-400 text-red-400'
                }`}>{i + 1}</div>
              ))}
            </div>
          </div>

          <button onClick={() => { setExRonda(1); setExAciertos(0); setExHistorial([]); startGame(difId) }}
            className="w-full py-3 bg-[#EDAE49] hover:bg-amber-300 text-black font-black rounded-2xl transition-all mb-2">
            {ca ? 'Repetir examen' : en ? 'Retake exam' : 'Repetir examen'}
          </button>
          <Link to={examBackPath ? localPath(examBackPath) : localPath('/estudiar/matematicas')}
            className="block text-center w-full py-3 text-white/40 hover:text-white/70 text-sm transition-colors">
            {ca ? '← Tornar al tema' : en ? '← Back to topic' : '← Volver al tema'}
          </Link>
        </div>
      </div>
    )
  }

  // ── FIN (free play) ──────────────────────────────────────────────────────
  if (fase === 'fin') {
    const shareText = `He completado ${boards} tableros en NumPath 🧮 — ¿puedes superarme? https://tuthor.es/juegos/numpath`
    return (
      <GameEndScreen
        game="numpath"
        emoji="🧮"
        title={`${u.tiempoAgotado} · ${dl(dif)}`}
        score={boards * 100}
        stats={[{ label: u.tableros, value: boards, emoji: '🧮' }]}
        shareText={shareText}
        onPlayAgain={() => startGame(difId)}
        playAgainLabel={u.reintentar}
        secondaryActions={[{ label: u.cambiarDif, onClick: () => setFase('intro') }]}
        user={user} lang={lang}
      />
    )
  }

  // ── JUGANDO ───────────────────────────────────────────────────────────────
  if (!grid.length) return <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-4rem)]"><p className="text-white/30">...</p></div>
  const size = dif.size
  const timerPct = Math.min(100, (timeLeft / 30) * 100)
  const timerColor = timeLeft > 20 ? 'bg-green-400' : timeLeft > 10 ? 'bg-yellow-400' : 'bg-red-500 animate-pulse'
  const needed = modoExamen || modoDaily ? 1 : dif.goalsNeeded

  return (
    <div className="relative z-10 flex flex-col min-h-[calc(100vh-4rem)] px-3 py-3 max-w-lg mx-auto w-full">

      {!modoExamen && !modoDaily && (
        <HudPartida niveles={NIVELES_HUD} nivel={difId} onCambiarNivel={startGame} puntos={boards} racha={boards} unidad={u.tableros.toLowerCase()}
          extra={needed > 1 && <span className="text-amber-400 text-sm font-bold">🎯 {grid.flat().filter(c => c.isGoal && c.cleared).length}/{needed}</span>}
          restante={timeLeft} total={dif.time} onTerminar={() => { olvida(); saveOnEnd(); setFase('fin') }} />
      )}
      {(modoExamen || modoDaily) && (
        <div className="flex items-center justify-between mb-2">
          <button onClick={() => modoExamen ? navigate(examBackPath ? localPath(examBackPath) : -1) : setFase('intro')} className="text-white/40 hover:text-white/70 text-sm transition-colors">
            {u.salir}
          </button>
          <div className="flex items-center gap-3 text-sm text-white/50">
            {modoExamen ? (
              <span className="text-white font-bold tabular-nums">{ca ? 'Tauler' : en ? 'Board' : 'Tablero'} {exRonda}/{EXAM_TOTAL}</span>
            ) : (
              <span className="text-white font-bold tabular-nums">🧮 {boards}</span>
            )}
          </div>
        </div>
      )}

      {/* Exam progress dots */}
      {modoExamen && (
        <div className="flex gap-1.5 mb-2 justify-center">
          {exHistorial.map((h, i) => (
            <div key={i} className={`w-3 h-3 rounded-full ${h.passed ? 'bg-green-400' : 'bg-red-400'}`} />
          ))}
          <div className="w-3 h-3 rounded-full border border-white/40 bg-white/10" />
          {Array.from({ length: EXAM_TOTAL - exHistorial.length - 1 }).map((_, i) => (
            <div key={`p-${i}`} className="w-3 h-3 rounded-full border border-white/10" />
          ))}
        </div>
      )}

      {modoDaily && (
        <div className="mb-2">
          <div className="flex justify-between text-xs text-white/40 mb-1">
            <span>{u.tiempo}</span>
            <span className={`font-bold tabular-nums ${timeLeft <= 10 ? 'text-red-400' : ''}`}>{timeLeft}s</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div className={`h-full rounded-full transition-all duration-1000 ${timerColor}`}
              style={{ width: `${timerPct}%` }} />
          </div>
        </div>
      )}

      <div className={`text-center mb-2 py-2 rounded-xl border-2 transition-all duration-200 ${
        flash === 'correct' ? 'border-green-400 bg-green-500/20' :
        flash === 'wrong' ? 'border-red-400 bg-red-500/20' :
        'border-white/10 bg-white/5'
      }`}>
        <p className="text-white/30 text-[10px] uppercase tracking-widest">{u.puntuacion}</p>
        <p className="text-white font-black text-3xl tabular-nums leading-none">{score}</p>
      </div>

      {/* Se entra jugando, sin pasar por la presentación: la regla va aquí */}
      {!modoExamen && (
        <p className="text-white/60 text-xs text-center px-2 mb-1">
          {tr({ es: 'Toca una casilla vecina: su operación cambia tu puntuación. Llega a una meta con su número exacto.', en: 'Tap a neighbouring square: its operation changes your score. Reach a goal with its exact number.', ca: 'Toca una casella veïna: la seva operació canvia la teva puntuació. Arriba a una meta amb el seu nombre exacte.' })}
        </p>
      )}

      <div className="flex-1 flex items-center justify-center">
        <div className="grid gap-1 w-full" style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>
          {grid.map((row, r) =>
            row.map((cell, c) => {
              const isPlayer = pos.r === r && pos.c === c
              const isAdj = Math.abs(r - pos.r) + Math.abs(c - pos.c) === 1
              const isGoal = cell.isGoal

              let bg = 'bg-white/5 border-white/10'
              let text = 'text-white/60'

              const isCleared = cell.isGoal && cell.cleared

              if (isPlayer) { bg = 'bg-violet-600 border-violet-400'; text = 'text-white' }
              else if (isCleared) { bg = 'bg-green-500/20 border-green-500/30'; text = 'text-green-400' }
              else if (isGoal) { bg = 'bg-amber-500/20 border-amber-500/40'; text = 'text-amber-300' }
              else if (cell.used) { bg = 'bg-white/3 border-white/5'; text = 'text-white/15' }
              else if (isAdj) { bg = 'bg-white/10 border-white/20 hover:bg-white/15'; text = 'text-white/80' }

              return (
                <button
                  key={`${r}-${c}`}
                  onClick={() => move(r, c)}
                  className={`relative border rounded-lg sm:rounded-xl flex flex-col items-center justify-center transition-all duration-150 ${bg} ${text} ${
                    isAdj && !isPlayer ? 'cursor-pointer hover:scale-105 active:scale-95' : isPlayer ? 'scale-105 shadow-lg shadow-violet-500/40 z-10' : 'cursor-default'
                  }`}
                  style={{ aspectRatio: '1' }}
                >
                  {isPlayer && <span className={size > 5 ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'}>🧑</span>}
                  {isCleared && !isPlayer && <span className="text-base">✓</span>}
                  {isGoal && !isCleared && !isPlayer && (
                    <>
                      <span className="text-[9px] sm:text-xs uppercase font-bold opacity-70 leading-none mb-0.5">{u.meta}</span>
                      <span className={`font-black leading-none ${size > 5 ? 'text-sm sm:text-xl' : 'text-lg sm:text-2xl'}`}>{cell.target}</span>
                    </>
                  )}
                  {!isGoal && !isPlayer && !cell.isStart && (
                    <span className={`font-bold ${size > 5 ? 'text-xs sm:text-lg' : 'text-base sm:text-xl'} ${cell.used ? 'opacity-20' : ''}`}>{cell.label}</span>
                  )}
                </button>
              )
            })
          )}
        </div>
      </div>

      <div className={`mt-2 flex gap-2 ${modoExamen ? '' : ''}`}>
        <button onClick={resetBoard}
          className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white/50 hover:text-white/80 font-bold text-sm rounded-xl transition-all">
          {u.resetear}
        </button>
        {modoExamen && (
          <button onClick={skipBoard}
            className="py-2.5 px-4 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 font-bold text-sm rounded-xl transition-all">
            {ca ? 'Saltar →' : en ? 'Skip →' : 'Saltar →'}
          </button>
        )}
      </div>
    </div>
  )
}
