// Cuentas para practicar DENTRO de las páginas de cálculo (sumas y restas,
// multiplicaciones, divisiones): se generan, se corrigen y se explican paso a
// paso con el mismo método que cuenta la página. Las pinta PracticaCuentas.
//
// Las tres salen siempre con la dificultad que se busca en Google: sumas y
// restas «llevando», multiplicar y dividir «por dos cifras».

// Niveles de cada página: cuántas cifras tiene el número de abajo (o, en sumas
// y restas, los dos).
export const NIVELES_CUENTA = {
  'sumas-restas': [2, 3],
  multiplicaciones: [1, 2, 3],
  divisiones: [1, 2],
}

const entre = (rand, min, max) => min + Math.floor(rand() * (max - min + 1))
// Un número de `n` cifras sin ceros (un 0 en medio es otro paso que explicar)
const sinCeros = (rand, n) => Number(Array.from({ length: n }, () => entre(rand, 1, 9)).join(''))
const cifras = n => String(n).split('').map(Number)

// { op, a, b, res, resto? } — `resto` solo en las divisiones
export function nuevaCuenta(modo, nivel, rand = Math.random) {
  if (modo === 'divisiones') {
    const b = nivel === 1 ? entre(rand, 2, 9) : entre(rand, 12, 98)
    const res = nivel === 1 ? entre(rand, 12, 320) : entre(rand, 12, 98)
    const resto = rand() < 0.5 ? 0 : entre(rand, 1, b - 1)
    return { op: '÷', a: b * res + resto, b, res, resto }
  }
  if (modo === 'multiplicaciones') {
    const a = sinCeros(rand, nivel === 1 ? entre(rand, 2, 3) : nivel === 2 ? 2 : 3)
    const b = nivel === 1 ? entre(rand, 3, 9) : sinCeros(rand, nivel)
    return { op: '×', a, b, res: a * b }
  }
  // Sumas y restas: siempre con llevada en las unidades
  for (;;) {
    const a = entre(rand, 10 ** (nivel - 1) + 2, 10 ** nivel - 1)
    const b = entre(rand, 10 ** (nivel - 1) + 2, 10 ** nivel - 1)
    if (rand() < 0.5) {
      if (a % 10 + b % 10 >= 10) return { op: '+', a, b, res: a + b }
    } else if (a > b && a % 10 < b % 10) return { op: '−', a, b, res: a - b }
  }
}

export const esCorrecta = (c, res, resto = '0') => Number(res) === c.res && String(res).trim() !== '' && (c.op !== '÷' || Number(resto || 0) === c.resto)

// ── El examen de práctica de cada operación ──────────────────────────────────
// Entre qué números salen las cuentas en cada nivel. En ÷ son el divisor y el
// resultado: siempre da exacta.
export const NUMEROS_EXAMEN = {
  primaria:     { '+': [[1, 10], [1, 10]],       '-': [[2, 10], [1, 10]],       '×': [[2, 10], [2, 10]],  '÷': [[2, 10], [2, 10]] },
  eso:          { '+': [[12, 99], [12, 99]],     '-': [[21, 99], [12, 99]],     '×': [[12, 99], [3, 9]],  '÷': [[3, 9], [12, 99]] },
  bachillerato: { '+': [[112, 989], [112, 989]], '-': [[212, 989], [112, 989]], '×': [[12, 99], [12, 39]], '÷': [[12, 39], [12, 99]] },
}

export function cuentaExamen(op, nivel, rand = Math.random) {
  const [[a1, a2], [b1, b2]] = NUMEROS_EXAMEN[nivel][op]
  const x = entre(rand, a1, a2), y = entre(rand, b1, op === '-' ? Math.min(b2, x) : b2)
  if (op === '÷') return { op, a: x * y, b: x, resp: y }
  return { op, a: x, b: y, resp: op === '+' ? x + y : op === '-' ? x - y : x * y }
}

// Las cuentas de un examen: ninguna repetida
export function examenCuentas(ops, nivel, total, rand = Math.random) {
  const cuentas = new Map()
  while (cuentas.size < total) {
    const c = cuentaExamen(ops[entre(rand, 0, ops.length - 1)], nivel, rand)
    cuentas.set(c.a + c.op + c.b, c)
  }
  return [...cuentas.values()]
}

// ── Los pasos, columna a columna ─────────────────────────────────────────────
export function pasosSuma(a, b) {
  const x = cifras(a).reverse(), y = cifras(b).reverse(), pasos = []
  let lleva = 0
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const total = (x[i] ?? 0) + (y[i] ?? 0) + lleva
    pasos.push({ x: x[i] ?? 0, y: y[i] ?? 0, lleva, total, pone: total % 10, sigue: total >= 10 ? 1 : 0 })
    lleva = pasos.at(-1).sigue
  }
  return pasos
}

// Restar «llevando»: si no se puede, se suman 10 arriba y 1 abajo en la siguiente
export function pasosResta(a, b) {
  const x = cifras(a).reverse(), y = cifras(b).reverse(), pasos = []
  let lleva = 0
  for (let i = 0; i < x.length; i++) {
    const quita = (y[i] ?? 0) + lleva, sigue = x[i] < quita ? 1 : 0, arriba = x[i] + 10 * sigue
    pasos.push({ x: x[i], y: y[i] ?? 0, lleva, quita, arriba, pone: arriba - quita, sigue })
    lleva = sigue
  }
  return pasos
}

