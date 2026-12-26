// Invariantes del cuaderno de notas. Lo que de verdad importa: "sin nota" y
// "un 0" son cosas distintas, y eso tiene que sobrevivir a parsear el input,
// a promediar y a lo que se guarda en Firestore.
import { describe, it, expect } from 'vitest'
import {
  APROBADO, NP, notaValida, hayNota, parseNota, textoNota, promedioColumna, promedioAlumno, suspenso,
  PESO_POR_DEFECTO, PESO_MAX, pesoValido, pesoDe, porcentajeDeColumna,
  notaSobre10, notaDeCompletion, notasDeTarea, cuantasNotasTiene, novedadesDeTarea,
} from '../grades'

describe('notaValida', () => {
  it('acepta el rango 0-10', () => {
    expect(notaValida(0)).toBe(true)
    expect(notaValida(10)).toBe(true)
    expect(notaValida(7.5)).toBe(true)
  })

  it('rechaza fuera de rango y no-números', () => {
    expect(notaValida(-1)).toBe(false)
    expect(notaValida(11)).toBe(false)
    expect(notaValida(NaN)).toBe(false)
    expect(notaValida('7')).toBe(false)
    expect(notaValida(null)).toBe(false)
    expect(notaValida(undefined)).toBe(false)
  })
})

describe('parseNota', () => {
  it('un campo vacío es "borra la nota" (null), no un 0', () => {
    expect(parseNota('')).toBe(null)
    expect(parseNota('   ')).toBe(null)
  })

  it('acepta coma decimal (y la comilla), como se escribe en España', () => {
    for (const t of ['7,5', '7.5', "7'5", '7’5', ' 7,50 ']) expect(parseNota(t), t).toBe(7.5)
  })

  it('un 75 por error no es un 10: no es una nota, y quien la pide lo tiene que decir', () => {
    for (const t of ['75', '15', '10,01', '-3', '-0,5']) expect(parseNota(t), t).toBe(undefined)
  })

  it('guarda dos decimales: un 4,95 no aprueba y un 7,25 no sube', () => {
    expect(parseNota('4,95')).toBe(4.95)
    expect(parseNota('7,25')).toBe(7.25)
    expect(parseNota('7.666')).toBe(7.67)
  })

  it('al redondear, un suspenso no llega nunca a 5', () => {
    expect(parseNota('4,996')).toBe(4.99)
    expect(suspenso(parseNota('4,9999'))).toBe(true)
  })

  it('NP (no presentado) se guarda como tal, se escriba como se escriba', () => {
    for (const t of ['NP', 'np', ' Np ', 'n.p.', 'N/P', 'n p']) expect(parseNota(t), t).toBe(NP)
  })

  it('una entrada que no es una nota no se guarda ni se confunde con un 0', () => {
    for (const t of ['siete', 'npp', 'n', '7,5,2', '10/10']) expect(parseNota(t), t).toBe(undefined)
  })

  it('el propio 0 se distingue de un campo vacío', () => {
    expect(parseNota('0')).toBe(0)
    expect(parseNota('0')).not.toBe(null)
  })
})

// Lo que ve el profesor en el cuaderno, en la hoja en papel y en el boletín
describe('textoNota', () => {
  it('con coma en castellano y catalán, y solo los decimales que tiene', () => {
    expect([7, 7.5, 4.95, 0, 10].map(n => textoNota(n, 'es'))).toEqual(['7', '7,5', '4,95', '0', '10'])
    expect(textoNota(7.25, 'ca')).toBe('7,25')
    expect(textoNota(7.25, 'en')).toBe('7.25')
  })

  it('una media de 4,996 se ve como lo que es, un suspenso: 4,99', () => {
    expect(textoNota(4.996, 'es')).toBe('4,99')
    expect(textoNota(5.004, 'es')).toBe('5')
    expect(textoNota(20 / 3, 'es')).toBe('6,67')
  })

  it('NP se escribe NP y sin nota no se escribe nada', () => {
    expect(textoNota(NP, 'es')).toBe('NP')
    for (const v of [null, undefined, 11, 'ocho', NaN]) expect(textoNota(v, 'es')).toBe('')
  })

  it('lo que se enseña en la casilla se puede volver a guardar tal cual', () => {
    for (const n of [0, 4.95, 5, 7.25, 9.99, 10, NP]) for (const l of ['es', 'en', 'ca']) expect(parseNota(textoNota(n, l))).toBe(n)
  })
})

describe('NP no es un número', () => {
  it('es una anotación válida, pero ni suspende ni entra en ninguna media', () => {
    expect(hayNota(NP)).toBe(true)
    expect(notaValida(NP)).toBe(false)
    expect(suspenso(NP)).toBe(false)
    expect(promedioColumna({ values: { a: 8, b: NP } })).toBe(8)
    expect(promedioAlumno([{ values: { a: NP } }, { values: { a: 6 } }], 'a')).toBe(6)
    expect(promedioAlumno([{ values: { a: NP } }], 'a')).toBe(null)
  })
})

