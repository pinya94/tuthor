// Invariantes de las preparaciones del microscopio. Lo que de verdad
// importa: que la marca caiga DENTRO de la foto (una marca fuera señala al
// vacío y la pregunta no tiene respuesta posible), que siempre haya cuatro
// opciones distintas con la correcta entre ellas, y que los distractores
// sean del mismo bicho siempre que se pueda — si no, se acierta por
// eliminación sin saber nada.
import { describe, it, expect } from 'vitest'
import { PREPARACIONES, GRUPOS } from '../../data/preparaciones'
import {
  OPCIONES_POR_RONDA, preparacionesDe, gruposDisponibles,
  opcionesPara, nuevaRonda, barajar, encuadre, OPCIONES_NIVEL, claveRonda,
} from '../preparaciones'

describe('datos de las preparaciones', () => {
  it('cada preparación tiene título en los tres idiomas, foto y crédito', () => {
    for (const p of PREPARACIONES) {
      for (const lang of ['es', 'en', 'ca']) {
        expect(p.titulo[lang], `${p.id}.titulo.${lang}`).toBeTruthy()
      }
      expect(p.foto, `${p.id}.foto`).toMatch(/^\/microscopio\/.+\.(jpg|png|webp)$/)
      // El crédito no es opcional: son fotos de terceros aunque la licencia
      // no obligue a atribuir (ver PROCEDENCIA.md).
      expect(p.credito, `${p.id} sin crédito`).toBeTruthy()
      expect(GRUPOS[p.grupo], `${p.id}: grupo "${p.grupo}" no existe`).toBeDefined()
    }
  })

  it('cada zona está nombrada en los tres idiomas y tiene su dato', () => {
    for (const p of PREPARACIONES) {
      expect(p.zonas.length, `${p.id} sin zonas`).toBeGreaterThan(0)
      for (const z of p.zonas) {
        for (const lang of ['es', 'en', 'ca']) {
          expect(z.nombre[lang], `${p.id}/${z.id}.nombre.${lang}`).toBeTruthy()
          expect(z.dato[lang], `${p.id}/${z.id}.dato.${lang}`).toBeTruthy()
        }
      }
    }
  })

  it('ninguna marca se sale de la foto', () => {
    // En porcentaje: el círculo entero (centro ± radio) tiene que caber en
    // 0-100. Una marca que se sale señala fuera de la imagen.
    for (const p of PREPARACIONES) {
      for (const { id, marca } of p.zonas) {
        expect(marca.r, `${p.id}/${id}: radio no positivo`).toBeGreaterThan(0)
        expect(marca.cx - marca.r, `${p.id}/${id} se sale por la izquierda`).toBeGreaterThanOrEqual(0)
        expect(marca.cx + marca.r, `${p.id}/${id} se sale por la derecha`).toBeLessThanOrEqual(100)
        expect(marca.cy - marca.r, `${p.id}/${id} se sale por arriba`).toBeGreaterThanOrEqual(0)
        expect(marca.cy + marca.r, `${p.id}/${id} se sale por abajo`).toBeLessThanOrEqual(100)
      }
    }
  })

  it('dentro de una preparación no hay dos zonas con el mismo nombre', () => {
    // Serían dos opciones idénticas en la misma pregunta: una de las dos
    // sería correcta y no habría forma de elegirla.
    for (const p of PREPARACIONES) {
      const nombres = p.zonas.map(z => z.nombre.es)
      expect(new Set(nombres).size, `${p.id}: nombres repetidos`).toBe(nombres.length)
    }
  })

  it('ningún nombre se repite entre preparaciones distintas', () => {
    // Los nombres llevan dentro de qué son ("Pata del piojo", no "Pata"):
    // dos zonas llamadas igual en fotos distintas darían una pregunta con
    // dos respuestas válidas y solo una contada como buena.
    const vistos = new Map()
    for (const p of PREPARACIONES) {
      for (const z of p.zonas) {
        const previo = vistos.get(z.nombre.es)
        expect(previo, `"${z.nombre.es}" está en ${previo} y en ${p.id}`).toBeUndefined()
        vistos.set(z.nombre.es, p.id)
      }
    }
  })

  it('hay suficientes nombres distintos en total para llenar las opciones', () => {
    const todos = new Set(PREPARACIONES.flatMap(p => p.zonas.map(z => z.nombre.es)))
    expect(todos.size).toBeGreaterThanOrEqual(OPCIONES_POR_RONDA)
  })
})

