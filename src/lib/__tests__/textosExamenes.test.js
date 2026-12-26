// Los textos de los exámenes que se escriben con números y con nombres: «1 protón»
// y no «1 protones», los decimales con coma en castellano y catalán, y los nombres
// enteros. Cada ronda se genera muchas veces porque el caso raro (hidrógeno, un solo
// punto, una rueda a 112,5 rpm) sale pocas.
import { describe, it, expect } from 'vitest'
import * as atomo from '../construyeAtomo'
import * as enlace from '../queEnlace'
import * as serie from '../sigueSerie'
import * as rectas from '../cruceRectas'
import * as engranajes from '../engranajes'
import * as cuentas from '../cuentasClaras'
import * as masOMenos from '../masOMenos'
import * as fiesta from '../laFiesta'
import * as mercado from '../ofertaDemanda'
import * as calor from '../termometro'
import * as formulacion from '../formulacion'
import * as oceanos from '../continentesOceanos'
import * as climograma from '../climograma'
import * as cabe from '../cuantoCabe'
import * as acordes from '../escalasAcordes'
import { generarNivel } from '../portero'
import { FILOSOFOS, nombreCorto } from '../quienLoPenso'
import { conComa, contrae } from '../numeros'
import { rondaDeExamen, TEMAS_EXAMEN } from '../lecturaGraficos'
import { POOLS } from '../../data/trayectoriaLevels'

const IDIOMAS = ['es', 'en', 'ca']
const NIVELES = ['facil', 'medio', 'dificil']
const RONDAS = 250

// «2n + 1 puntos» sí es plural: es una suma
const UNO_EN_PLURAL = /(?<![\d.,]|[+·×−] )1 (protones|neutrones|electrones|puntos|goles|libros|árboles|días|papeletas|capas|semitonos|protons|neutrons|electrons|dots|goals|books|trees|days|tickets|layers|semitones|punts|gols|llibres|arbres|dies|paperetes|capes|semitons)\b/
const PUNTO_DECIMAL = /\d\.\d{1,2}(?!\d)/
const COMA_DECIMAL = /\d,\d{1,2}(?!\d)/

function revisa(texto, l) {
  expect(texto).not.toMatch(UNO_EN_PLURAL)
  expect(texto).not.toMatch(/undefined|NaN|\((es|s|ns)\)/)
  expect(texto).not.toMatch(l === 'en' ? COMA_DECIMAL : PUNTO_DECIMAL)
  if (l === 'en') expect(texto).not.toMatch(/\ba (augmented|[aeio]\w+ atom)/)
}

describe('los textos con números', () => {
  for (const [nombre, lib] of Object.entries({ atomo, enlace, serie, rectas, engranajes, cuentas, fiesta, cabe, acordes })) {
    it(`${nombre}: singulares, decimales y signos en los tres idiomas`, () => {
      for (const nivel of NIVELES) for (let i = 0; i < RONDAS; i++) {
        const r = lib.genRonda(nivel)
        for (const l of IDIOMAS) {
          const textos = [lib.explicacion(r, l), lib.enunciado?.(r, l) ?? '']
          for (const t of textos) {
            revisa(t, l)
            // ni «−0» ni dos signos seguidos: 9 + (−3)
            expect(t).not.toMatch(/−0(?![\d.,·])|[+−] −/)
          }
        }
      }
    })
  }

  it('átomo: también al decir qué ha fallado', () => {
    const r = { tipo: 'atomo', z: 2, a: 4, q: 0 }
    expect(atomo.pistaFallo(r, 'p1n2e2', 'es')).toBe('Con 1 protón sería el hidrógeno.')
    expect(atomo.pistaFallo(r, 'p3n2e2', 'en')).toBe('With 3 protons it would be lithium.')
  })

  it('El Portero y Trayectoria: la fórmula y la cuenta, con coma salvo en inglés', () => {
    for (const nivel of NIVELES) for (let i = 0; i < RONDAS; i++) {
      const { explanation } = generarNivel(nivel)
      for (const l of IDIOMAS) revisa(explanation[l], l)
    }
    for (const p of Object.values(POOLS).flat()) for (const l of IDIOMAS) {
      for (const o of p.options) revisa(conComa(o.label, l), l)
      for (const e of Object.values(p.explanation)) revisa(e[l], l)
    }
  })
})