describe('promedioColumna', () => {
  it('promedia solo a quien tiene nota', () => {
    expect(promedioColumna({ values: { a: 6, b: 8 } })).toBe(7)
  })

  it('ignora a quien no tiene nota todavía, no lo cuenta como 0', () => {
    expect(promedioColumna({ values: { a: 10 } })).toBe(10)
  })

  it('una columna sin ninguna nota da null, no NaN ni 0', () => {
    expect(promedioColumna({ values: {} })).toBe(null)
    expect(promedioColumna({})).toBe(null)
  })
})

describe('promedioAlumno', () => {
  const columnas = [
    { values: { a: 4, b: 8 } },
    { values: { a: 6 } },      // b no tiene nota en esta columna
    { values: {} },
  ]

  it('promedia solo las columnas donde el alumno tiene nota', () => {
    expect(promedioAlumno(columnas, 'a')).toBe(5)   // (4+6)/2
    expect(promedioAlumno(columnas, 'b')).toBe(8)   // solo una nota
  })

  it('un alumno sin ninguna nota da null', () => {
    expect(promedioAlumno(columnas, 'c')).toBe(null)
  })
})

describe('suspenso', () => {
  it('por debajo del aprobado', () => {
    expect(suspenso(APROBADO - 0.1)).toBe(true)
    expect(suspenso(APROBADO)).toBe(false)
  })

  it('sin nota no está suspenso: no hay nota que suspender', () => {
    expect(suspenso(null)).toBe(false)
    expect(suspenso(undefined)).toBe(false)
  })
})

// ── Ponderaciones ────────────────────────────────────────────────────────────
// Aquí un fallo no da un error: da una nota distinta de la que el profesor
// puso, y nadie se entera hasta que alguien reclama. De ahí que se compruebe
// también lo que NO debe cambiar.
describe('pesos de las columnas', () => {
  it('una columna sin peso pesa 1, como antes de que existieran los pesos', () => {
    // Es lo que hace que no haga falta migrar ni un solo cuaderno antiguo.
    expect(pesoDe({})).toBe(PESO_POR_DEFECTO)
    expect(pesoDe(undefined)).toBe(PESO_POR_DEFECTO)
    expect(pesoDe({ peso: null })).toBe(PESO_POR_DEFECTO)
    expect(pesoDe({ peso: 'dos' })).toBe(PESO_POR_DEFECTO)
  })

  it('acepta el cero y rechaza lo que no es un peso', () => {
    expect(pesoValido(0)).toBe(true)      // "no cuenta para la media"
    expect(pesoValido(PESO_MAX)).toBe(true)
    expect(pesoValido(-1)).toBe(false)
    expect(pesoValido(PESO_MAX + 1)).toBe(false)
    expect(pesoValido(NaN)).toBe(false)
    expect(pesoValido('3')).toBe(false)
  })

  it('el porcentaje que se enseña es el reparto real del peso', () => {
    const cols = [{ id: 'a', peso: 3 }, { id: 'b', peso: 1 }]
    expect(porcentajeDeColumna(cols, 'a')).toBe(75)
    expect(porcentajeDeColumna(cols, 'b')).toBe(25)
  })

  it('si todo pesa 0 no se divide entre cero', () => {
    const cols = [{ id: 'a', peso: 0 }, { id: 'b', peso: 0 }]
    expect(porcentajeDeColumna(cols, 'a')).toBe(0)
  })
})

