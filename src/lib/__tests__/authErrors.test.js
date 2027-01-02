// authErrorKey y errorGoogle traducen códigos de Firebase Y de nuestros
// endpoints a una clave única. Si una clave nueva no tiene mensaje en
// TEXTO_ERROR, el usuario ve un hueco: por eso el test cruza ambos lados.
import { describe, it, expect } from 'vitest'
import { authErrorKey, codigoError, errorGoogle, TEXTO_CERRADA, TEXTO_ERROR } from '../authErrors.js'
import { esNavegadorDeApp } from '../navegadorApp.js'

describe('authErrorKey', () => {
  it('traduce los errores propios de /api/child-login', () => {
    expect(authErrorKey({ code: 'not_found' })).toBe('bad_code')
    expect(authErrorKey({ code: 'too_many' })).toBe('too_many')
  })

  it('traduce los de Firebase que sí pueden darse con Google', () => {
    expect(authErrorKey({ code: 'auth/too-many-requests' })).toBe('too_many')
    expect(authErrorKey({ code: 'auth/network-request-failed' })).toBe('network')
  })

  it('cae en unknown ante cualquier cosa rara, sin lanzar', () => {
    expect(authErrorKey(null)).toBe('unknown')
    expect(authErrorKey(undefined)).toBe('unknown')
    expect(authErrorKey({})).toBe('unknown')
    expect(authErrorKey({ code: 'auth/algo-que-no-existe' })).toBe('unknown')
  })

  it('toda clave que devuelve tiene mensaje en los tres idiomas', () => {
    const claves = [
      ...['auth/too-many-requests', 'auth/network-request-failed', 'not_found', 'too_many', 'lo-que-sea'].map(code => authErrorKey({ code })),
      ...['auth/popup-blocked', 'auth/network-request-failed', 'lo-que-sea'].map(code => errorGoogle({ code })),
    ]
    for (const clave of claves) for (const l of ['es', 'en', 'ca']) expect(TEXTO_ERROR[clave]?.[l], `${clave} en ${l}`).toBeTruthy()
  })
})

describe('entrar con Google', () => {
  it('cerrar la ventana no es un error', () => {
    for (const code of ['auth/popup-closed-by-user', 'auth/cancelled-popup-request', 'auth/user-cancelled']) expect(errorGoogle({ code })).toBeNull()
    expect(errorGoogle({ code: 'auth/popup-blocked' })).toBe('ventana')
    expect(errorGoogle(undefined)).toBe('google')
  })

  it('a quien vuelve sin entrar se le dice por qué puede ser, y el código sirve de clave', () => {
    for (const l of ['es', 'en', 'ca']) expect(TEXTO_CERRADA[l]).toBeTruthy()
    expect(codigoError({ code: 'auth/popup-blocked' })).toBe('popup-blocked')
    expect(codigoError({ code: 'auth/internal-error. (raro: a/b)' })).toMatch(/^[\w-]{1,40}$/)
    expect(codigoError(new TypeError('x'))).toBe('TypeError')
    expect(codigoError(undefined)).toBe('desconocido')
  })

  it('avisa solo dentro del navegador de otra app', () => {
    const ios = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko)'
    const android = 'Mozilla/5.0 (Linux; Android 15; Pixel 8'
    const dentro = [
      `${ios} Mobile/22B83 Instagram 360.0.0.30.109 (iPhone15,2; iOS 18_1; es_ES)`,
      `${ios} Mobile/22B83 [FBAN/FBIOS;FBAV/490.0.0.52.103;FBBV/659000000]`,
      `${ios} Mobile/22B83 musical_ly_37.1.0 JsSdk/2.0 BytedanceWebview/d8a21c6`,
      `${android}; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0.6778.104 Mobile Safari/537.36`,
    ]
    const fuera = [
      `${ios} Version/18.1 Mobile/15E148 Safari/604.1`,
      `${ios} CriOS/131.0.6778.103 Mobile/15E148 Safari/604.1`,
      `${android}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36`,
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0',
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15',
    ]
    for (const ua of dentro) expect(esNavegadorDeApp(ua), ua).toBe(true)
    for (const ua of fuera) expect(esNavegadorDeApp(ua), ua).toBe(false)
  })
})
