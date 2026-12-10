// Las funciones de /api corren en Node como ESM: una importación relativa sin
// extensión ('./games' en vez de './games.js') no falla en Vite ni en vitest,
// pero en Vercel revienta la función entera al cargar (FUNCTION_INVOCATION_FAILED).
// Pasó el 10-dic-2026 con «Los más jugados» y se llevaba por delante los retos.
// Este test sigue las importaciones desde cada api/*.js, también dentro de src/.
import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'

const RAIZ = path.resolve(__dirname, '../../..')
const relativas = f => [...fs.readFileSync(f, 'utf8').matchAll(/(?:import|export)[^'"]*?from\s*['"](\.{1,2}\/[^'"]+)['"]/g)].map(m => m[1])

describe('importaciones de /api', () => {
  it('toda importación relativa lleva su extensión y existe', () => {
    const malas = []
    const vistos = new Set()
    const pendientes = fs.readdirSync(path.join(RAIZ, 'api')).filter(f => f.endsWith('.js')).map(f => path.join(RAIZ, 'api', f))
    while (pendientes.length) {
      const f = pendientes.pop()
      if (vistos.has(f)) continue
      vistos.add(f)
      for (const r of relativas(f)) {
        const destino = path.resolve(path.dirname(f), r)
        if (!/\.(m?js|json)$/.test(r) || !fs.existsSync(destino)) malas.push(`${path.relative(RAIZ, f)} → ${r}`)
        else if (destino.endsWith('.js')) pendientes.push(destino)
      }
    }
    expect(malas).toEqual([])
  })
})
