import { CONTENIDO_TEMA } from '../data/estudioTemaContenido'
import AsiSePractica from './AsiSePractica'
import ComoAprender from './ComoAprender'
import { COMO_APRENDER } from '../data/comoAprender'
import PracticaArriba from './PracticaArriba'
import ProfeComparte from './ProfeComparte'
import TemaSchema from './TemaSchema'
import TablaTema from './TablaTema'
import { ancla, enParrafos, ideaPrincipal } from '../lib/lectura'

const BLOQUE = 'scroll-mt-20 rounded-2xl border border-white/10 bg-[#111827]/80 p-4 sm:p-6'
const H2 = 'text-white font-black text-xl mb-3'
const TEXTO = 'text-white/75 text-[15px] sm:text-base leading-relaxed'

const norm = lang => (lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es')

// title/description de un tema con contenido propio, o null. Lo usan las
// páginas de estudio para su PageMeta; el prerender resuelve lo mismo en
// scripts/seoMeta.mjs a partir del mismo CONTENIDO_TEMA.
export function contenidoMeta(tema, lang) {
  const c = CONTENIDO_TEMA[tema]
  if (!c) return null
  const L = norm(lang)
  return { title: c.metaTitle[L] || c.metaTitle.es, desc: c.metaDesc[L] || c.metaDesc.es }
}

// Una celda de tabla: texto igual en todos los idiomas (material en castellano)
// o un objeto {es, en, ca}.
const celda = (x, L) => (typeof x === 'string' ? x : x[L] ?? x.es)

// Bloque de contenido propio (resumen + puntos clave) de una página de estudio
// por tema. Devuelve null si el tema no tiene contenido, así que se puede
// colocar sin condiciones en cualquier página de tema (ciencias, geografía,
// historia). La misma fuente alimenta el prerender (seoMeta.mjs).
// Opcionales: `secciones` [{ titulo, texto?, tabla?: { columnas, filas }, lista? }]
// y `preguntas` [{ p, r }] — para los temas que la gente busca en Google y
// necesitan algo más que un resumen (tablas, ejemplos, dudas frecuentes).
// `practica`: un ejercicio jugable (p. ej. <PracticaFrase>) que se pinta tras
// los puntos clave; si lo hay, sustituye a la tarjeta de PracticaArriba.
export default function ContenidoTema({ tema, lang = 'es', className = '', practica = null }) {
  const c = CONTENIDO_TEMA[tema]
  if (!c) return null
  const L = norm(lang)
  const pick = obj => obj[L] ?? obj.es
  const tResumen = L === 'ca' ? 'Resum' : L === 'en' ? 'Summary' : 'Resumen'
  const tPuntos = L === 'ca' ? 'Punts clau' : L === 'en' ? 'Key points' : 'Puntos clave'

  const tEjercicios = L === 'ca' ? 'Exercicis resolts' : L === 'en' ? 'Practice questions with answers' : 'Ejercicios resueltos'
  const tPreguntas = L === 'ca' ? 'Preguntes freqüents' : L === 'en' ? 'Frequently asked questions' : 'Preguntas frecuentes'
  const [primero, ...demas] = pick(c.resumen)
  const { idea, resto } = ideaPrincipal(primero)
  const guia = COMO_APRENDER[tema]
  const apartados = [tPuntos, ...(guia ? [pick(guia.titulo)] : []), ...(c.secciones ?? []).map(s => pick(s.titulo)), ...(c.ejercicios ? [tEjercicios] : []), ...(c.preguntas ? [tPreguntas] : [])]

  return (
    <>
    <TemaSchema c={c} lang={L} />
    {/* Lo que se puede jugar del tema, adelantado (ver PracticaArriba) */}
    {!practica && <PracticaArriba />}
    <article className={`max-w-2xl mx-auto w-full mb-8 space-y-4 ${className}`}>
      {/* La respuesta a lo que se ha buscado, lo primero y en grande */}
      <section className={BLOQUE}>
        <h2 className={H2}>{tResumen}</h2>
        {idea && <p className="border-l-4 border-amber-400 pl-3.5 text-white text-[17px] sm:text-lg font-semibold leading-relaxed mb-3">{idea}</p>}
        <div className="space-y-3">
          {[...(resto ? enParrafos(resto) : []), ...demas.flatMap(p => enParrafos(p))].map((p, i) => <p key={i} className={TEXTO}>{p}</p>)}
        </div>
      </section>

      {/* Índice: enlaces a cada apartado, para quien viene a por una tabla
          o unos ejercicios. Google los usa para «Ir a…» en los resultados. */}
      {apartados.length > 2 && (
        <nav aria-label={L === 'ca' ? 'En aquesta pàgina' : L === 'en' ? 'On this page' : 'En esta página'} className={BLOQUE}>
          <p className="text-white/50 text-xs font-bold uppercase tracking-widest mb-2">{L === 'ca' ? 'En aquesta pàgina' : L === 'en' ? 'On this page' : 'En esta página'}</p>
          <ul className="grid sm:grid-cols-2 gap-x-5">
            {apartados.map(x => (
              <li key={x}><a href={`#${ancla(x)}`} className="flex items-baseline gap-2 py-1.5 text-sky-300 hover:text-sky-200 text-[15px] font-semibold leading-snug"><span aria-hidden="true" className="text-white/30">↓</span>{x}</a></li>
            ))}
          </ul>
        </nav>
      )}

      <section id={ancla(tPuntos)} className={BLOQUE}>
        <h2 className={H2}>{tPuntos}</h2>
        <ul className="space-y-2.5">
          {pick(c.puntosClave).map((punto, i) => (
            <li key={i} className="flex items-start gap-3 text-white/80 text-[15px] leading-relaxed">
              <span className="shrink-0 mt-0.5 w-5 h-5 rounded-full bg-amber-400/15 text-amber-300 text-[11px] font-black flex items-center justify-center" aria-hidden="true">✓</span>
              <span>{punto}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Con práctica dentro de la página, solo los demás juegos */}
      {guia
        ? <ComoAprender guia={guia} id={ancla(pick(guia.titulo))} anclas={{ ejercicios: ancla(tEjercicios) }} className={`${BLOQUE} scroll-mt-20`} />
        : <AsiSePractica className={BLOQUE} sinPrincipal={!!practica} />}

      {practica && <div id="practica" className="scroll-mt-20">{practica}</div>}

      {c.secciones?.map((sec, i) => (
        <section key={i} id={ancla(pick(sec.titulo))} className={BLOQUE}>
          <h2 className={H2}>{pick(sec.titulo)}</h2>
          {sec.texto && <div className="space-y-3 mb-3">{pick(sec.texto).flatMap(x => enParrafos(x)).map((x, j) => <p key={j} className={TEXTO}>{x}</p>)}</div>}
          {sec.tabla && <TablaTema columnas={pick(sec.tabla.columnas)} filas={sec.tabla.filas.map(fila => fila.map(x => celda(x, L)))} />}
          {sec.lista && (
            <ul className="space-y-2">
              {pick(sec.lista).map((x, j) => (
                <li key={j} className={`flex items-start gap-2.5 ${TEXTO}`}>
                  <span className="text-amber-400 shrink-0 mt-0.5" aria-hidden="true">▸</span><span>{x}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {c.ejercicios && (
        // Ejercicios con la solución desplegable: el texto de la solución
        // está en el HTML (prerender), así que cuenta para «ejercicios de X
        // con soluciones», pero el alumno puede intentarlo antes de mirar.
        <section id={ancla(tEjercicios)} className={BLOQUE}>
          <h2 className={H2}>{tEjercicios}</h2>
          <ol className="space-y-3">
            {c.ejercicios.map((ej, i) => (
              <li key={i} className="rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-3">
                <p className="text-white text-[15px] leading-relaxed"><span className="text-amber-400 font-black mr-1.5">{i + 1}.</span>{celda(ej.e, L)}</p>
                <details className="mt-1.5 group">
                  <summary className="cursor-pointer text-sky-300 text-sm font-bold select-none">{L === 'ca' ? 'Veure la solució' : L === 'en' ? 'Show the answer' : 'Ver la solución'}</summary>
                  <p className="text-white/80 text-[15px] leading-relaxed mt-1.5">{celda(ej.s, L)}</p>
                </details>
              </li>
            ))}
          </ol>
        </section>
      )}

      {c.preguntas && (
        <section id={ancla(tPreguntas)} className={BLOQUE}>
          <h2 className={H2}>{tPreguntas}</h2>
          <div className="divide-y divide-white/10">
            {c.preguntas.map((q, i) => (
              <div key={i} className="py-3.5 first:pt-0 last:pb-0">
                <h3 className="text-white font-bold text-base mb-1">{pick(q.p)}</h3>
                <p className={TEXTO}>{pick(q.r)}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
    <ProfeComparte />
    {/* Lo que la página pone a partir de aquí son sus juegos y exámenes */}
    <span data-fin-contenido-tema="" className="block scroll-mt-20" />
    </>
  )
}
