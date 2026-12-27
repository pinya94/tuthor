// Las páginas de entrada de Firebase (/__/auth/…) tienen que salir también de
// tuthor.es, para que la ventana de Google pueda decir «Ir a tuthor.es». Si falta la
// regla de vercel.json, o va detrás de la que lo manda todo a la web, la ventana no
// puede volver y nadie entra: no da ningún error al compilar.
import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'

const reglas = JSON.parse(readFileSync('vercel.json', 'utf8')).rewrites
const destino = ruta => {
  for (const r of reglas) {
    const m = new RegExp('^' + r.source.replace(':path*', '(.*)') + '$').exec(ruta)
    if (m) return r.destination.replace(':path*', m[1])
  }
}

describe('entrar con Google', () => {
  it('las páginas de entrada de Firebase salen de nuestro dominio', () => {
    for (const p of ['/__/auth/handler', '/__/auth/iframe', '/__/auth/handler.js', '/__/firebase/init.json']) expect(destino(p)).toBe(`https://consigueviajareneltiempogratis.firebaseapp.com${p}`)
    expect(destino('/juegos/georush')).toBe('/index.html')
  })
})
