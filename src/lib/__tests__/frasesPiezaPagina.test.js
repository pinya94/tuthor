// Las frases que se practican dentro de las páginas de gramática inglesa.
import { describe, it, expect } from 'vitest'
import { FRASES_PAGINA } from '../../data/frasesPiezaPagina'
import { TEMA_IDS, genRound, esCorrecta, solucionTexto } from '../piezaQueFalta'
import { CONTENIDO_TEMA } from '../../data/estudioTemaContenido'

describe('frases de las páginas de inglés', () => {
  for (const [tema, banco] of Object.entries(FRASES_PAGINA)) {
    it(tema, () => {
      expect(CONTENIDO_TEMA[tema]).toBeTruthy()
      expect(TEMA_IDS, 'ya tiene banco en el juego').not.toContain(tema)
      expect(banco.length).toBeGreaterThanOrEqual(15)
      expect(new Set(banco.map(f => f.texto)).size).toBe(banco.length)
      for (const f of banco) {
        expect(f.texto.split('___').length, f.texto).toBe(2)
        expect(f.texto, f.texto).toContain(f.pista)
        expect(f.rule?.es && f.rule?.en && f.rule?.ca, f.texto).toBeTruthy()
        expect(new Set([...f.sol, ...f.dis]).size, `ficha repetida: ${f.texto}`).toBe(f.sol.length + f.dis.length)
        const r = genRound(tema, { banco: [f] })
        expect(esCorrecta(r, f.sol)).toBe(true)
        expect(solucionTexto(r)).not.toMatch(/ {2}| [.,?!]|___/)
      }
    })
  }
})
