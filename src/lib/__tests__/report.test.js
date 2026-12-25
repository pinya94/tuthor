// Invariantes del boletín, que es una hoja que va a casa. Lo que de verdad
// importa: que NUNCA lleve una observación privada, que un trimestre traiga las
// notas de ese trimestre (y no las de otro) y que el % de asistencia cuente los
// retrasos y las justificadas como "sí vino", que es lo que le importa a una
// familia leyéndolo.
import { describe, it, expect } from 'vitest'
import { trimestresDelCurso, trimestreDe, generarBoletin } from '../report'
import { NP } from '../grades'

const ts = iso => ({ toMillis: () => new Date(iso).getTime() })

describe('trimestresDelCurso', () => {
  it('en octubre, el curso empezó este septiembre', () => {
    const [t1] = trimestresDelCurso(new Date(2026, 9, 15)) // 15 oct 2026
    expect(t1.desde).toBe('2026-09-01')
  })

  it('en marzo, el curso empezó el septiembre ANTERIOR', () => {
    const [t1] = trimestresDelCurso(new Date(2027, 2, 15)) // 15 mar 2027
    expect(t1.desde).toBe('2026-09-01')
  })

  it('los tres trimestres no se solapan y van en orden', () => {
    const [t1, t2, t3] = trimestresDelCurso(new Date(2026, 9, 1))
    expect(t1.hasta < t2.desde).toBe(true)
    expect(t2.hasta < t3.desde).toBe(true)
  })

  it('"curso completo" cubre a los tres', () => {
    const [t1, , t3, curso] = trimestresDelCurso(new Date(2026, 9, 1))
    expect(curso.desde <= t1.desde).toBe(true)
    expect(curso.hasta >= t3.hasta).toBe(true)
  })
})

describe('trimestreDe', () => {
  it('octubre cae en el 1er trimestre', () => {
    expect(trimestreDe(new Date(2026, 9, 15))).toBe('1')
  })

  it('febrero cae en el 2º trimestre', () => {
    expect(trimestreDe(new Date(2027, 1, 15))).toBe('2')
  })

  it('mayo cae en el 3er trimestre', () => {
    expect(trimestreDe(new Date(2027, 4, 15))).toBe('3')
  })

  it('en verano (fuera de los tres rangos) no revienta: cae en el último', () => {
    expect(trimestreDe(new Date(2027, 6, 15))).toBe('3')
  })

  it('las vacaciones de Navidad son del primero: se está cerrando, no empezando el segundo', () => {
    for (const dia of [new Date(2026, 11, 23), new Date(2026, 11, 31), new Date(2027, 0, 7)]) expect(trimestreDe(dia)).toBe('1')
    expect(trimestreDe(new Date(2027, 0, 8))).toBe('2')
    expect(trimestreDe(new Date(2027, 3, 1))).toBe('3')
  })
})

describe('generarBoletin', () => {
  const columnas = [
    { name: 'Examen 1', values: { a: 7 }, createdAt: ts('2026-10-01') },
    { name: 'Examen 2', values: { a: 5 }, createdAt: ts('2026-11-01') },
    { name: 'Examen 3 (2º trim.)', values: { a: 9 }, createdAt: ts('2027-02-01') },
  ]
  const dias = {
    '2026-10-05': {},              // a presente (sin marca)
    '2026-10-06': { a: 'ausente' },
    '2026-10-07': { a: 'retraso' },
    '2026-11-20': { a: 'justificada' },
  }
  const observaciones = [
    { uid: 'a', text: 'Bien', tag: 'positiva', visibleParaAlumno: true, createdAt: ts('2026-10-10') },
    { uid: 'a', text: 'Fuera de rango', tag: 'neutra', visibleParaAlumno: true, createdAt: ts('2027-05-01') },
    { uid: 'b', text: 'De otro alumno', tag: 'neutra', visibleParaAlumno: true, createdAt: ts('2026-10-10') },
  ]

  it('solo incluye notas del rango pedido', () => {
    const b = generarBoletin({ uid: 'a', columnas, dias, observaciones, desde: '2026-09-01', hasta: '2026-12-22' })
    expect(b.notas.lista.map(n => n.nombre)).toEqual(['Examen 1', 'Examen 2'])
    expect(b.notas.media).toBe(6) // (7+5)/2
  })

  it('cuenta presentes, retrasos y justificadas como asistencia, y calcula el porcentaje', () => {
    const b = generarBoletin({ uid: 'a', columnas, dias, observaciones, desde: '2026-09-01', hasta: '2026-12-22' })
    expect(b.asistencia).toEqual({ total: 4, presente: 1, ausente: 1, retraso: 1, justificada: 1, porcentaje: 75 })
  })

  it('solo trae observaciones del alumno y del rango', () => {
    const b = generarBoletin({ uid: 'a', columnas, dias, observaciones, desde: '2026-09-01', hasta: '2026-12-22' })
    expect(b.observaciones).toHaveLength(1)
    expect(b.observaciones[0].text).toBe('Bien')
  })

  it('un alumno sin ningún dato en el periodo da un boletín vacío, no revienta', () => {
    const b = generarBoletin({ uid: 'z', columnas, dias, observaciones, desde: '2026-09-01', hasta: '2026-12-22' })
    expect(b.notas.lista).toEqual([])
    expect(b.notas.media).toBe(null)
    expect(b.observaciones).toEqual([])
  })

  it('sin ningún día registrado, el porcentaje es null y no 0/0', () => {
    const b = generarBoletin({ uid: 'a', columnas, dias: {}, observaciones, desde: '2026-09-01', hasta: '2026-12-22' })
    expect(b.asistencia.porcentaje).toBe(null)
  })
})