describe('el catalán, con sus apóstrofos', () => {
  it('junta el artículo y la preposición con la palabra que toque', () => {
    for (const [montada, buena] of [
      ['Uneix els àtoms del aigua', 'Uneix els àtoms de l’aigua'],
      ['Al oxigen li’n falten 2', 'A l’oxigen li’n falten 2'],
      ['El Al actua i el I amb 1', 'L’Al actua i el I amb 1'], // los símbolos: alumini, iode
      ['3 kg de alumini', '3 kg d’alumini'],
      ['va de el Marroc a els Estats Units', 'va del Marroc als Estats Units'],
      ['tintura de iode', 'tintura de iode'],
    ]) {
      expect(contrae(montada, 'ca')).toBe(buena)
      expect(contrae(montada, 'es')).toBe(montada)
    }
  })

  it('en los exámenes que montan la frase con un nombre', () => {
    for (const [nombre, lib] of Object.entries({ enlace, fiesta, mercado, calor, formulacion, oceanos, climograma })) {
      for (const nivel of NIVELES) for (let i = 0; i < RONDAS; i++) {
        const r = lib.genRonda(nivel)
        for (const t of [lib.enunciado(r, 'ca'), lib.explicacion(r, 'ca')]) {
          expect(t, nombre).not.toMatch(/(?<![\p{L}’])(el|al|del?) (h?[aeouàèéíòóú]|i(?!o[dg])\p{L})|(?<!\p{L})(de|a) els? /iu)
        }
      }
    }
  })
})

describe('los gráficos, en su idioma', () => {
  it('meses, grupos y verbos: nada en castellano en inglés y catalán, ni «de els»', () => {
    const DE_OTRO = {
      es: /de el /,
      en: /\b(Ene|Abr|Ago|Dic|Lun|Mié|Sem|Jorn|Prueba|Grupo|ev)\b|\dº|did it (\w+ed|made|lost|sold|bought|the|rose|fell)\b/,
      ca: /\b(Ene|Ago|Dic|Lun|Mié|Sem|Prueba|Grupo|ev)\b|\dº|de els |de Grup/,
    }
    for (const [id, tema] of Object.entries(TEMAS_EXAMEN)) for (const nivel of Object.keys(tema.niveles)) {
      for (let i = 0; i < RONDAS; i++) for (const l of IDIOMAS) {
        const r = rondaDeExamen(id, nivel, l)
        for (const t of [r.pregunta, ...r.opciones, ...r.etiquetas, ...(r.leyenda ?? [])]) {
          expect(t).not.toMatch(UNO_EN_PLURAL)
          expect(t).not.toMatch(DE_OTRO[l])
        }
      }
    }
  })
})

describe('los nombres, enteros', () => {
  it('¿Más o menos?: Reino Unido no se queda en «Reino»', () => {
    for (const nivel of NIVELES) for (let i = 0; i < RONDAS; i++) {
      const r = masOMenos.genRonda(nivel)
      for (const l of IDIOMAS) {
        const texto = masOMenos.explicacion(r, l)
        for (const id of [r.anterior, r.actual]) {
          // de las montañas se quita la región: «Everest (Asia)»
          expect(texto).toContain(masOMenos.nombre(r.cat, id, l).replace(/ \(.*/, ''))
        }
      }
    }
  })

  it('¿Quién lo Pensó?: cada filósofo por el nombre con el que se le conoce', () => {
    const cortos = FILOSOFOS.map(f => nombreCorto(f, 'es'))
    expect(new Set(cortos).size).toBe(FILOSOFOS.length)
    expect(cortos).toEqual(expect.arrayContaining(['Platón', 'Tomás', 'Ockham', 'Descartes', 'Hegel', 'Ortega', 'Beauvoir']))
    for (const f of FILOSOFOS) for (const l of IDIOMAS) {
      expect(f.nombre[l]).toContain(nombreCorto(f, l))
      expect(nombreCorto(f, l).length, 'no cabe en la línea del tiempo').toBeLessThanOrEqual(11)
    }
  })
})
