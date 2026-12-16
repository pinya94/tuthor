// Promesas del aviso legal y la privacidad que se pueden romper sin querer:
// sin anuncios ni afiliados, sin nombres reales en los rankings y sin
// analítica antes de aceptar.
import { describe, it, expect, vi } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { nombreDePila, enRanking } from '../apodoAuto'
import { consentSignal, applyConsent, sinAvisoCookies } from '../consent'

const raiz = join(import.meta.dirname, '../../..')
const leer = p => readFileSync(join(raiz, p), 'utf8')
function ficheros(dir) {
  return readdirSync(join(raiz, dir), { withFileTypes: true }).flatMap(d => {
    const p = `${dir}/${d.name}`
    if (d.isDirectory()) return d.name === '__tests__' ? [] : ficheros(p)
    return /\.(jsx?|html)$/.test(d.name) ? [p] : []
  })
}

describe('sin publicidad ni afiliados', () => {
  it('ningún fichero carga AdSense ni enlaza a iGraal', () => {
    const malos = ['index.html', ...ficheros('src'), ...ficheros('public')].filter(f => /googlesyndication|adsbygoogle|igraal\.com/i.test(leer(f)))
    expect(malos).toEqual([])
  })
})

describe('rankings: solo el nombre de pila', () => {
  it('recorta apellidos y descarta lo que no es un nombre', () => {
    const casos = { 'Marc': 'Marc', 'Ana Gil López': 'Ana', 'Gil López, Ana María': 'Ana', 'Núria Puig': 'Núria', '1234 ESO': null, 'ana@centro.es': null, 'X': null, '': null }
    for (const [a, b] of Object.entries(casos)) expect(nombreDePila(a), a).toBe(b)
    expect(nombreDePila(null)).toBeNull()
    expect(enRanking('u1', 'Ana Gil').texto).toBe('Ana')
    expect(enRanking('u1', '3-7-42').texto).toMatch(/^\S+ \S+ \d\d$/) // clave de apodo: sale el apodo
  })
  it('los récords no llevan apellidos ni foto', () => {
    const a = leer('src/lib/activity.js')
    const f = a.slice(a.indexOf('async function updateLeaderboard'), a.indexOf('// Top-N del ranking'))
    expect(f).toContain('name: nombreDePila(nombre) ?? apodoDe(uid)')
    expect(f).toContain('photoURL: null')
  })
  it('las páginas pasan por enRanking', () => {
    expect(leer('src/components/MiniLeaderboard.jsx')).toContain('enRanking(')
    expect(leer('src/components/MiniLeaderboard.jsx')).not.toMatch(/photoURL/)
    expect(leer('src/pages/Top.jsx')).toContain('enRanking(e.uid, e.nombre, lang)')
  })
  it('las rules rechazan nombres con apellidos y fotos', () => {
    const r = leer('firestore.rules')
    expect(r).toContain("d.name.matches('^[^ ,@]{1,20}$')")
    expect(r).toContain("d.nombre.matches('^[^ ,@]{1,20}$')")
    expect(r).toContain('d.photoURL == null')
  })
})

describe('analítica solo con permiso', () => {
  it('index.html no descarga Google Analytics', () => expect(leer('index.html')).not.toContain('googletagmanager.com'))
  it('los permisos de anuncios están siempre denegados', () => {
    expect(consentSignal({ analytics: true, advertising: true })).toEqual({ ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' })
    expect(consentSignal(null).analytics_storage).toBe('denied')
  })
  it('el script solo se añade tras aceptar, y una vez', () => {
    const puestos = []
    vi.stubGlobal('window', { gtag: vi.fn() })
    vi.stubGlobal('document', { createElement: () => ({}), head: { appendChild: s => puestos.push(s.src) } })
    applyConsent(null); applyConsent({ analytics: false })
    expect(puestos).toEqual([])
    applyConsent({ analytics: true }); applyConsent({ analytics: true })
    expect(puestos).toHaveLength(1)
    vi.unstubAllGlobals()
  })
  it('en los enlaces de clase no sale el aviso', () => {
    expect(sinAvisoCookies({ pathname: '/reto/ABC234', search: '' })).toBe(true)
    expect(sinAvisoCookies({ pathname: '/ca/examen/tema', search: '?reto=ABC234' })).toBe(true)
    expect(sinAvisoCookies({ pathname: '/juegos/orbita', search: '' })).toBe(false)
  })
})
