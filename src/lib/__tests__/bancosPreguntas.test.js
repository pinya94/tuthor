// Integridad de los bancos de preguntas de examen (src/data/*.js).
//
// Son 1.249 preguntas escritas a mano, en tres idiomas, repartidas en 56
// ficheros que se editan por tandas y meses aparte. Nada las validaba: un
// despiste no da error, da una pregunta rota que solo se descubre cuando un
// alumno la contesta. Y las dos formas de romperse castigan justo al que sabe:
//
//   - La respuesta correcta no coincide con ninguna opción (pasaba en
//     ecosistemas/ec-10 en catalán, donde la correcta decía "variedad" —en
//     castellano— y la opción "varietat"): la pregunta no tiene respuesta
//     posible, se elija lo que se elija.
//   - Una opción repetida, y encima siendo la correcta (pasaba en sn-02, con
//     "árboles" dos veces, y en pa-12 con "lied"): el alumno elige un texto
//     correcto y le cuenta como fallo porque el índice no es el bueno.
//
// Se recorren TODOS los ficheros de datos con import.meta.glob en vez de una
// lista: un banco nuevo entra en el test sin que nadie se acuerde de añadirlo,
// que es exactamente lo que falla cuando la lista es manual.
import { describe, it, expect } from 'vitest'

const modulos = import.meta.glob('../../data/*.js')
const LANGS = ['es', 'en', 'ca']
const SUFIJO = { es: '', en: 'En', ca: 'Ca' }

// Dos formas conviven en el repo y las dos se examinan: la nueva, con objetos
// { es, en, ca }, y la heredada de preguntasDiarias, con sufijos
// (opcionesEn/correctaCa). No se unifican aquí a propósito — este test valida
// lo que hay, no propone reescribirlo.
function normaliza(p, lang) {
  if (p.pregunta && typeof p.pregunta === 'object') {
    return { enunciado: p.pregunta[lang], opciones: p.opciones?.[lang], correcta: p.correcta }
  }
  const s = SUFIJO[lang]
  return {
    enunciado: p[`pregunta${s}`] ?? p.pregunta,
    opciones: p[`opciones${s}`] ?? p.opciones,
    correcta: p[`correcta${s}`] ?? p.correcta,
  }
}

// Cargar los 56 ficheros cuesta varios segundos y los siete tests de aquí
// abajo recorren el mismo conjunto: se importa una sola vez y se reparte.
let cache = null
function cadaPregunta() {
  cache ??= recorrerBancos()
  return cache
}

async function recorrerBancos() {
  const vistas = new Set()
  const lista = []
  for (const [ruta, cargar] of Object.entries(modulos)) {
    let mod
    // Un fichero de datos que no se pueda importar es problema de otro test.
    try { mod = await cargar() } catch { continue }
    const fichero = ruta.replace('../../data/', '').replace('.js', '')
    for (const valor of Object.values(mod)) {
      if (!Array.isArray(valor)) continue
      for (const p of valor) {
        if (!p?.opciones || p.pregunta === undefined) continue
        // El mismo banco se exporta varias veces (PREGUNTAS, PREGUNTAS_ESO…):
        // cada pregunta se revisa una sola vez.
        const marca = `${fichero}|${p.id}`
        if (vistas.has(marca)) continue
        vistas.add(marca)
        lista.push({ donde: marca, p })
      }
    }
  }
  return lista
}

