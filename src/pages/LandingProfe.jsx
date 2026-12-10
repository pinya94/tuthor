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
import { trackEvent } from '../lib/analytics'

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
  const boton = (c, principal) => (c.soloEs && lang !== 'es') ? null : (
    <Link key={c.to} to={localPath(c.to)} onClick={() => trackEvent('landing_profe_cta', { item_id: l.slug, destino: c.to })}
      className={principal
        ? 'inline-flex items-center px-6 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-black text-sm sm:text-base'
        : 'inline-flex items-center px-6 py-3.5 rounded-xl border border-white/15 hover:bg-white/[0.06] text-white font-bold text-sm sm:text-base'}>
      {tr(c.label)} →
    </Link>
  )
  const otras = LANDINGS_PROFE.filter(x => x.slug !== l.slug)
  const rel = l.rel.map(s => LANDING_PROFE[s]).filter(Boolean)

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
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

      <header>
        <p className="text-teal-300 text-[11px] font-black uppercase tracking-widest">{l.emoji} {tr(l.kicker)} · {tr({ es: 'Gratis', ca: 'Gratis' })}</p>
        <h1 className="text-white font-black text-3xl sm:text-5xl leading-[1.08] mt-2">{tr(l.h1)}</h1>
        <p className="text-white/65 text-base sm:text-lg mt-4 leading-relaxed">{tr(l.intro)}</p>
        <div className="flex flex-wrap gap-3 mt-6">
          {boton(l.cta, true)}
          {l.cta2 && boton(l.cta2, false)}
        </div>
        <p className="text-white/40 text-xs mt-3">
          {l.libre
            ? tr({ es: 'Sin registrarte: abre y juega.', ca: 'Sense registrar-te: obre i juga.' })
            : tr({ es: 'Gratis durante la beta, sin tarjeta ni permanencia.', ca: 'Gratis durant la beta, sense targeta ni permanència.' })}
        </p>
      </header>

      <section className="mt-12">
        <h2 className="text-white font-black text-2xl sm:text-3xl">{tr({ es: 'Qué puedes hacer', ca: 'Què pots fer' })}</h2>
        <div className="grid sm:grid-cols-2 gap-3 mt-5">
          {l.puntos.map(p => (
            <div key={p.e + tr(p.t)} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <h3 className="text-white font-bold text-base">{p.e} {tr(p.t)}</h3>
              <p className="text-white/60 text-sm mt-1 leading-relaxed">{tr(p.d)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-white font-black text-2xl sm:text-3xl">{tr({ es: 'Cómo funciona', ca: 'Com funciona' })}</h2>
        <ol className="mt-5 space-y-3">
          {l.pasos.map((p, i) => (
            <li key={i} className="flex gap-3 items-start">
              <span className="shrink-0 w-8 h-8 rounded-full bg-teal-500/20 border border-teal-400/40 text-teal-200 font-black flex items-center justify-center">{i + 1}</span>
              <span className="text-white/75 text-base pt-1">{tr(p)}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="text-white font-black text-2xl sm:text-3xl">{tr({ es: 'Preguntas frecuentes', ca: 'Preguntes freqüents' })}</h2>
        <div className="mt-5 space-y-4">
          {l.faq.map(f => (
            <div key={tr(f.q)}>
              <h3 className="text-white font-bold">{tr(f.q)}</h3>
              <p className="text-white/60 text-sm mt-1 leading-relaxed">{tr(f.a)}</p>
            </div>
          ))}
        </div>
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
          {boton(l.libre ? { to: '/profesores#empezar', label: { es: 'Crear mi cuenta de profesor gratis', ca: 'Crear el meu compte de professor gratis' } } : l.cta, true)}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-white font-black text-xl sm:text-2xl">{tr({ es: 'También te puede servir', ca: 'També et pot servir' })}</h2>
        <div className="grid sm:grid-cols-3 gap-3 mt-4">
          {rel.map(r => (
            <Link key={r.slug} to={localPath(`/profesores/${r.slug}`)} className="rounded-2xl border border-white/10 bg-white/[0.03] hover:border-teal-400/40 p-4">
              <p className="text-2xl">{r.emoji}</p>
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
