// /profesores/<slug>: una página por herramienta de profe (data/landingsProfe.js).
// Entran desde Google buscando UNA cosa («pasar lista online», «escape room
// educativo»…); aquí la encuentran explicada, con el botón para probarla y,
// debajo, el resto de lo que Tuthor les da gratis.
import { Link, Navigate, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useLang } from '../context/LangContext'
import SEOEstatico from '../components/SEOEstatico'
import BreadcrumbSchema from '../components/BreadcrumbSchema'
import { LANDINGS_PROFE, LANDING_PROFE } from '../data/landingsProfe'
import { porTemporada } from '../lib/fechasClase'
import { trackEvent } from '../lib/analytics'
import { DEMOS } from '../components/profesor/DemosLanding'
import { PasarLista, Cuaderno, Candado, Pupitre } from '../components/IconosProfesor'
import { Lista, Trofeo, Libro, Pizarra, Familia } from '../components/Iconos'

// El icono propio de cada página de herramienta (la clave es su emoji).
const ICONOS = { '📋': PasarLista, '📒': Cuaderno, '📝': Lista, '🏆': Trofeo, '🏠': Libro, '🔐': Candado, '📽️': Pizarra, '🏫': Pupitre, '👪': Familia }
function IconoPagina({ emoji, className }) {
  const Icono = ICONOS[emoji]
  return Icono ? <Icono className={className} /> : null
}

function FaqSchema({ faq, tr }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(f => ({ '@type': 'Question', name: tr(f.q), acceptedAnswer: { '@type': 'Answer', text: tr(f.a) } })),
  }
  return <Helmet><script type="application/ld+json">{JSON.stringify(schema)}</script></Helmet>
}

