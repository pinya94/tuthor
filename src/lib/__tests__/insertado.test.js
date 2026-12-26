import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { codigoInsertar, estaInsertado, saleDelMarco, sePuedeInsertar } from '../insertado'
import { esVueltaDeNavidad } from '../fechasClase'

const lee = f => readFileSync(new URL(`../../${f}`, import.meta.url), 'utf8')

describe('insertar un juego en otra web', () => {
  it('el código lleva la dirección, el título a salvo de comillas y ocupa el ancho', () => {
    const c = codigoInsertar('/ca/juegos/climograma', 'El "clima" <b>&</b>')
    expect(c).toContain('src="https://www.tuthor.es/ca/juegos/climograma"')
    expect(c).toContain('title="El &quot;clima&quot; &lt;b&gt;&amp;&lt;/b&gt;"')
    expect(c).toContain('width="100%"')
    expect(c.match(/<iframe/g)).toHaveLength(1)
  })
  it('un examen que sirve para varios temas se inserta con el suyo', () => {
    const ruta = '/examen/linea-temporal?tema=roma&nivel=eso'
    expect(sePuedeInsertar(ruta)).toBe(true)
    expect(codigoInsertar(ruta, 'x')).toContain('src="https://www.tuthor.es/examen/linea-temporal?tema=roma&amp;nivel=eso"')
  })
  it('el micrófono solo se pide en los juegos que lo usan', () => {
    expect(codigoInsertar('/juegos/dilo-en-ingles', 'x')).toContain('microphone')
    expect(codigoInsertar('/en/juegos/climograma', 'x')).not.toContain('microphone')
  })
  it('se insertan juegos y exámenes, no los listados ni los temas', () => {
    for (const r of ['/juegos/climograma', '/en/examen/roma', '/ca/examen/ciclo/ciclo-agua']) expect(sePuedeInsertar(r), r).toBe(true)
    for (const r of ['/juegos', '/juegos/eso/matematicas', '/ca/juegos/primaria', '/estudiar/historia/roma', '/info/juegos/climograma', '/']) expect(sePuedeInsertar(r), r).toBe(false)
  })
  it('el servidor deja insertar la web en otra', () => {
    expect(lee('../vercel.json')).not.toMatch(/X-Frame-Options|frame-ancestors/i)
  })
  it('sabe si está dentro de otra web', () => {
    const w = {}; w.self = w; w.top = w
    expect(estaInsertado(w)).toBe(false)
    expect(estaInsertado({ self: {}, top: {} })).toBe(true)
    expect(estaInsertado({ self: {}, get top() { throw new Error('SecurityError') } })).toBe(true)
  })
  it('los enlaces a otra página salen del marco; los de la misma, no', () => {
    const aqui = 'https://www.tuthor.es/juegos/climograma'
    expect(saleDelMarco('/juegos/orbita', aqui)).toBe(true)
    expect(saleDelMarco('https://otra.web/', aqui)).toBe(true)
    expect(saleDelMarco('#como', aqui)).toBe(false)
    expect(saleDelMarco('/juegos/climograma?reto=ABC', aqui)).toBe(false)
    expect(saleDelMarco('mailto:x@y.z', aqui)).toBe(false)
  })
})

describe('dentro de otra web, solo el juego', () => {
  it('el menú y el aviso de cookies no asoman ni mientras arranca', () => {
    expect(lee('../index.html')).toContain('.insertado [data-web] { display: none }')
    for (const f of ['components/Navbar.jsx', 'components/CookieBanner.jsx']) expect(lee(f), f).toContain(' data-web ')
  })
  it('no se carga Google Analytics ni se pregunta por las cookies', () => {
    const app = lee('App.jsx')
    expect(app).toContain('if (!INSERTADO) applyConsent(consent)')
    expect(app).toContain('{!INSERTADO && <CookieBanner')
  })
})

describe('«Enviar a mi clase» a la vista', () => {
  it('está en la portada de juegos, exámenes y fichas', () => {
    for (const f of ['components/PieJuego.jsx', 'components/ExamenMC.jsx', 'components/MechanicExam.jsx', 'pages/InfoJuegoFicha.jsx']) expect(lee(f), f).toContain('<EnviarClase')
  })
  it('desde la ficha se envía el juego', () => {
    expect(lee('pages/InfoJuegoFicha.jsx')).toContain('<EnviarClase ruta={localPath(ficha.path)}')
  })
})

describe('la vuelta de Navidad', () => {
  it('del 2 al 24 de enero', () => {
    expect(esVueltaDeNavidad(new Date(2027, 0, 8))).toBe(true)
    for (const d of [new Date(2026, 11, 24), new Date(2027, 0, 1), new Date(2027, 0, 25), new Date(2027, 1, 8)]) expect(esVueltaDeNavidad(d)).toBe(false)
  })
})