describe('promedioAlumno ponderado', () => {
  it('sin pesos da exactamente lo mismo que la media de siempre', () => {
    // El cambio no puede mover ni una nota de los cuadernos que ya existen.
    const cols = [{ values: { a: 4 } }, { values: { a: 6 } }, { values: { a: 8 } }]
    expect(promedioAlumno(cols, 'a')).toBe(6)
  })

  it('un examen que pesa el triple arrastra la media', () => {
    const cols = [
      { peso: 3, values: { a: 4 } },   // examen
      { peso: 1, values: { a: 8 } },   // libreta
    ]
    expect(promedioAlumno(cols, 'a')).toBe(5)   // (4*3 + 8*1) / 4
  })

  it('una columna con peso 0 no cuenta, pero su nota sigue estando', () => {
    const cols = [
      { peso: 1, values: { a: 10 } },
      { peso: 0, values: { a: 0 } },   // informativa: no debe hundir la media
    ]
    expect(promedioAlumno(cols, 'a')).toBe(10)
  })

  it('las columnas sin nota no gastan su peso', () => {
    // A quien le falta el examen que pesa 3, la media se le calcula con lo que
    // sí ha hecho. Tratar la falta como un cero es decisión del profesor.
    const cols = [
      { peso: 3, values: {} },         // no lo ha hecho
      { peso: 1, values: { a: 7 } },
    ]
    expect(promedioAlumno(cols, 'a')).toBe(7)
  })

  it('si todo lo que tiene nota pesa 0, no hay media', () => {
    expect(promedioAlumno([{ peso: 0, values: { a: 9 } }], 'a')).toBe(null)
  })

  it('dos cincos son un cinco, también con pesos de 0,1 y 0,2', () => {
    // 1.5 / 0.30000000000000004 = 4.999999999999999, que es un suspenso
    const cols = [{ peso: 0.1, values: { a: 5 } }, { peso: 0.2, values: { a: 5 } }]
    expect(promedioAlumno(cols, 'a')).toBe(5)
  })

  it('un peso inválido no rompe la media: la columna cuenta como 1', () => {
    const cols = [{ peso: -5, values: { a: 4 } }, { peso: 1, values: { a: 8 } }]
    expect(promedioAlumno(cols, 'a')).toBe(6)
  })
})

// ── Del examen a la nota ─────────────────────────────────────────────────────
describe('notaSobre10', () => {
  it('si se aprueba con la mitad, es una regla de tres', () => {
    expect([0, 2, 5, 8, 10].map(n => notaSobre10(n, 10))).toEqual([0, 2, 5, 8, 10])
    expect(notaSobre10(13, 20)).toBe(6.5)
  })

  it('el 5 cae donde el examen pone el aprobado («De menor a mayor» pide 7 de 10)', () => {
    expect([6, 7, 8, 9, 10].map(n => notaSobre10(n, 10, 7))).toEqual([4.3, 5, 6.7, 8.3, 10])
  })

  it('si hay que acertarlas todas, con una mal es un suspenso y sin ninguna mal, un 10', () => {
    expect(notaSobre10(13, 14, 14)).toBe(4.6)
    expect(notaSobre10(14, 14, 14)).toBe(10)
  })

  it('la nota nunca contradice el aprobado o suspenso que vio el alumno', () => {
    for (let total = 1; total <= 60; total++) {
      for (let pide = 1; pide <= total; pide++) {
        let anterior = -1
        for (let bien = 0; bien <= total; bien++) {
          const nota = notaSobre10(bien, total, pide)
          const caso = `${bien} de ${total}, se aprueba con ${pide}: ${nota}`
          expect(suspenso(nota), caso).toBe(bien < pide)
          expect(notaValida(nota) && nota >= anterior && parseNota(String(nota)) === nota, caso).toBe(true)
          anterior = nota
        }
      }
    }
  })

  it('sin aciertos o sin total no hay nota: es lo que pasa con los juegos', () => {
    for (const [a, t, p] of [[undefined, undefined], [8, undefined], [undefined, 10], [8, 0], [NaN, 10], ['8', 10], [8, 10, null]]) {
      expect(notaSobre10(a, t, p)).toBe(null)
    }
  })
})

// ── Traer al cuaderno una tarea de Tuthor ────────────────────────────────────
// El riesgo aquí no es que falle: es que ponga una nota EQUIVOCADA y nadie lo
// note. Por eso la mitad de estos tests comprueban lo que NO debe convertirse.
describe('notaDeCompletion', () => {
  it('trae la nota que lleva la entrega, sin mirar los puntos', () => {
    expect(notaDeCompletion({ done: true, nota: 4.6, score: 130, passed: false })).toBe(4.6)
    expect(notaDeCompletion({ done: true, nota: 0, score: 0, passed: false })).toBe(0)
  })

  it('un juego (nota: null) no trae nada, saque los puntos que saque', () => {
    expect(notaDeCompletion({ done: true, nota: null, score: 350, passed: true }, { kind: 'catalog', gameId: 'numpath' })).toBe(null)
  })

  it('un examen con desarrollo sin corregir (revisado: false) no da nota todavía', () => {
    // Su nota es provisional: el desarrollo cuenta 0 hasta que lo puntúa el profesor.
    expect(notaDeCompletion({ done: true, nota: 7, revisado: false })).toBe(null)
    expect(notaDeCompletion({ done: true, nota: 7, revisado: true })).toBe(7)
  })

  it('una tarea sin hacer o con una nota imposible no da nota', () => {
    expect(notaDeCompletion(undefined)).toBe(null)
    expect(notaDeCompletion({ done: false, nota: 8 })).toBe(null)
    for (const nota of [undefined, 'ocho', NaN, 11, -1]) expect(notaDeCompletion({ done: true, nota })).toBe(null)
  })
})