export default function LandingProfe() {
  const { slug } = useParams()
  const { lang, tr, localPath } = useLang()
  const l = LANDING_PROFE[slug]
  // Solo existen en castellano y catalán (público: profes de España)
  if (!l || lang === 'en') return <Navigate to={localPath('/profesores')} replace />
  const path = `/profesores/${l.slug}`
  // Lo de Navidad, primero solo en sus fechas. En catalán no: es el único que hay.
  const ordena = xs => (lang === 'es' ? porTemporada(xs) : xs)
  const [cta, cta2] = ordena([l.cta, l.cta2].filter(c => c && (!c.soloEs || lang === 'es')))
  const boton = (c, principal) => (
    <Link key={c.to} to={localPath(c.to)} onClick={() => trackEvent('landing_profe_cta', { item_id: l.slug, destino: c.to })}
      className={principal
        ? 'inline-flex items-center px-6 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-black text-sm sm:text-base'
        : 'inline-flex items-center px-6 py-3.5 rounded-xl border border-white/15 hover:bg-white/[0.06] text-white font-bold text-sm sm:text-base'}>
      {tr(c.label)} →
    </Link>
  )
  const demo = DEMOS[l.slug]
  const otras = LANDINGS_PROFE.filter(x => x.slug !== l.slug)
  const rel = l.rel.map(s => LANDING_PROFE[s]).filter(Boolean)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
      <SEOEstatico path={path} />
      <BreadcrumbSchema lang={lang} items={[
        { name: 'Tuthor', path: '/' },
        { name: tr({ es: 'Profesores', ca: 'Professors' }), path: '/profesores' },
        { name: tr(l.kicker), path },
      ]} />
      <FaqSchema faq={l.faq} tr={tr} />

      <nav className="text-white/40 text-xs mt-6 mb-6">
        <Link to={localPath('/profesores')} className="hover:text-white/70">← {tr({ es: 'Herramientas para profesores', ca: 'Eines per a professors' })}</Link>
      </nav>

      <header className={demo && !demo.ancho ? 'grid lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-10 items-center' : ''}>
        <div>
          <p className="text-teal-300 text-[11px] font-black uppercase tracking-widest flex items-center gap-1.5"><IconoPagina emoji={l.emoji} className="w-4 h-4" /> {tr(l.kicker)} · {tr({ es: 'Gratis', ca: 'Gratis' })}</p>
          <h1 className="text-white font-black text-3xl sm:text-5xl leading-[1.08] mt-2">{tr(l.h1)}</h1>
          <p className="text-white/70 text-lg sm:text-xl mt-4 leading-snug">{tr(l.sub)}</p>
          <div className="flex flex-wrap gap-3 mt-6">
            {boton(cta, true)}
            {cta2 && boton(cta2, false)}
          </div>
          <p className="text-white/40 text-xs mt-3">
            {l.libre
              ? tr({ es: 'Sin registrarte: abre y juega.', ca: 'Sense registrar-te: obre i juga.' })
              : tr({ es: 'Gratis durante la beta, sin tarjeta ni permanencia.', ca: 'Gratis durant la beta, sense targeta ni permanència.' })}
          </p>
        </div>
        {demo && !demo.ancho && <div><demo.C /></div>}
      </header>
      {demo?.ancho && <section className="mt-8"><demo.C /></section>}

      <section className="mt-14">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {ordena(l.puntos).map(p => (
            <div key={p.e + tr(p.t)} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-3xl">{p.e}</p>
              <h2 className="text-white font-black text-[15px] mt-2 leading-tight">{tr(p.t)}</h2>
              <p className="text-white/55 text-[13px] mt-1 leading-snug">{tr(p.d)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-white font-black text-2xl sm:text-3xl text-center">{tr({ es: 'En tres pasos', ca: 'En tres passos' })}</h2>
        <ol className="grid sm:grid-cols-3 gap-3 mt-6">
          {l.pasos.map((p, i) => (
            <li key={i} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center">
              <span className="mx-auto w-10 h-10 rounded-full bg-teal-500/20 border border-teal-400/40 text-teal-200 font-black text-lg flex items-center justify-center">{i + 1}</span>
              <p className="text-white/80 text-sm mt-3">{tr(p)}</p>
            </li>
          ))}
        </ol>
        <div className="flex justify-center mt-6">{boton(cta, true)}</div>
      </section>

      <section className="mt-12 rounded-2xl border border-teal-400/30 bg-teal-500/[0.07] p-6">
        <h2 className="text-white font-black text-xl sm:text-2xl">{tr({ es: 'Tuthor: una plataforma educativa gratuita', ca: 'Tuthor: una plataforma educativa gratuïta' })}</h2>
        <p className="text-white/65 text-sm sm:text-base mt-2 leading-relaxed">
          {tr({
            es: 'Más de cien juegos educativos, exámenes por tema de Primaria a Bachillerato, escape rooms y, para el profe, todo lo de la clase en un sitio: lista, notas, tareas, exámenes propios y concursos en directo. Tus alumnos juegan gratis, siempre.',
            ca: 'Més de cent jocs educatius, exàmens per tema de Primària a Batxillerat, escape rooms i, per al professor, tot el de la classe en un lloc: llista, notes, tasques, exàmens propis i concursos en directe. Els teus alumnes juguen gratis, sempre.',
          })}
        </p>
        <div className="flex flex-wrap gap-3 mt-4">
          {boton(l.libre ? { to: '/profesores#empezar', label: { es: 'Crear mi cuenta de profesor gratis', ca: 'Crear el meu compte de professor gratis' } } : cta, true)}
        </div>
      </section>

      <section className="mt-14 grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-white font-black text-xl sm:text-2xl">{tr({ es: 'Más en detalle', ca: 'Més en detall' })}</h2>
          <p className="text-white/60 text-sm mt-3 leading-relaxed">{tr(l.intro)}</p>
        </div>
        <div>
          <h2 className="text-white font-black text-xl sm:text-2xl">{tr({ es: 'Preguntas frecuentes', ca: 'Preguntes freqüents' })}</h2>
          <div className="mt-3 space-y-2">
            {l.faq.map(f => (
              <details key={tr(f.q)} className="group rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <summary className="cursor-pointer text-white font-bold text-sm list-none flex justify-between gap-3">{tr(f.q)}<span className="text-white/40 group-open:rotate-45 transition-transform">＋</span></summary>
                <p className="text-white/60 text-sm mt-2 leading-relaxed">{tr(f.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-white font-black text-xl sm:text-2xl">{tr({ es: 'También te puede servir', ca: 'També et pot servir' })}</h2>
        <div className="grid sm:grid-cols-3 gap-3 mt-4">
          {rel.map(r => (
            <Link key={r.slug} to={localPath(`/profesores/${r.slug}`)} className="rounded-2xl border border-white/10 bg-white/[0.03] hover:border-teal-400/40 p-4">
              <IconoPagina emoji={r.emoji} className="w-7 h-7" />
              <p className="text-white font-bold text-sm mt-1">{tr(r.kicker)}</p>
            </Link>
          ))}
        </div>
        <p className="text-white/45 text-sm mt-6">
          {tr({ es: 'Todas las herramientas:', ca: 'Totes les eines:' })}{' '}
          {otras.map((o, i) => (
            <span key={o.slug}>
              {i > 0 && ' · '}
              <Link to={localPath(`/profesores/${o.slug}`)} className="text-teal-300/80 hover:text-teal-200">{tr(o.kicker)}</Link>
            </span>
          ))}
        </p>
      </section>
    </div>
  )
}
