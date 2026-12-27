import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import { buscarEnTuthor, nombreDeRuta } from '../descubre'
import { casiIgual, mismaPalabra } from '../buscador'
import { GAMES, disponibleEn } from '../games'
import { TOPIC_CATALOG } from '../topicCatalog'
import { PAGINAS_SUELTAS, PALABRAS_JUEGO, PALABRAS_TEMA } from '../../data/palabrasBuscador'

const rutas = (q, lang = 'es', o) => buscarEnTuthor(q, lang, 8, { flexible: true, ...o }).map(r => r.ruta)
const sitemap = fs.readFileSync('public/sitemap.xml', 'utf8')

describe('buscador', () => {
  // Lo que se escribe de verdad → un juego o página que tiene que salir
  const CASOS = {
    es: {
      mcm: '/juegos/bloques-primos', 'm.c.m.': '/juegos/bloques-primos', 'mínimo común múltiplo': '/juegos/bloques-primos', 'números primos': '/juegos/bloques-primos',
      pitágoras: '/juegos/angulo-recto', 'teorema de pitagoras': '/estudiar/matematicas/teorema-de-pitagoras', 'regla de tres': '/recursos/porcentajes/regla-de-tres',
      parábola: '/juegos/trayectoria', dividir: '/juegos/numpath', 'unidades de medida': '/juegos/escalera-unidades', 'ecuaciones de segundo grado': '/juegos/caza-la-raiz',
      acentos: '/juegos/pon-la-tilde', 'b y v': '/juegos/que-letra', 'g y j': '/juegos/que-letra', 'análisis sintáctico': '/juegos/analiza-frases',
      'sujeto y predicado': '/juegos/analiza-frases', sinónimos: '/juegos/fabrica-palabras', 'conjugar verbos': '/juegos/monta-el-verbo', 'comprensión lectora': '/juegos/detective-textos',
      'comunidades autónomas': '/juegos/puzle-mapa', capitales: '/juegos/geomapa', banderas: '/juegos/geomapa', volcanes: '/juegos/placas-movimiento',
      gases: '/juegos/bajo-presion', densidad: '/juegos/flota-o-se-hunde', mru: '/juegos/lee-el-movimiento', óptica: '/juegos/rayo-de-luz', planetas: '/juegos/orbita',
      mitosis: '/juegos/microscopio', adn: '/juegos/genetica', 'cadena trófica': '/juegos/cadena-alimentaria', huesos: '/juegos/rayos-x', rcp: '/juegos/reaccion',
      'notas musicales': '/juegos/pentagrama-path', phishing: '/juegos/ojo-al-mensaje', navidad: '/juegos/taller-congelado', 'escape room': '/juegos/codice-robado',
      ph: '/juegos/medidor-ph', fotosíntesis: '/estudiar/biologia/fotosintesis', 'juegos de fracciones': '/juegos/reparte-pastel', primaria: '/juegos/primaria',
    },
    en: {
      'telling the time': '/juegos/reloj-horas', pythagoras: '/juegos/angulo-recto', 'world map': '/juegos/geomapa', capitals: '/juegos/geomapa', volcanoes: '/juegos/placas-movimiento',
      density: '/juegos/flota-o-se-hunde', fractions: '/juegos/reparte-pastel', 'times tables': '/juegos/tablas-multiplicar', angles: '/juegos/angulo-recto', ww2: '/estudiar/historia/wwii',
    },
    ca: {
      pitàgores: '/juegos/angulo-recto', 'anàlisi sintàctica': '/juegos/analiza-frases', densitat: '/juegos/flota-o-se-hunde', 'cèl·lula': '/juegos/microscopio',
      fraccions: '/juegos/reparte-pastel', rellotge: '/juegos/reloj-horas', 'mapa de catalunya': '/juegos/puzle-mapa',
    },
  }
  for (const [lang, casos] of Object.entries(CASOS)) {
    it(`${lang}: lo que se busca de verdad encuentra su juego`, () => {
      for (const [q, ruta] of Object.entries(casos)) expect(rutas(q, lang), `«${q}»`).toContain(ruta)
    })
  }

  it('cada juego se encuentra por su nombre en su idioma', () => {
    for (const lang of ['es', 'en', 'ca']) for (const [id, g] of Object.entries(GAMES)) {
      if (!g.route || !disponibleEn(id, lang)) continue
      expect(rutas(g.label[lang] ?? g.label.es, lang), `${lang}: ${g.label[lang]}`).toContain(g.route)
    }
  })

  it('perdona una letra, y si no hay nada con todo, da lo que tenga algo', () => {
    expect(rutas('fraciones')).toContain('/juegos/reparte-pastel')
    expect(rutas('fraciones').some(r => /sintaxis|analiza-frases/.test(r))).toBe(false)
    for (const [q, ruta] of [['vanderas', '/juegos/geomapa'], ['uesos', '/juegos/rayos-x'], ['jeografia', '/estudiar/geografia']]) expect(rutas(q), q).toContain(ruta)
    expect(rutas('angles', 'en')).not.toContain('/estudiar/idiomas/ingles')
    expect(rutas('celula')).toContain('/juegos/microscopio')
    expect(rutas('volcan')).toContain('/juegos/placas-movimiento')
    expect(rutas('fracciones 4 primaria')[0]).toMatch(/fracciones|primaria/)
    expect(rutas('zzzz')).toEqual([])
    expect(rutas(' ')).toEqual([])
    expect(casiIgual('fraciones', 'fracciones') && casiIgual('verbso', 'verbos') && !casiIgual('casa', 'perro')).toBe(true)
  })

  it('no confunde lo corto con lo que empieza igual, ni los plurales', () => {
    expect(rutas('ph', 'en')).not.toContain('/estudiar/biologia/fotosintesis')
    expect(mismaPalabra('gases', 'gas') && mismaPalabra('angles', 'angle') && mismaPalabra('luces', 'luz') && mismaPalabra('ecuaciones', 'ecuacion')).toBe(true)
    expect(mismaPalabra('gas', 'gastos') || mismaPalabra('mes', 'mesa')).toBe(false)
  })

  it('deja sitio a los juegos y no repite páginas', () => {
    for (const q of ['matemáticas', 'historia', 'inglés', 'lengua', 'música', 'ciencias naturales', 'sociales']) {
      const r = buscarEnTuthor(q, 'es', 8, { flexible: true })
      expect(r.filter(x => x.tipo === 'juego').length, q).toBeGreaterThanOrEqual(3)
      expect(r.length).toBeLessThanOrEqual(8)
      expect(new Set(r.map(x => x.ruta)).size).toBe(r.length)
    }
  })

  it('todas las páginas de estudio del sitemap se encuentran', () => {
    const paginas = [...sitemap.matchAll(/<loc>https:\/\/www\.tuthor\.es(\/estudiar\/[^<]+)<\/loc>/g)].map(m => m[1])
    expect(paginas.length).toBeGreaterThan(90)
    // nombreDeRuta mira en el mismo índice que el buscador
    expect(paginas.filter(p => !nombreDeRuta(p))).toEqual([])
  })

  it('las palabras a mano son de temas, juegos y páginas que existen', () => {
    for (const k of Object.keys(PALABRAS_TEMA)) { const [m, t] = k.split('/'); expect(TOPIC_CATALOG[m]?.temas?.[t], k).toBeTruthy() }
    const slugs = new Set(Object.values(GAMES).map(g => g.route?.split('/').pop()))
    for (const s of Object.keys(PALABRAS_JUEGO)) expect(slugs.has(s), s).toBe(true)
    for (const [ruta] of PAGINAS_SUELTAS) expect(sitemap.includes(`<loc>https://www.tuthor.es${ruta}</loc>`), ruta).toBe(true)
  })
})