describe('encuadre', () => {
  it('la marca cabe entera en el trozo de foto que se enseña', () => {
    for (const p of PREPARACIONES) {
      for (const z of p.zonas) {
        const { cx, cy, r, razon, c } = encuadre(p, z)
        expect(c.x + c.w, p.id).toBeLessThanOrEqual(100)
        expect(c.y + c.h, p.id).toBeLessThanOrEqual(100)
        const ry = r * razon // r va en % del ancho
        for (const v of [cx - r, cy - ry]) expect(v, `${p.id}/${z.id}`).toBeGreaterThanOrEqual(0)
        for (const v of [cx + r, cy + ry]) expect(v, `${p.id}/${z.id}`).toBeLessThanOrEqual(100)
      }
    }
  })

  it('las medidas declaradas son las del fichero', async () => {
    const { default: sharp } = await import('sharp')
    for (const p of PREPARACIONES) {
      const m = await sharp('public' + p.foto).metadata()
      expect([m.width, m.height], p.id).toEqual(p.medidas)
    }
  })
})

describe('gruposDisponibles', () => {
  it('solo devuelve grupos que tienen preparaciones detrás', () => {
    for (const g of gruposDisponibles()) {
      expect(preparacionesDe(g).length, `grupo ${g} vacío`).toBeGreaterThan(0)
    }
  })
})

describe('opcionesPara', () => {
  const piojo = PREPARACIONES.find(p => p.id === 'piojo')

  it('incluye la respuesta correcta y no repite ninguna', () => {
    for (const z of piojo.zonas) {
      const op = opcionesPara(piojo, z)
      expect(op).toContain(z.nombre.es)
      expect(new Set(op).size).toBe(op.length)
      expect(op).toHaveLength(OPCIONES_POR_RONDA)
    }
  })

  it('las falsas son siempre de la propia foto, nunca de otra', () => {
    // «Pata del piojo» como respuesta para el núcleo de una célula se
    // descarta sin saber nada.
    for (const p of PREPARACIONES) {
      const suyas = [...p.zonas.map(z => z.nombre.es), ...p.otras.map(o => o.es)]
      expect(new Set(suyas).size, `${p.id}: respuestas repetidas`).toBe(suyas.length)
      for (const z of p.zonas) for (const o of opcionesPara(p, z)) expect(suyas).toContain(o)
    }
  })

  it('cada foto tiene respuestas para el nivel difícil, en los tres idiomas', () => {
    for (const p of PREPARACIONES) {
      for (const lang of ['es', 'en', 'ca']) {
        for (const n of Object.values(OPCIONES_NIVEL)) {
          const op = opcionesPara(p, p.zonas[0], lang, Math.random, n)
          expect(new Set(op).size, `${p.id} ${lang}`).toBe(n)
          expect(op.every(Boolean)).toBe(true)
        }
      }
    }
  })

  it('los acompañantes de fuera cambian entre partidas', () => {
    // Con los distractores en orden fijo, una zona salía SIEMPRE con los
    // mismos tres nombres al lado: jugarla una vez bastaba para recordar cuál
    // de los cuatro era, sin volver a mirar la foto. Las zonas de la propia
    // preparación sí pueden repetirse — son pocas y deben salir todas.
    const hoja = PREPARACIONES.find(p => p.id === 'hoja')
    const combinaciones = new Set()
    for (let i = 0; i < 60; i++) {
      combinaciones.add([...opcionesPara(hoja, hoja.zonas[0])].sort().join('|'))
    }
    expect(combinaciones.size).toBeGreaterThan(1)
  })

  it('funciona en inglés y catalán', () => {
    for (const lang of ['en', 'ca']) {
      const op = opcionesPara(piojo, piojo.zonas[0], lang)
      expect(op).toContain(piojo.zonas[0].nombre[lang])
      expect(op.every(Boolean)).toBe(true)
    }
  })
})

