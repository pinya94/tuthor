// Pie de la pantalla de un juego (intro y final), bien separado del juego, que
// es lo importante. «Enviar a mi clase» va a la vista (EnviarClase): los
// profes son quienes más gente traen y en gris no lo encontraban. «Juegos
// similares» y «Juega con tus amigos» siguen plegados y discretos. El bloque
// de estudio («Más para practicar») se queda en los exámenes: el usuario pidió
// que en un juego no empuje a estudiar.
import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { GAMES, VARIANTES, disponibleEn, gameLabel } from '../lib/games'
import { ARTE_JUEGOS, ArteJuego, slugDeRuta } from './arte'
import BreadcrumbSchema from './BreadcrumbSchema'
import EnviarClase from './EnviarClase'
import { RETOS_EXAMENES, examenDeReto } from '../data/retosExamenes'
import AvisoDirecto from './reto/AvisoDirecto'
import { examRoute } from '../lib/exams'
import { porCurso } from '../lib/siguienteJuego'
import { GAMES as CATALOGO } from '../data/constants'

const idDe = slug => Object.keys(GAMES).find(k => slugDeRuta(GAMES[k].route) === slug)

// Otros juegos de la misma materia (uno por ruta, con dibujo y en este idioma),
// los de su mismo curso primero.
export function similares(slug, lang) {
  const actual = GAMES[idDe(slug)]
  if (!actual) return []
  const vistos = new Set([slug])
  const out = []
  for (const [id, g] of Object.entries(GAMES)) {
    const s = slugDeRuta(g.route)
    if (!s || vistos.has(s) || g.subject !== actual.subject || !ARTE_JUEGOS[s] || !disponibleEn(id, lang)) continue
    vistos.add(s)
    out.push({ slug: s, label: g.label[lang] ?? g.label.es, route: g.route })
  }
  return porCurso(slug, out)
}

// El examen de este juego, si se puede jugar en directo con amigos (su
// portada abre «Juega con tus amigos» con ?amigos=1)
function rutaConAmigos(slug) {
  const id = idDe(slug)
  const examen = id && RETOS_EXAMENES.find(e => e === `${id}-test`)
  return examen ? examRoute(examen) : null
}

// Para el buscador: Juegos › Fuerza Neta (y la variante, si la página es de una)
function migas(slug, pathname, lang) {
  const ficha = CATALOGO.find(g => slugDeRuta(g.path) === slug)
  if (!ficha) return null
  const variante = Object.keys(VARIANTES).find(v => pathname.endsWith(`/juegos/${v}`))
  return [
    { name: { en: 'Games', ca: 'Jocs' }[lang] ?? 'Juegos', path: '/juegos' },
    { name: { en: ficha.titleEn, ca: ficha.titleCa }[lang] ?? ficha.title, path: ficha.path },
    ...(variante ? [{ name: gameLabel(variante, lang), path: `/juegos/${variante}` }] : []),
  ]
}

function Plegable({ icono, titulo, abierto, onToggle, children }) {
  return (
    <>
      <h2><button type="button" onClick={onToggle} aria-expanded={abierto}
        className="flex items-center gap-2 text-white/45 hover:text-white text-sm font-semibold py-2 transition-colors">
        <span aria-hidden="true">{icono}</span>{titulo}
        <svg viewBox="0 0 24 24" className={`w-4 h-4 transition-transform ${abierto ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
      </button></h2>
      {abierto && children}
    </>
  )
}

const MONTADOS = {} // pantallas de inicio o finales montadas, por juego

export default function PieJuego({ slug: slugProp, className = 'mt-12' }) {
  const { tr, lang, localPath } = useLang()
  const { pathname } = useLocation()
  const slug = slugProp ?? slugDeRuta(pathname)
  const juegos = useMemo(() => similares(slug, lang), [slug, lang])
  const conAmigos = useMemo(() => rutaConAmigos(slug), [slug])
  const examenReto = useMemo(() => examenDeReto(idDe(slug) ?? slug), [slug])
  const pasos = useMemo(() => migas(slug, pathname, lang), [slug, pathname, lang])
  const [verSimilares, setVerSimilares] = useState(false)

  // Partida empezada: la pantalla de inicio o la final se va sin cambiar de
  // página, o sea, se ha pulsado Jugar o «Jugar de nuevo» (cada partida
  // cuenta, también las repetidas: que se repita dice que el juego gusta).
  // Si se cambia de página, la ruta ya es otra. Si al momento hay otra
  // pantalla de inicio o final montada, no se está jugando: «Jugar de nuevo»
  // que vuelve al inicio (contará al pulsar Jugar), un remontaje o StrictMode.
  useEffect(() => {
    if (!slug) return
    const ruta = window.location.pathname
    MONTADOS[slug] = (MONTADOS[slug] ?? 0) + 1
    return () => {
      MONTADOS[slug] -= 1
      setTimeout(() => {
        if (MONTADOS[slug] > 0 || window.location.pathname !== ruta) return
        const idioma = ruta.startsWith('/en') ? 'en' : ruta.startsWith('/ca') ? 'ca' : 'es'
        const variante = Object.keys(VARIANTES).find(v => ruta.endsWith(`/juegos/${v}`))
        import('../lib/estadisticasInternas').then(m => m.registrarEmpezada(variante ?? slug, idioma)).catch(() => {})
      }, 50)
    }
  }, [slug])

  return (
    <div className={`${className} border-t border-white/[0.06] pt-4`}>
      {pasos && <BreadcrumbSchema lang={lang} items={pasos} />}
      <AvisoDirecto examen={examenReto} className="mb-3" />
      <EnviarClase className="mb-1.5" />
      <div className="flex flex-wrap justify-center gap-x-6">
        {juegos.length > 0 && (
          <Plegable icono="🎮" titulo={tr({ es: 'Juegos similares', en: 'Similar games', ca: 'Jocs semblants' })}
            abierto={verSimilares} onToggle={() => setVerSimilares(v => !v)} />
        )}
        {conAmigos && (
          <Link to={`${localPath(conAmigos)}?amigos=1`} className="flex items-center gap-2 text-white/45 hover:text-white text-sm font-semibold py-2 transition-colors">
            <span aria-hidden="true">🎉</span>{tr({ es: 'Juega con tus amigos', en: 'Play with your friends', ca: 'Juga amb els teus amics' })}
          </Link>
        )}
      </div>

      {/* Siempre en el HTML, solo oculto: así los enlaces cuentan para el buscador */}
      {juegos.length > 0 && (
        <div hidden={!verSimilares}>
        <div className="mt-3 grid grid-cols-3 sm:grid-cols-4 gap-2">
          {juegos.map(j => (
            <Link key={j.slug} to={localPath(j.route)}
              className="group rounded-xl border border-white/[0.06] bg-white/[0.03] hover:bg-white/[0.08] p-1.5 text-center transition-colors">
              <ArteJuego slug={j.slug} className="w-full aspect-video rounded-md" />
              <span className="block mt-1 text-[11px] font-semibold leading-tight text-white/60 group-hover:text-white">{j.label}</span>
            </Link>
          ))}
        </div>
        </div>
      )}
    </div>
  )
}
