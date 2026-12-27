import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'

const lee = f => readFileSync(new URL(`../../components/${f}`, import.meta.url), 'utf8')

// Cada página vive en la capa 10 y sus ventanas no pueden salir de ella. El pie,
// que va detrás, se pintó encima del registro desde el 16 al 27-dic-2026.
describe('Nada de fuera se pinta encima de una ventana', () => {
  it('el pie está por debajo de las páginas', () => {
    expect(lee('PieLegal.jsx')).toMatch(/<footer className=\{`relative z-0 /)
  })
  it('la de registro se dibuja fuera de la página que la abre: el menú tampoco la tapa', () => {
    expect(lee('AuthModal.jsx')).toMatch(/return createPortal\([^\n]+, document\.body\)/)
  })
})
