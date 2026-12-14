import { describe, it, expect } from 'vitest'
import { datosQueFaltan } from '../datosGoogle'

const google = { providerId: 'google.com', displayName: 'Ana Gil', photoURL: 'https://x/f.jpg' }

describe('datosQueFaltan (invitado que se registra con Google)', () => {
  it('recupera nombre y foto cuando la cuenta vinculada los tiene vacíos', () => {
    expect(datosQueFaltan({ displayName: null, photoURL: null, providerData: [google] }))
      .toEqual({ displayName: 'Ana Gil', photoURL: 'https://x/f.jpg' })
  })
  it('no pisa lo que ya hay', () => {
    expect(datosQueFaltan({ displayName: 'Otro', photoURL: 'y', providerData: [google] })).toBeNull()
    expect(datosQueFaltan({ displayName: 'Otro', photoURL: null, providerData: [google] })).toEqual({ photoURL: 'https://x/f.jpg' })
  })
  it('sin Google (invitado, código de hijo) no hace nada', () => {
    expect(datosQueFaltan({ providerData: [] })).toBeNull()
    expect(datosQueFaltan(null)).toBeNull()
  })
})