describe('bancos de preguntas', () => {
  it('hay bancos que revisar (si esto baja de golpe, el glob dejó de encontrarlos)', async () => {
    // Sin esta comprobación, romper el glob dejaría los demás tests en verde
    // sin revisar ni una pregunta.
    expect((await cadaPregunta()).length).toBeGreaterThan(1000)
  }, 30000)

  it('la respuesta correcta está entre las opciones, en los tres idiomas', async () => {
    const rotas = []
    for (const { donde, p } of await cadaPregunta()) {
      for (const lang of LANGS) {
        const { opciones, correcta } = normaliza(p, lang)
        if (!Array.isArray(opciones)) continue
        // Dos maneras de señalar la buena: por índice o por texto.
        if (typeof correcta === 'number') {
          if (!Number.isInteger(correcta) || correcta < 0 || correcta >= opciones.length) {
            rotas.push(`${donde} (${lang}): índice ${correcta} fuera de rango`)
          }
          continue
        }
        const texto = typeof correcta === 'object' ? correcta?.[lang] : correcta
        if (texto === undefined) { rotas.push(`${donde} (${lang}): sin respuesta correcta`); continue }
        if (!opciones.includes(texto)) rotas.push(`${donde} (${lang}): "${texto}" no está entre las opciones`)
      }
    }
    expect(rotas).toEqual([])
  })

  it('ninguna pregunta repite una opción', async () => {
    // Si la repetida es la correcta, hay dos textos buenos y solo uno cuenta.
    const rotas = []
    for (const { donde, p } of await cadaPregunta()) {
      for (const lang of LANGS) {
        const { opciones } = normaliza(p, lang)
        if (!Array.isArray(opciones)) continue
        const repes = opciones.filter((o, i) => opciones.indexOf(o) !== i)
        if (repes.length) rotas.push(`${donde} (${lang}): repite ${JSON.stringify([...new Set(repes)])}`)
      }
    }
    expect(rotas).toEqual([])
  })

  it('ninguna opción está vacía', async () => {
    const rotas = []
    for (const { donde, p } of await cadaPregunta()) {
      for (const lang of LANGS) {
        const { opciones } = normaliza(p, lang)
        if (!Array.isArray(opciones)) continue
        if (opciones.some(o => !String(o ?? '').trim())) rotas.push(`${donde} (${lang})`)
      }
    }
    expect(rotas).toEqual([])
  })

  it('toda pregunta tiene enunciado en los tres idiomas', async () => {
    const rotas = []
    for (const { donde, p } of await cadaPregunta()) {
      for (const lang of LANGS) {
        const { enunciado } = normaliza(p, lang)
        if (!String(enunciado ?? '').trim()) rotas.push(`${donde} (${lang})`)
      }
    }
    expect(rotas).toEqual([])
  })

  it('las opciones son las mismas en número en los tres idiomas', async () => {
    // Traducir una lista y dejarse una opción descoloca el índice correcto:
    // el alumno de ese idioma ve marcada como buena otra respuesta.
    const rotas = []
    for (const { donde, p } of await cadaPregunta()) {
      const cuentas = LANGS
        .map(lang => normaliza(p, lang).opciones)
        .filter(Array.isArray)
        .map(o => o.length)
      if (new Set(cuentas).size > 1) rotas.push(`${donde}: ${cuentas.join(' / ')}`)
    }
    expect(rotas).toEqual([])
  })
})

// ── Ids repetidos dentro de un mismo fichero ─────────────────────────────────
// Esto casi se cuela al ampliar acentuación: los ids nuevos empezaban en ac-22
// y el banco ya llegaba a ac-23. Dos preguntas con el mismo id no dan error —
// el examen sirve las dos— pero rompen los tests de aquí arriba, que agrupan
// por id para no revisar dos veces la misma pregunta: la segunda quedaría sin
// validar y podría estar rota sin que nadie se enterase.
it('ningún fichero repite el id de una pregunta', async () => {
  const porFichero = new Map()
  for (const [ruta, cargar] of Object.entries(modulos)) {
    let mod
    try { mod = await cargar() } catch { continue }
    const fichero = ruta.replace('../../data/', '').replace('.js', '')
    // Un banco se reexporta filtrado (PREGUNTAS_PRIMARIA sale de PREGUNTAS),
    // así que se cuenta sobre el conjunto de objetos, no sobre cada array.
    const objetos = new Set()
    for (const valor of Object.values(mod)) {
      if (!Array.isArray(valor)) continue
      for (const p of valor) if (p?.opciones && p.pregunta !== undefined) objetos.add(p)
    }
    const ids = [...objetos].map(p => p.id).filter(id => id !== undefined)
    const repes = ids.filter((id, i) => ids.indexOf(id) !== i)
    if (repes.length) porFichero.set(fichero, [...new Set(repes)])
  }
  expect(Object.fromEntries(porFichero)).toEqual({})
})

// ── Lo que se puede comprobar sin saber la materia ───────────────────────────
// En diciembre de 2026 había preguntas publicadas con la respuesta mal marcada:
// la ecuación 2(x + 3) = 14 daba por buena x = 5 mientras su propia explicación
// decía x = 4. Quien lo hacía bien, perdía. Estas reglas hacen la cuenta.
const SUPER = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9 }

