import { describe, it, expect } from 'vitest'
import fs from 'node:fs'

const leer = n => fs.readFileSync(new URL(`../../pages/${n}`, import.meta.url), 'utf8')
const paginas = fs.readdirSync(new URL('../../pages/', import.meta.url)).filter(f => f.endsWith('.jsx'))

describe('terminar la partida sin perder los puntos', () => {
  it('todo juego con marcador deja terminar', () => {
    const conMarcador = paginas.filter(f => leer(f).includes('<HudPartida'))
    expect(conMarcador.length).toBeGreaterThan(100)
    expect(conMarcador.filter(f => !leer(f).includes('onTerminar='))).toEqual([])
  })
  it('¿Quién es quién? guarda al llegar al final, no dentro del reloj', () => {
    // Dentro del intervalo `puntos` valía siempre 0 y la partida no se guardaba.
    // Ahora el reloj es el de useRitmoPartida, que llama al `onFin` del último render
    const t = leer('QuienEsQuien.jsx')
    expect(t.match(/saveActivity\(/g)).toHaveLength(1)
    expect(t).not.toContain('setInterval')
    expect(t).toMatch(/onFin: \(\{ jugadoSeg \}\) => \{[\s\S]{0,80}puntos <= 0[\s\S]{0,40}saveActivity\(/)
    const hook = fs.readFileSync(new URL('../useRitmoPartida.js', import.meta.url), 'utf8')
    expect(hook).toContain('useEffect(() => { cb.current = { onSiguiente, onFin } })')
  })
})
