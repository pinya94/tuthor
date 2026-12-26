import { describe, it, expect } from 'vitest'
import { EVENTOS_HISTORIA, EXAMENES_HISTORIA, calcularMargen, margenDeFecha } from '../../data/historiaEvents'
import { CICLOS } from '../../data/ciclosCientificos'
import { notaSobre10, paraAprobarConVidas, reglasLineaTiempo } from '../grades'
import { formatLevels, topicFormats, topicIds } from '../topicCatalog'

// Dic-2026: la línea del tiempo (ESO y Bachillerato) y los ciclos ofrecían tres
// vidas y pedían todas las cartas: con un solo fallo ya no se podía aprobar.
const eventosDe = (id, nivel) => EVENTOS_HISTORIA.filter(e => e.categoria === id && (!e.nivel || e.nivel.includes(nivel)))
const epocas = EXAMENES_HISTORIA.flatMap(ex => ex.niveles.map(n => [ex.id, n, eventosDe(ex.id, n)]))
// Del catálogo y no de EXAMENES_HISTORIA, que no trae la Edad Antigua. La primera
// carta sale puesta
const lineas = topicIds('historia').filter(t => topicFormats('historia', t).some(f => f.id === 'linea-temporal'))
  .flatMap(t => formatLevels('historia', t, 'linea-temporal').map(n => [t, n, eventosDe(t, n).length]))
  .map(([t, n, eventos]) => [`${t} · ${n}`, eventos - 1, reglasLineaTiempo(n, eventos)])
const mazos = [
  ...lineas.map(([nombre, cartas, r]) => [nombre, cartas, r.vidas, r.hasta]),
  ...Object.entries(CICLOS).map(([id, c]) => [id, c.pasos.length - 1, 3]),
]

describe('exámenes de colocar cartas, con vidas', () => {
  it.each(mazos)('%s: mientras quede una vida se puede aprobar', (_, cartas, vidas, tope) => {
    const pide = paraAprobarConVidas(cartas, vidas, tope)
    const fallosQuePermiten = Math.min(vidas - 1, Math.floor(cartas / 2))
    expect(cartas - fallosQuePermiten).toBeGreaterThanOrEqual(pide)
    expect(pide).toBeGreaterThanOrEqual(Math.min(tope ?? Infinity, cartas / 2))
  })

  // En Primaria acababa al llegar a las que se piden: con cuatro cartas, dos
  // bien puestas ya eran un 10
  it.each(lineas)('%s: se juegan todas, o diez, y no hay un 10 por menos', (_, cartas, { vidas, hasta, aprobar }) => {
    expect(hasta).toBeGreaterThanOrEqual(Math.min(10, cartas))
    expect(notaSobre10(hasta, hasta, aprobar)).toBe(10)
    if (aprobar < hasta) expect(notaSobre10(aprobar, hasta, aprobar)).toBe(5)
    expect(notaSobre10(aprobar - 1, hasta, aprobar)).toBeLessThan(5)
    expect(cartas - Math.min(vidas - 1, Math.floor(cartas / 2))).toBeGreaterThanOrEqual(aprobar)
  })

  it('con las tres vidas, un 10; cada una que se pierde baja la nota; sin ninguna, suspenso', () => {
    const pide = paraAprobarConVidas(24, 3)
    expect([24, 23, 22].map(n => notaSobre10(n, 24, pide))).toEqual([10, 7.5, 5])
    expect(notaSobre10(21, 24, pide)).toBeLessThan(5)
  })
})

describe('margen de las fechas', () => {
  // Con el margen de toda la época, contestar siempre 1764 acertaba 16 de las 18
  // fechas de Historia de la ciencia
  it.each(epocas.filter(([id]) => ['primaria', 'prehistoria', 'ciencia'].includes(id)))('%s (%s): siempre el mismo año no acierta ni la mitad', (id, nivel, eventos) => {
    const margen = calcularMargen(id, nivel), suyo = e => margenDeFecha(e.año, margen)
    const mejor = Math.max(...eventos.flatMap(e => [e.año - suyo(e), e.año, e.año + suyo(e)]).map(a => eventos.filter(e => Math.abs(e.año - a) <= suyo(e)).length))
    expect(mejor / eventos.length).toBeLessThan(0.5)
  })

  it('nunca pasa del margen del examen ni baja de un año, y sale redondo', () => {
    for (const [id, nivel, eventos] of epocas) {
      const margen = calcularMargen(id, nivel)
      for (const e of eventos) {
        const m = margenDeFecha(e.año, margen)
        expect(m).toBeGreaterThanOrEqual(1)
        expect(m).toBeLessThanOrEqual(margen)
        if (m < margen) expect(String(m).replace(/0+$/, '').length).toBeLessThanOrEqual(2)
      }
    }
  })
})