// Calculadora mínima: + − × ÷ / ^ √, paréntesis, decimales con coma o punto,
// exponentes escritos arriba, x y el producto sin signo (2x, 2(x + 3)).
// Devuelve null si el texto no es una cuenta.
function calcula(texto, x) {
  const s = String(texto).replace(/\s+/g, '').replace(/−/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/(\d),(\d)/g, '$1.$2')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => `^(${[...m].map(c => SUPER[c]).join('')})`)
  if (!s || /[^-+*/^√().\dx]/.test(s) || (x === undefined && s.includes('x'))) return null
  let i = 0
  const suma = () => { let v = producto(); while (s[i] === '+' || s[i] === '-') v = s[i++] === '+' ? v + producto() : v - producto(); return v }
  const producto = () => {
    let v = signo()
    while (i < s.length) {
      if (s[i] === '*') { i++; v *= signo() } else if (s[i] === '/') { i++; v /= signo() } else if (/[x(√\d]/.test(s[i])) v *= potencia()
      else break
    }
    return v
  }
  const signo = () => (s[i] === '-' ? (i++, -signo()) : potencia())
  const potencia = () => { const b = atomo(); return s[i] === '^' ? (i++, b ** signo()) : b }
  const atomo = () => {
    if (s[i] === '(') { i++; const v = suma(); if (s[i++] !== ')') throw new Error('paréntesis'); return v }
    if (s[i] === '√') { i++; return Math.sqrt(atomo()) }
    if (s[i] === 'x') { i++; return x }
    const n = /^\d+(?:\.\d+)?/.exec(s.slice(i))
    if (!n) throw new Error('no es una cuenta')
    i += n[0].length
    return Number(n[0])
  }
  try { const v = suma(); return i === s.length && Number.isFinite(v) ? v : null } catch { return null }
}
const igual = (a, b) => Math.abs(a - b) < 1e-9

// «6/12 = 1/2» vale 0,5; «50 %», 0,5; ni «Sí» ni «1914-1918» son un número.
function valor(opcion, lang = 'es') {
  if (/^\d{4}\s*[-–]\s*\d{4}$/.test(opcion)) return null
  // Los miles, sin su separador: 10,000 en inglés y 10.000 en castellano.
  const partes = String(opcion).replace(lang === 'en' ? /(\d),(?=\d{3}(?!\d))/g : /(\d)\.(?=\d{3}(?!\d))/g, '$1').split('=').map(t => {
    const u = t.trim()
    return /%$/.test(u) ? (v => v === null ? null : v / 100)(calcula(u.replace(/%$/, ''))) : calcula(u)
  })
  return partes.some(v => v === null) ? null : partes[0]
}
const buena = (p, lang) => {
  const { opciones, correcta } = normaliza(p, lang)
  const texto = typeof correcta === 'number' ? opciones[correcta] : typeof correcta === 'object' ? correcta[lang] : correcta
  return { texto, falsas: opciones.filter(o => o !== texto) }
}