describe('nuevaRonda', () => {
  it('devuelve foto, zona señalada y opciones que la incluyen', () => {
    const r = nuevaRonda('todas', 'es', () => 0)
    expect(r.preparacion).toBeDefined()
    expect(r.zona).toBeDefined()
    expect(r.opciones).toContain(r.zona.nombre.es)
    expect(r.opciones).toHaveLength(OPCIONES_POR_RONDA)
  })

  it('la zona pertenece siempre a la preparación que se enseña', () => {
    // Señalar en la foto del piojo una zona de la hoja sería una pregunta
    // sin respuesta correcta visible.
    for (let i = 0; i < 40; i++) {
      const r = nuevaRonda()
      expect(r.preparacion.zonas).toContain(r.zona)
    }
  })

  it('filtrando por grupo solo salen preparaciones de ese grupo', () => {
    for (const g of gruposDisponibles()) {
      for (let i = 0; i < 10; i++) {
        expect(nuevaRonda(g).preparacion.grupo).toBe(g)
      }
    }
  })

  it('no repite las zonas que se acaban de ver', () => {
    let vistas = []
    for (let i = 0; i < 100; i++) {
      const r = nuevaRonda('todas', 'es', Math.random, { evitar: vistas })
      const k = claveRonda(r.preparacion, r.zona)
      expect(vistas).not.toContain(k)
      vistas = [k, ...vistas].slice(0, 5)
    }
  })

  it('un grupo sin preparaciones da null, no revienta', () => {
    expect(nuevaRonda('grupo-inventado')).toBe(null)
  })
})

describe('barajar', () => {
  it('no pierde ni duplica elementos', () => {
    const original = ['a', 'b', 'c', 'd']
    const mezclado = barajar(original)
    expect([...mezclado].sort()).toEqual(['a', 'b', 'c', 'd'])
    expect(original).toEqual(['a', 'b', 'c', 'd']) // no muta
  })

  it('la correcta no cae siempre en la misma posición', () => {
    // Sin barajar de verdad, la primera opción sería siempre la respuesta y
    // el juego se resolvería sin mirar la foto.
    const posiciones = new Set()
    for (let i = 0; i < 60; i++) {
      posiciones.add(nuevaRonda('todas', 'es').opciones.indexOf(
        nuevaRonda('todas', 'es').zona.nombre.es,
      ))
    }
    expect(posiciones.size).toBeGreaterThan(1)
  })
})

describe('el reparto por grupos', () => {
  it('ningún grupo se queda con una sola foto', () => {
    // Elegir "Plantas" y ver siempre la misma imagen no es un filtro, es un
    // atajo: con una sola preparación el alumno reconoce la foto antes de
    // mirar la marca. Pasaba en cuatro de los cinco grupos.
    for (const g of gruposDisponibles()) {
      expect(preparacionesDe(g).length, `grupo ${g}`).toBeGreaterThanOrEqual(2)
    }
  })

  it('todas las fotos declaradas existen en public/microscopio', async () => {
    // Una ruta mal escrita deja la pregunta sin imagen y no lo caza nada más:
    // la marca se dibuja igual, sobre un hueco.
    const { existsSync } = await import('node:fs')
    for (const p of PREPARACIONES) {
      expect(existsSync('public' + p.foto), `${p.id}: falta ${p.foto}`).toBe(true)
    }
  })
})
