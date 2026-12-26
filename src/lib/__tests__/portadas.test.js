import { describe, it, expect } from 'vitest'
import { PORTADAS, fechaPortada, lugarPortada, categoriaPortada } from '../../data/portadas'

// Años en que se publicó cada periódico con ese nombre. Hubo portadas de El País en
// 1975 (nació en 1976) y de Le Monde en 1921 y 1940 (nació en diciembre de 1944).
const VIDA = {
  'ABC': [1903], 'Arriba': [1935, 1979], 'Boston Gazette': [1719, 1798], 'Chicago Tribune': [1847], 'Daily Mirror': [1903],
  'Der Spiegel': [1947], 'Die Zeit': [1946], 'El Alcázar': [1936, 1988], 'El País': [1976], 'El Sol': [1917, 1939],
  'Gazeta de Lisboa': [1715, 1820], 'Gazette de France': [1631, 1915], 'Izvestia': [1917], 'Journal Encyclopédique': [1756, 1793],
  'La Vanguardia': [1881], 'La Vanguardia Española': [1939, 1978], 'Le Figaro': [1826], 'Le Monde': [1945], 'Los Angeles Times': [1881],
  'Massachusetts Spy': [1770, 1904], 'Nature': [1869], 'Pennsylvania Evening Post': [1775, 1784], 'Pennsylvania Gazette': [1728, 1800],
  'Pennsylvania Packet': [1771, 1790], 'Philosophical Transactions': [1665], 'Pravda': [1912], 'Pueblo': [1940, 1984],
  'Relation aller Fürnemmen und gedenckwürdigen Historien': [1605, 1667], 'The Daily News': [1875, 1978], 'The Daily Telegraph': [1855],
  'The Gazette of the United States': [1789, 1818], 'The Guardian': [1959], 'The Lancet': [1823], 'The London Gazette': [1665],
  'The Manchester Guardian': [1821, 1959], 'The Massachusetts Centinel': [1784, 1790], 'The New York Times': [1857], 'The Times': [1788],
  'The Wall Street Journal': [1889], 'The Washington Post': [1877], 'Wöchentliche Zeitung': [1600, 1700], 'Ya': [1935, 1996],
}

describe('Portadas', () => {
  it('cada periódico existía ya, y todavía, en la fecha de su portada', () => {
    for (const p of PORTADAS) {
      const [desde, hasta = 3000] = VIDA[p.periodico] ?? []
      expect(desde, `${p.id}: falta «${p.periodico}» en la lista`).toBeTruthy()
      expect(p.año, `${p.id} ${p.periodico}`).toBeGreaterThanOrEqual(desde)
      expect(p.año, `${p.id} ${p.periodico}`).toBeLessThanOrEqual(hasta)
    }
  })

  it('la cabecera sale en el idioma de la página y con el año del hecho', () => {
    for (const p of PORTADAS) {
      for (const l of ['es', 'en', 'ca']) {
        expect(fechaPortada(p, l), `${p.id} ${l}`).toMatch(new RegExp(`^\\p{Lu}\\p{L}+ (de |d’|d')?${p.año}$`, 'u'))
        expect(lugarPortada(p, l), `${p.id} ${l}`).toBeTruthy()
        expect(categoriaPortada(p, l), `${p.id} ${l}`).toBeTruthy()
      }
      expect(fechaPortada(p, 'en')).not.toMatch(/ de |undefined/)
    }
    expect(PORTADAS.map(p => lugarPortada(p, 'en')).join()).not.toMatch(/Londres|Nueva York|Moscú|Filadelfia/)
  })

  it('la explicación dice lo mismo que la respuesta, en los tres idiomas', () => {
    for (const p of PORTADAS) {
      expect(p.explicacion, `${p.id}`).toMatch(p.veracidad ? /^Verdadero/ : /^Falso/)
      expect(p.explicacionEn, `${p.id}`).toMatch(p.veracidad ? /^True/ : /^False/)
      expect(p.explicacionCa, `${p.id}`).toMatch(p.veracidad ? /^Verdader/ : /^Fals/)
    }
  })
})
