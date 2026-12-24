import { it, expect } from 'vitest'
import { buscarRutaPerdida } from '../descubre'

it('lleva a la página buena solo cuando el nombre es inequívoco', () => {
  expect(buscarRutaPerdida('/estudiar/historia/segunda-guerra-mundial').directa).toBe('/estudiar/historia/wwii')
  expect(buscarRutaPerdida('/estudiar/historia/guerra-civil-espanola').directa).toBe('/estudiar/historia/gce')
  expect(buscarRutaPerdida('/juegos/caza-funcion').directa).toBe('/juegos/funciones-grafica')
  expect(buscarRutaPerdida('/estudiar/historia/guerra').directa).toBeNull()
})
it('no se redirige a sí misma ni se rompe con direcciones raras', () => {
  expect(buscarRutaPerdida('/estudiar/historia/wwii').directa).toBeNull()
  for (const p of ['/', '//', '/%E0%A4%A', '/xyzxyz', '/en/juegos/????']) expect(() => buscarRutaPerdida(p, 'en')).not.toThrow()
})
it('propone páginas parecidas', () => {
  expect(buscarRutaPerdida('/estudiar/matematicas/ecuaciones').sugerencias.length).toBeGreaterThan(1)
  expect(buscarRutaPerdida('/examen/segunda-guerra-mundial').sugerencias.length).toBeGreaterThan(0)
})
