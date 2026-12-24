import { it, expect } from 'vitest'
import { readdirSync, readFileSync } from 'node:fs'

it('las páginas de tema usan TarjetaPractica, no bloques de degradado', () => {
  const malos = readdirSync('src/pages').filter(f => /Tema\w*\.jsx$/.test(f)).filter(f =>
    /bg-gradient-to-br \$\{\w+\.gradient\} p-/.test(readFileSync(`src/pages/${f}`, 'utf8')))
  expect(malos).toEqual([])
})