// Restar «pidiendo prestado», el método de los colegios ingleses: 503 = 400 + 90 + 13
export function prestamo(a, b) {
  const t = cifras(a).reverse(), y = cifras(b).reverse()
  for (let i = 0; i < t.length; i++) if (t[i] < (y[i] ?? 0)) { t[i] += 10; t[i + 1] -= 1; if (t[i + 1] < 0) { let j = i + 1; while (t[j] < 0) { t[j] += 10; t[j + 1] -= 1; j++ } } }
  return t
}

export function pasosDivision(a, b) {
  const d = cifras(a), pasos = []
  let parcial = 0, i = 0
  while (i < d.length && parcial < b) parcial = parcial * 10 + d[i++]
  for (;;) {
    const veces = Math.floor(parcial / b), sobra = parcial - veces * b
    pasos.push({ parcial, baja: pasos.length ? d[i - 1] : null, veces, producto: veces * b, sobra })
    if (i >= d.length) return pasos
    parcial = sobra * 10 + d[i++]
  }
}

const COLUMNA = {
  es: ['Unidades', 'Decenas', 'Centenas', 'Millares'], en: ['Ones', 'Tens', 'Hundreds', 'Thousands'], ca: ['Unitats', 'Desenes', 'Centenes', 'Milers'],
}

// La explicación, una frase por paso.
export function explicaCuenta(c, lang = 'es') {
  const L = COLUMNA[lang] ? lang : 'es', tr = o => o[L], { a, b } = c
  if (c.op === '+') {
    const p = pasosSuma(a, b)
    return p.map((s, i) => {
      const suma = `${COLUMNA[L][i]}: ${s.x} + ${s.y}${s.lleva ? ' + 1' : ''} = ${s.total}`
      if (!s.sigue || i === p.length - 1) return suma + '.'
      return tr({ es: `${suma}. Pones ${s.pone} y te llevas 1.`, en: `${suma}. Write ${s.pone} and carry 1.`, ca: `${suma}. Poses ${s.pone} i en portes 1.` })
    })
  }
  if (c.op === '−') {
    if (L === 'en') {
      const t = prestamo(a, b), y = cifras(b).reverse()
      return [`Exchange: ${a} = ${t.map((x, i) => x * 10 ** i).reverse().filter(Boolean).join(' + ')}.`,
        ...t.map((x, i) => (i === t.length - 1 && !x ? null : `${COLUMNA.en[i]}: ${x} − ${y[i] ?? 0} = ${x - (y[i] ?? 0)}.`)).filter(Boolean)]
    }
    return pasosResta(a, b).map((s, i) => {
      const quien = `${COLUMNA[L][i]}: `, llevas = s.lleva ? tr({ es: `${s.y} y 1 que llevas son ${s.quita}. `, ca: `${s.y} i 1 que en portes fan ${s.quita}. ` }) : ''
      if (!s.sigue) return `${quien}${llevas}${s.arriba} − ${s.quita} = ${s.pone}.`
      return quien + llevas + tr({
        es: `${llevas ? 'A' : 'a'} ${s.x} no le puedes quitar ${s.quita}, así que ${s.arriba} − ${s.quita} = ${s.pone} y te llevas 1.`,
        ca: `${llevas ? 'A' : 'a'} ${s.x} no li pots treure ${s.quita}, així que ${s.arriba} − ${s.quita} = ${s.pone} i en portes 1.`,
      })
    })
  }
  if (c.op === '×') {
    // Por una cifra se separa el de arriba; por más, una fila por cada cifra de abajo
    const una = b < 10, partes = cifras(una ? a : b).reverse().map((x, i) => x * 10 ** i)
    const filas = partes.map(x => ({ t: una ? `${x} × ${b}` : `${a} × ${x}`, r: x * (una ? b : a) }))
    return [...filas.map(f => `${f.t} = ${f.r}.`), tr({ es: 'Se suman: ', en: 'Add them up: ', ca: 'Se sumen: ' }) + `${filas.map(f => f.r).join(' + ')} = ${c.res}.`]
  }
  const pasos = pasosDivision(a, b)
  return [
    ...pasos.map((s, i) => {
      const coge = i ? tr({ es: `Baja el ${s.baja}: ${s.parcial}.`, en: `Bring down the ${s.baja}: ${s.parcial}.`, ca: `Baixa el ${s.baja}: ${s.parcial}.` }) : tr({ es: `Coge ${s.parcial}.`, en: `Take ${s.parcial}.`, ca: `Agafa ${s.parcial}.` })
      if (!s.veces) return tr({ es: `${coge} ${b} no cabe ninguna vez: pones 0.`, en: `${coge} ${b} does not go into it: write 0.`, ca: `${coge} ${b} no hi cap cap vegada: poses 0.` })
      const sobra = tr({ es: s.sobra ? ` y ${s.sobra === 1 ? 'sobra' : 'sobran'} ${s.sobra}` : ' y no sobra nada', en: s.sobra ? ` with ${s.sobra} left over` : ' with nothing left over', ca: s.sobra ? ` i ${s.sobra === 1 ? 'en sobra' : 'en sobren'} ${s.sobra}` : ' i no sobra res' })
      return tr({
        es: `${coge} ${b} cabe ${s.veces} ${s.veces === 1 ? 'vez' : 'veces'} (${s.producto})${sobra}.`,
        en: `${coge} ${b} goes into it ${s.veces === 1 ? 'once' : s.veces === 2 ? 'twice' : s.veces + ' times'} (${s.producto})${sobra}.`,
        ca: `${coge} ${b} hi cap ${s.veces} ${s.veces === 1 ? 'vegada' : 'vegades'} (${s.producto})${sobra}.`,
      })
    }),
    tr({ es: 'Prueba: ', en: 'Check: ', ca: 'Prova: ' }) + `${b} × ${c.res}${c.resto ? ' + ' + c.resto : ''} = ${a}.`,
  ]
}
