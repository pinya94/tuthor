// Promesas del aviso legal y la privacidad que se pueden romper sin querer:
// sin anuncios ni afiliados, sin nombres reales en los rankings y sin
// analítica antes de aceptar.
import { describe, it, expect, vi } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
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

describe('rankings sin nombres reales', () => {
  it('lo que se escribe en los récords no lleva nombre ni foto de la cuenta', () => {
    const a = leer('src/lib/activity.js')
    const f = a.slice(a.indexOf('async function updateLeaderboard'), a.indexOf('// Top-N del ranking'))
    expect(f).toContain('name: apodoDe(uid)')
    expect(f).toContain('photoURL: null')
  })
  it('las páginas pintan el apodo, no el campo name ni nombre', () => {
    expect(leer('src/components/MiniLeaderboard.jsx')).not.toMatch(/\{[^}]*entry\.name\b[^?]*\}<|photoURL/)
    expect(leer('src/pages/Top.jsx')).not.toMatch(/e\.nombre|displayName/)
  })
  it('las rules rechazan nombres y fotos', () => {
    const r = leer('firestore.rules')
    expect(r).toContain("d.name.matches('^[0-9]{1,2}-[0-9]{1,2}-[0-9]{2}$')")
    expect(r).toContain("d.keys().hasOnly(['apodo', 'puntos', 'updatedAt'])")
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
