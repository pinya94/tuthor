// Un juego que suma tiempo por acierto sin tope no se acaba nunca si se te da
// bien (Rayos X, 22-dic-2026). Lo nuevo va con lib/ritmoPartida; aquí está la
// lista de los que aún no lo usan. Solo puede menguar.
import { describe, it, expect } from 'vitest'
import fs from 'node:fs'

const PENDIENTES = ['AnalizaFrases', 'Balanza', 'BalanzaAlgebraica', 'BalanzaEcuaciones', 'CadenaAlimentaria', 'CazaRaiz', 'CircuitoCerrado',
  'ConstruyeFigura', 'CuantoCabe', 'ElCambio', 'EpocasHistoricas', 'EscaleraUnidades', 'EstadisticoExpres', 'FuerzaNeta', 'FuncionesGrafica',
  'Genetica', 'GeoRush', 'LeeElGrafico', 'MontaVerbo', 'NumPath', 'OjoAlMensaje', 'OjoOido', 'OrdenaFrase', 'PiezaQueFalta', 'PonLaTilde',
  'RayoDeLuz', 'Reaccion', 'RepartePastel', 'SaltaRecta']

const SUMA = /set(?:TimeLeft|Tiempo)\((\w+) => \1 \+|(?:timeRef|relojRef|tiempoRef)\.current \+=/

describe('tiempo extra sin tope', () => {
  const sinTope = fs.readdirSync('src/pages').filter(f => f.endsWith('.jsx'))
    .filter(f => { const t = fs.readFileSync(`src/pages/${f}`, 'utf8'); return SUMA.test(t) && !t.includes('ritmoPartida') })
    .map(f => f.replace('.jsx', '')).sort()
  it('ningún juego nuevo suma tiempo sin tope', () => {
    expect(sinTope.filter(x => !PENDIENTES.includes(x))).toEqual([])
  })
  it('los ya arreglados salen de la lista', () => {
    expect(PENDIENTES.filter(x => !sinTope.includes(x))).toEqual([])
  })
})