describe('las respuestas que se pueden calcular, calculadas', () => {
  it('la calculadora del test sabe calcular', () => {
    expect(calcula('2 + 3 × (−4) − (−1)')).toBe(-9)
    expect(calcula('(−2)⁴')).toBe(16)
    expect(calcula('1/2 + 1/3 × 3/4')).toBeCloseTo(0.75)
    expect(calcula('√(16 · 25)')).toBe(20)
    expect(calcula('2(x + 3)', 4)).toBe(14)
    expect(calcula('x²', -5)).toBe(25)
    expect(calcula('El doble')).toBe(null)
    expect(valor('6/4 = 3/2')).toBe(1.5)
    expect(valor('10,000', 'en')).toBe(10000)
    expect(valor('0,25')).toBe(0.25)
    expect(valor('1914-1918')).toBe(null)
  })

  it('las cuentas dan lo que dice la opción buena, y las otras no', async () => {
    const mal = []
    let hechas = 0
    for (const { donde, p } of await cadaPregunta()) {
      for (const lang of LANGS) {
        const { enunciado, opciones } = normaliza(p, lang)
        if (!Array.isArray(opciones)) continue
        const pide = /(?:Cuánto es|Cuánto vale|resultado de|What is|What does|result of|Quant és|Quant val|resultat de)\s+([^?a-zA-Z¿]*[^?a-zA-Z¿\s(])\s*(?:\([^)]*[a-zA-Z][^)]*\)\s*)?(?:equal)?\?/.exec(enunciado) ?? /^([^=]+)=\s*$/.exec(enunciado)
        const v = pide && calcula(pide[1])
        if (v === null || v === undefined) continue
        const { texto, falsas } = buena(p, lang)
        const b = valor(texto, lang)
        if (b === null) continue
        hechas++
        if (!igual(b, v)) mal.push(`${donde} (${lang}): ${pide[1]} da ${v}, no ${texto}`)
        for (const f of falsas) { const w = valor(f, lang); if (w !== null && igual(w, v)) mal.push(`${donde} (${lang}): «${f}» también vale`) }
      }
    }
    expect(mal).toEqual([])
    expect(hechas).toBeGreaterThan(90)
  })

  it('la solución marcada resuelve la ecuación, y las otras no', async () => {
    const mal = []
    let hechas = 0
    for (const { donde, p } of await cadaPregunta()) {
      for (const lang of LANGS) {
        const { enunciado, opciones } = normaliza(p, lang)
        if (!Array.isArray(opciones)) continue
        const e = /(?:Resuelve|Solve|Resol|ecuación|equation|equació)[:,]?\s+([^=,?a-wyzA-Z]*x[^=,?a-wyzA-Z]*)=([^=,?a-wyzA-Z]+)\??$/.exec(enunciado)
        if (!e) continue
        const cumple = v => { const a = calcula(e[1], v), b = calcula(e[2], v); return a !== null && b !== null && igual(a, b) }
        const raices = o => String(o).replace(/−/g, '-').replace(/x\s*=/g, ' ').match(/-?\d+(?:[.,]\d+)?/g)?.map(n => Number(n.replace(',', '.'))) ?? []
        const { texto, falsas } = buena(p, lang)
        const r = raices(texto)
        if (!r.length) continue
        hechas++
        if (!r.every(cumple)) mal.push(`${donde} (${lang}): ${texto} no resuelve ${e[0]}`)
        for (const f of falsas) { const s = raices(f); if (s.length >= r.length && s.every(cumple)) mal.push(`${donde} (${lang}): «${f}» también la resuelve`) }
      }
    }
    expect(mal).toEqual([])
    expect(hechas).toBeGreaterThan(20)
  })

  it('ninguna opción falsa vale lo mismo que la buena', async () => {
    // 3/2 y 1,5 son el mismo número. Solo vale si se pide una forma concreta
    // (simplificar, descomponer en factores) o si no son números sino compases:
    // el 3/4 de un vals no es un 6/8.
    const mal = []
    for (const { donde, p } of await cadaPregunta()) {
      if (/^musica/.test(donde)) continue
      for (const lang of LANGS) {
        const { enunciado, opciones } = normaliza(p, lang)
        if (!Array.isArray(opciones) || /simplif|factor/i.test(enunciado)) continue
        const { texto, falsas } = buena(p, lang)
        const b = valor(texto, lang)
        if (b === null) continue
        for (const f of falsas) { const w = valor(f, lang); if (w !== null && igual(w, b)) mal.push(`${donde} (${lang}): «${f}» vale lo mismo que «${texto}»`) }
      }
    }
    expect(mal).toEqual([])
  })
})

it('ningún banco hace dos veces la misma pregunta', async () => {
  // El examen saca diez del banco: podían tocar las dos en el mismo.
  // preguntasDiarias reparte por tandas y una fecha está en más de una.
  const vistas = new Map()
  const repes = []
  for (const { donde, p } of await cadaPregunta()) {
    const [fichero, id] = donde.split('|')
    if (fichero === 'preguntasDiarias') continue
    const { enunciado } = normaliza(p, 'es')
    const clave = `${fichero}|${String(enunciado).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ')}|${buena(p, 'es').texto}`
    if (vistas.has(clave)) repes.push(`${fichero}: ${vistas.get(clave)} y ${id}`)
    else vistas.set(clave, id)
  }
  expect(repes).toEqual([])
})

it('no queda ningún texto a medio escribir', async () => {
  const mal = []
  for (const { donde, p } of await cadaPregunta()) {
    for (const lang of LANGS) {
      const { enunciado, opciones } = normaliza(p, lang)
      const x = typeof p.explicacion === 'object' ? p.explicacion?.[lang] : p.explicacion
      const todo = [enunciado, ...(Array.isArray(opciones) ? opciones : []), x].join(' · ')
      if (/(?:\.\.\.|…)\s*([Ee]spera|[Ww]ait)\b|\bWait: |\bTODO:|\bNaN\b|\[object/.test(todo) || (lang !== 'en' && /\bundefined\b/.test(todo))) mal.push(`${donde} (${lang})`)
    }
  }
  expect(mal).toEqual([])
})
