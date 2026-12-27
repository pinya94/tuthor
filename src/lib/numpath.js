// Lógica compartida del tablero de NumPath: generación del tablero y catálogo
// de operaciones. La usan tanto el juego completo (src/pages/NumPath.jsx, con
// Math.random) como el widget del reto diario (components/NumPathBoard.jsx),
// que le pasa un generador determinista (makeRng(dia) de fuerzaNeta.js) para
// que todo el mundo reciba el mismo tablero ese día — mismo patrón que
// fuerzaNeta.js/balanza.js con sus genRound().
export const OP_POOL = {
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

function buildOps(allowedTypes) {
  const pool = []
  for (const t of allowedTypes) pool.push(...(OP_POOL[t] || []))
  return pool
}

// `rand` es la fuente de aleatoriedad (Math.random por defecto, o una
// determinista tipo makeRng(seed)) — misma forma que fuerzaNeta.js/balanza.js.
export function generateBoard(size, allowedOps, startScore, goalsCount = 3, rand = Math.random) {
  const ops = buildOps(allowedOps)
  const pick = arr => arr[Math.floor(rand() * arr.length)]
  const rng = (min, max) => min + Math.floor(rand() * (max - min + 1))

  const grid = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => {
      const op = pick(ops)
      return { op, label: op.label, used: false }
    })
  )
  grid[0][0] = { op: null, label: '', used: true, isStart: true }

  // Las metas, puestas antes de calcular su número: ya no tienen operación. Si
  // no, el camino a una contaba la de otra y no había forma de llegar con él.
  const goals = []
  while (goals.length < goalsCount) {
    const r = rng(1, size - 1), c = rng(0, size - 1)
    if (goals.some(g => g.r === r && g.c === c)) continue
    goals.push({ r, c })
    grid[r][c] = { op: null, label: '', used: false, isGoal: true }
  }

  // Para cada meta, simula un camino desde (0,0) para calcular una
  // puntuación objetivo que sea alcanzable de verdad.
  goals.forEach(g => {
    let score = startScore
    let cr = 0, cc = 0
    const steps = []
    while (cr !== g.r || cc !== g.c) {
      if (cr < g.r && (cc >= g.c || rand() > 0.5)) { cr++; steps.push([cr, cc]) }
      else if (cc < g.c) { cc++; steps.push([cr, cc]) }
      else if (cr > g.r) { cr--; steps.push([cr, cc]) }
      else break
    }
    for (const [sr, sc] of steps) {
      const cell = grid[sr][sc]
      if (cell.op) score = cell.op.fn(score)
    }
    grid[g.r][g.c].target = score
  })

  return grid
}

// Ronda de un solo tablero y una sola meta para el reto diario — tamaño y
// operaciones fijas en dificultad "medio", igual que el resto de retos
// diarios generan una única ronda determinista con makeRng(dia).
export function genRound(rand = Math.random) {
  const size = 5
  return { size, grid: generateBoard(size, ['+', '-', '×'], 0, 1, rand) }
}

// ── El examen: diez tableros con las operaciones de un tema ──────────────────
// Cada nivel, sus números. Las metas están a `pasos` casillas de la salida, valen
// de 2 al tope y se puede llegar a las tres sin una división inexacta ni un
// número negativo. No valen lo mismo por todos los caminos: hay que calcular.
const EXAMEN = {
  primaria: {
    tope: 100, pasos: [3, 4], numeros: { '+': [1, 2, 3, 5, 7, 10], '-': [1, 2, 3, 5], '×': [2, 3, 5], '÷': [2, 3] },
    salida: { '+': [1, 20], '-': [25, 60], '+-': [15, 40], '×': [2, 9], '÷': [24, 96, 12], '×÷': [12, 60, 12], '+-×÷': [6, 30] },
  },
  eso: {
    tope: 1000, pasos: [4, 6], numeros: { '+': [6, 9, 12, 15, 25, 40], '-': [6, 9, 12, 15, 25], '×': [2, 3, 4, 5], '÷': [2, 3, 4, 5] },
    salida: { '+': [20, 150], '-': [150, 400], '+-': [60, 200], '×': [2, 12], '÷': [120, 960, 60], '×÷': [60, 300, 60], '+-×÷': [20, 120] },
  },
  bachillerato: {
    tope: 9999, pasos: [5, 7], numeros: { '+': [35, 48, 75, 99, 125, 150], '-': [35, 48, 75, 99, 125], '×': [2, 3, 4, 5, 6, 8], '÷': [2, 3, 4, 5, 6, 8] },
    salida: { '+': [150, 800], '-': [800, 2000], '+-': [300, 900], '×': [6, 25], '÷': [720, 9720, 360], '×÷': [120, 1200, 120], '+-×÷': [60, 400] },
  },
}
const CUENTA = { '+': (s, n) => s + n, '-': (s, n) => s - n, '×': (s, n) => s * n, '÷': (s, n) => Math.floor(s / n) }

// Con qué números se llega a (r, c) sin volver atrás. Los caminos con una
// división inexacta o que se salen de 1 a `tope` no cuentan.
function llegadas(grid, r, c, salida, tope) {
  const res = []
  const anda = (i, j, s) => {
    if (i === r && j === c) { res.push(s); return }
    for (const [y, x] of [[i + 1, j], [i, j + 1]]) {
      if (y > r || x > c) continue
      const { op } = grid[y][x]
      if (op?.tipo === '÷' && s % op.n) continue
      const nuevo = op ? op.fn(s) : s
      if (nuevo >= 1 && nuevo <= tope) anda(y, x, nuevo)
    }
  }
  anda(0, 0, salida)
  return res
}

// { grid, salida }: el tablero y el número del que se parte
export function tableroExamen(tipos, nivel, rand = Math.random) {
  const { tope, pasos: [cerca, lejos], numeros, salida: rangos } = EXAMEN[nivel]
  const [desde, hasta, salto = 1] = rangos[tipos.join('')]
  const size = 5
  const al = n => Math.floor(rand() * n)
  const ops = tipos.flatMap(tipo => numeros[tipo].map(n => ({ tipo, n, label: `${tipo}${n}`, fn: s => CUENTA[tipo](s, n) })))
  const sitios = Array.from({ length: size * size }, (_, k) => ({ r: Math.floor(k / size), c: k % size }))
    .filter(({ r, c }) => r > 0 && c > 0 && r + c >= cerca && r + c <= lejos)

  for (;;) {
    const grid = Array.from({ length: size }, () => Array.from({ length: size }, () => {
      const op = ops[al(ops.length)]
      return { op, label: op.label, used: false }
    }))
    grid[0][0] = { op: null, label: '', used: true, isStart: true }
    const libres = [...sitios]
    const metas = Array.from({ length: 3 }, () => libres.splice(al(libres.length), 1)[0])
    for (const { r, c } of metas) grid[r][c] = { op: null, label: '', used: false, isGoal: true }

    for (let intento = 0; intento < 20; intento++) {
      const salida = desde + salto * al(Math.floor((hasta - desde) / salto) + 1)
      const numeros = metas.map(({ r, c }) => {
        const posibles = [...new Set(llegadas(grid, r, c, salida, tope))]
        const buenos = posibles.filter(n => n > 1)
        return posibles.length > 1 && buenos.length ? buenos[al(buenos.length)] : null
      })
      if (numeros.includes(null)) continue
      metas.forEach(({ r, c }, k) => { grid[r][c].target = numeros[k] })
      return { grid, salida }
    }
  }
}