describe('las observaciones privadas no salen de Tuthor', () => {
  const obs = (text, extra) => ({ uid: 'a', text, tag: 'negativa', createdAt: ts('2026-11-10'), ...extra })
  const observaciones = [
    obs('Compartida', { visibleParaAlumno: true }),
    obs('Llamar a casa, situación delicada', { visibleParaAlumno: false }),
    obs('De antes de que existiera el interruptor'),
    obs('Con un valor raro', { visibleParaAlumno: 'true' }),
  ]
  const pide = extra => generarBoletin({ uid: 'a', columnas: [], dias: {}, observaciones, desde: '2026-09-01', hasta: '2026-12-22', ...extra })

  it('en ningún periodo: solo las que el profesor ha compartido', () => {
    for (const periodoId of ['1', 'curso', null]) {
      expect(pide({ periodoId }).observaciones.map(o => o.text), String(periodoId)).toEqual(['Compartida'])
    }
  })

  it('se cuentan, para avisar al profesor, pero solo las de ese alumno y ese periodo', () => {
    expect(pide({ periodoId: '1' }).privadas).toBe(3)
    expect(pide({ periodoId: '2' }).privadas).toBe(0)
    expect(pide({ uid: 'b', periodoId: '1' }).privadas).toBe(0)
  })
})

describe('las notas de cada trimestre', () => {
  const col = (name, trimestre, dia, nota = 7) => ({ name, trimestre, values: { a: nota }, createdAt: ts(dia) })
  const columnas = [
    col('Octubre', '1', '2026-10-05'),
    col('Diciembre, apuntada en enero', '1', '2027-01-11'),
    col('Diciembre, apuntada en Nochevieja', '1', '2026-12-31'),
    col('Adelantada del segundo', '2', '2026-12-10'),
    col('Sin trimestre, de Navidad', null, '2026-12-27'),
    col('Sin trimestre, de febrero', undefined, '2027-02-03'),
    col('Del curso pasado', '1', '2025-10-05'),
  ]
  const [t1, t2, , curso] = trimestresDelCurso(new Date(2027, 1, 15))
  const nombres = ({ desde, hasta }, periodoId) =>
    generarBoletin({ uid: 'a', columnas, dias: {}, observaciones: [], desde, hasta, periodoId }).notas.lista.map(n => n.nombre)

  it('manda el trimestre que el profesor le puso a la columna, no el día en que la creó', () => {
    expect(nombres(t1, '1')).toEqual(['Octubre', 'Diciembre, apuntada en enero', 'Diciembre, apuntada en Nochevieja', 'Sin trimestre, de Navidad'])
    expect(nombres(t2, '2')).toEqual(['Adelantada del segundo', 'Sin trimestre, de febrero'])
  })

  it('en «Curso completo» están todas las de este curso y ninguna del pasado', () => {
    expect(nombres(curso, 'curso')).toEqual(columnas.slice(0, 6).map(c => c.name))
  })

  it('con fechas puestas a mano manda la fecha', () => {
    expect(nombres({ desde: '2026-12-01', hasta: '2027-01-15' }, null)).toEqual(
      ['Diciembre, apuntada en enero', 'Diciembre, apuntada en Nochevieja', 'Adelantada del segundo', 'Sin trimestre, de Navidad'])
  })

  it('un NP sale en la hoja, sin contar en la media', () => {
    const b = generarBoletin({ uid: 'a', columnas: [col('Uno', '1', '2026-10-05', NP), col('Dos', '1', '2026-10-06', 4.95)], dias: {}, observaciones: [], ...t1, periodoId: '1' })
    expect(b.notas.lista).toEqual([{ nombre: 'Uno', nota: NP }, { nombre: 'Dos', nota: 4.95 }])
    expect(b.notas.media).toBe(4.95)
  })
})