// Entregas de antes de guardar la nota: solo `score` y `escala: 100`, que se
// ponía a todas y en muchas era mentira.
describe('notaDeCompletion con entregas antiguas', () => {
  const antigua = (score, extra) => ({ done: true, escala: 100, score, ...extra })
  const de = gameId => ({ kind: 'catalog', gameId })

  it('un porcentaje de verdad se convierte dividiendo entre 10', () => {
    expect(notaDeCompletion(antigua(80, { passed: true }), de('celula'))).toBe(8)
    expect(notaDeCompletion(antigua(0, { passed: false }), de('celula'))).toBe(0)
    expect(notaDeCompletion(antigua(55), { kind: 'quiz' })).toBe(5.5)
  })

  it('en los exámenes que guardaban aciertos × 100, un 2 de 10 es un 2 y no un 10', () => {
    for (const id of ['tabla-periodica', 'matematicas-examen', 'geografia-examen', 'portadas-examen', 'punto-equilibrio']) {
      expect(notaDeCompletion(antigua(200, { passed: false }), de(id)), id).toBe(2)
      expect(notaDeCompletion(antigua(1000, { passed: true }), de(id)), id).toBe(10)
    }
  })

  it('si eran puntos no se adivina: línea del tiempo, fechas, cálculo mental, música y juegos', () => {
    for (const id of ['linea-temporal', 'juego-fechas', 'matematicas', 'musica', 'numpath', 'por-que-paso', 'no-existe']) {
      expect(notaDeCompletion(antigua(90, { passed: true }), de(id)), id).toBe(null)
    }
  })

  it('si lo que sale contradice el resultado que vio el alumno, tampoco', () => {
    // 6 de 10 en «De menor a mayor», que pide 7: el alumno vio SUSPENSO
    expect(notaDeCompletion(antigua(60, { passed: false }), de('menor-a-mayor-test'))).toBe(null)
    expect(notaDeCompletion(antigua(40, { passed: true }), de('celula'))).toBe(null)
  })

  it('una finalización SIN marca de escala no se convierte', () => {
    // Son de antes de unificar la escala: un "score: 800" podía ser un 8 o un 800
    expect(notaDeCompletion({ done: true, score: 800 }, de('celula'))).toBe(null)
    expect(notaDeCompletion({ done: true, escala: 10, score: 8 }, de('celula'))).toBe(null)
  })

  it('un score raro o fuera de rango no da una nota imposible', () => {
    for (const score of [null, 'ocho', NaN]) expect(notaDeCompletion(antigua(score), de('celula'))).toBe(null)
    expect(notaDeCompletion(antigua(150), de('celula'))).toBe(10)
    expect(notaDeCompletion(antigua(-20), de('celula'))).toBe(0)
  })
})

describe('notasDeTarea', () => {
  const tarea = {
    kind: 'catalog', gameId: 'celula',
    completions: {
      a: { done: true, nota: 9, score: 90 },
      b: { done: true, escala: 100, score: 40 },   // antigua, con porcentaje
      c: { done: false },                          // no la ha hecho
      d: { done: true, score: 700 },               // antigua, sin escala
    },
  }

  it('trae solo a quien tiene nota convertible', () => {
    expect(notasDeTarea(tarea)).toEqual({ a: 9, b: 4 })
  })

  it('quien no la ha hecho no aparece: en el cuaderno eso es "sin nota", no un 0', () => {
    expect('c' in notasDeTarea(tarea)).toBe(false)
    expect('d' in notasDeTarea(tarea)).toBe(false)
  })

  it('el recuento que se enseña antes de traerla coincide con lo que se trae', () => {
    expect(cuantasNotasTiene(tarea)).toBe(2)
    expect(cuantasNotasTiene({})).toBe(0)
  })

  it('las notas traídas cuentan en la media como cualquier otra columna', () => {
    const columna = { id: 'x', peso: 2, values: notasDeTarea(tarea) }
    expect(promedioAlumno([columna], 'a')).toBe(9)
  })

  // Traerla otra vez creaba otra columna igual, y la nota contaba dos veces
  it('traerla otra vez solo añade las notas que faltan: las del cuaderno no se tocan', () => {
    expect(novedadesDeTarea(undefined, tarea)).toEqual({ nuevas: { a: 9, b: 4 }, distintas: [] })
    expect(novedadesDeTarea({ values: { a: 9 } }, tarea)).toEqual({ nuevas: { b: 4 }, distintas: [] })
    expect(novedadesDeTarea({ values: { a: 9.5, b: NP } }, tarea)).toEqual({ nuevas: {}, distintas: [['a', 9.5, 9], ['b', NP, 4]] })
    expect(novedadesDeTarea({ values: { a: 9, b: 4, z: 7 } }, tarea)).toEqual({ nuevas: {}, distintas: [] })
  })
})
