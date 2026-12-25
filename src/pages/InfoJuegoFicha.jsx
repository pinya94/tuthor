import { lazy } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import SEOHead from '../components/SEOHead'
import { ARTE_JUEGOS, ArteJuego, slugDeRuta } from '../components/arte'
import DescubreTuthor from '../components/DescubreTuthor'
import EnviarClase from '../components/EnviarClase'
import DatosFicha from '../components/DatosFicha'
import BreadcrumbSchema from '../components/BreadcrumbSchema'
import CapturaJuego from '../components/CapturaJuego'
import ClasePreparada from '../components/ClasePreparada'
import { DIAS_SENALADOS } from '../data/diasSenalados'
import { rutaCaptura } from '../lib/capturas'
import { enParrafos, ideaPrincipal, recorta } from '../lib/lectura'
import { rutaDeAlternativa } from '../lib/descubre'
import { useFichas } from '../lib/textoFicha'

const PaginaPerdida = lazy(() => import('./PaginaPerdida'))

// Superficie oscura casi opaca: legibilidad sobre el fondo del bosque
const SURF = 'rgba(17,20,29,0.86)'

const UI = {
  es: { back: '← Volver al catálogo', jugar: 'Jugar a', probar: 'Probar', ahora: 'ahora →', beneficiosH2: '🧠 Beneficios Pedagógicos', ejemploH2: '💡 Ejemplo Práctico', papelPre: '¿Prefieres aprender sin pantallas? Prueba esta versión analógica:', altH2: '🎲 Juegos similares que te pueden gustar', altPre: 'Si te gusta', altPost: ', estos juegos trabajan habilidades parecidas:', listoH2: '¿Listo para probarlo?', listoSub: 'Accede gratis y empieza a mejorar ahora.', notFound: 'Juego no encontrado', recursosTitulo: 'Material listo para imprimir', recursosSub: 'Tarjetas ya escritas para recortar: historia, geografía, química y más. Gratis, sin registro.' },
  en: { back: '← Back to catalogue', jugar: 'Play', probar: 'Try', ahora: 'now →', beneficiosH2: '🧠 Pedagogical Benefits', ejemploH2: '💡 Practical Example', papelPre: 'Prefer to learn without screens? Try this analogue version:', altH2: '🎲 Similar activities you might enjoy', altPre: 'If you like', altPost: ', these activities work similar skills:', listoH2: 'Ready to try it?', listoSub: 'Access for free and start improving now.', notFound: 'Game not found', recursosTitulo: 'Ready-to-print material', recursosSub: 'Cards already written, ready to cut out: history, geography, chemistry and more. Free, no sign-up.' },
  ca: { back: '← Tornar al catàleg', jugar: 'Jugar a', probar: 'Provar', ahora: 'ara →', beneficiosH2: '🧠 Beneficis Pedagògics', ejemploH2: '💡 Exemple Pràctic', papelPre: 'Prefereixes aprendre sense pantalles? Prova aquesta versió analògica:', altH2: '🎲 Jocs similars que et poden agradar', altPre: 'Si t\'agrada', altPost: ', aquests jocs treballen habilitats semblants:', listoH2: 'Preparat per provar-ho?', listoSub: 'Accedeix gratis i comença a millorar ara.', notFound: 'Joc no trobat', recursosTitulo: 'Material a punt per imprimir', recursosSub: 'Targetes ja escrites per retallar: història, geografia, química i més. Gratis, sense registre.' },
}

export default function InfoJuegoFicha() {
  const { slug } = useParams()
  const { lang, localPath, tr } = useLang()
  const ui = UI[lang] || UI.es
  const fichas = useFichas(slug)
  const ficha = fichas?.[lang]

  // Juegos que solo funcionan en castellano (games.js → idiomas): no tienen
  // ficha en inglés ni en catalán; un enlace antiguo va a la castellana.
  if (!ficha && fichas) return <Navigate to={`/info/juegos/${slug}`} replace />

  if (!ficha) return <PaginaPerdida />

  const seoPath = lang==='en' ? `/en/info/juegos/${slug}` : lang==='ca' ? `/ca/info/juegos/${slug}` : `/info/juegos/${slug}`
  const seoDesc = recorta(ficha.intro)
  const { idea, resto } = ideaPrincipal(ficha.intro)
  const conCaptura = !!rutaCaptura(slug, lang)
  // Ilustración propia del juego (arte/), si la tiene; si no, el emoji.
  const arteSlug = ARTE_JUEGOS[slugDeRuta(ficha.path)] ? slugDeRuta(ficha.path) : null

  return (
    <div className="relative z-10">
      <SEOHead title={`${ficha.titulo} — ${ficha.subtitulo}`} description={seoDesc} path={seoPath} lang={lang} />
      <BreadcrumbSchema lang={lang} items={[{ name: tr({ es: 'Guía de juegos', en: 'Game guides', ca: 'Guia de jocs' }), path: '/info/juegos' }, { name: ficha.titulo, path: `/info/juegos/${slug}` }]} />
      {/* Todo lo que hace falta para decidir, en la primera pantalla: qué es,
          para quién, cómo se ve y el botón */}
      <header className="max-w-3xl mx-auto px-4 sm:px-8 pt-6 pb-8">
        <nav className="text-white/45 text-xs mb-4">
          <Link to={localPath('/juegos')} className="hover:text-white hover:underline underline-offset-2">{tr({ es: 'Juegos', en: 'Games', ca: 'Jocs' })}</Link>
          <span aria-hidden="true"> / </span>
          <Link to={localPath('/info/juegos')} className="hover:text-white hover:underline underline-offset-2">{tr({ es: 'Guía de juegos', en: 'Game guides', ca: 'Guia de jocs' })}</Link>
        </nav>
        <div className="sm:grid sm:grid-cols-2 sm:gap-6 sm:items-center">
          {arteSlug
            ? <ArteJuego slug={arteSlug} className="w-full aspect-video block rounded-2xl bg-[#141b2e] border border-white/[0.08] overflow-hidden mb-4 sm:mb-0 sm:order-2" />
            : <span className="block text-6xl mb-3 sm:mb-0 sm:order-2 sm:text-center sm:text-8xl">{ficha.emoji}</span>}
          <div>
            <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">{ficha.titulo}</h1>
            <p className="text-white/70 text-base sm:text-lg mt-1 mb-3">{ficha.subtitulo}</p>
            <ul className="flex flex-wrap gap-1.5 mb-4">
              {[ficha.asignatura, ficha.niveles, tr({ es: 'Gratis, sin registro', en: 'Free, no sign-up', ca: 'Gratis, sense registre' })].map(d => (
                <li key={d} className="rounded-full bg-white/[0.06] border border-white/10 px-2.5 py-1 text-white/70 text-xs font-semibold">{d}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2.5">
              <Link to={localPath(ficha.path)}
                className="inline-block py-3 px-6 bg-[#EDAE49] hover:bg-amber-300 text-black font-black rounded-2xl transition-colors">
                {ui.jugar} {ficha.titulo} →
              </Link>
              {ficha.examPath && (
                <Link to={localPath(ficha.examPath)}
                  className="inline-block py-3 px-6 border border-white/20 hover:border-white/50 text-white font-bold rounded-2xl transition-colors">
                  {tr({ es: 'Hacer el examen', en: 'Take the exam', ca: 'Fer l’examen' })}
                </Link>
              )}
            </div>
          </div>
        </div>
        <EnviarClase ruta={localPath(ficha.path)} className="mt-5 sm:text-left" />
      </header>

      {/* Contenido (mismo mundo noche) */}
      <div className="text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-8 pb-12">

          <section className="mb-10">
            <h2 className="text-2xl font-black text-white mb-3">{tr({ es: 'Cómo es el juego', en: 'What the game is like', ca: 'Com és el joc' })}</h2>
            <div className={conCaptura ? 'sm:grid sm:grid-cols-[1fr_270px] sm:gap-8 sm:items-start' : ''}>
              <div>
            {idea && <p className="border-l-4 border-amber-400 pl-3.5 text-white text-[17px] sm:text-lg font-semibold leading-relaxed mb-3">{idea}</p>}
            <div className="space-y-3">
              {enParrafos(resto).map((p, i) => <p key={i} className="text-white/75 leading-relaxed">{p}</p>)}
            </div>
              </div>
              {conCaptura && <CapturaJuego slug={slug} className="mt-6 sm:mt-0" />}
            </div>
          </section>

          <DatosFicha ficha={ficha} en={!!fichas.en} ca={!!fichas.ca} />

          {/* Beneficios */}
          <section className="mb-10">
            <h2 className="text-2xl font-black text-white mb-6">{ui.beneficiosH2}</h2>
            <div className="space-y-4">
              {ficha.beneficios.map(b => (
                <div key={b.titulo} className="rounded-2xl border border-white/10 p-6" style={{ background: SURF }}>
                  <h3 className="font-black text-white text-lg mb-2">{b.titulo}</h3>
                  <p className="text-white/60 leading-relaxed">{b.texto}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-black text-white mb-4">{ui.ejemploH2}</h2>
            <div className="bg-amber-500/10 border border-amber-500/25 rounded-2xl p-6">
              <p className="text-amber-100/90 leading-relaxed italic">"{ficha.ejemplo}"</p>
            </div>
          </section>

          {/* En papel */}
          <section className="mb-10">
            <h2 className="text-2xl font-black text-white mb-2">📝 {ficha.enPapel.titulo}</h2>
            <p className="text-white/55 mb-5">{ui.papelPre}</p>
            <div className="rounded-2xl border border-white/10 p-6" style={{ background: SURF }}>
              <ol className="space-y-3">
                {ficha.enPapel.pasos.map((p, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="w-7 h-7 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 font-black text-sm flex items-center justify-center shrink-0">{i + 1}</span>
                    <p className="text-white/65 leading-relaxed pt-0.5">{p}</p>
                  </li>
                ))}
              </ol>
            </div>
            {/* Esta sección dice cómo montar la actividad; /recursos trae el
                material ya hecho. Enlazarlas desde las 36 fichas es también
                lo que le da entradas a esa página desde el buscador. */}
            <Link to={localPath('/recursos')}
              className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-teal-500/25 bg-teal-500/[0.06] px-5 py-4 hover:border-teal-500/50 transition-colors">
              <span>
                <span className="block text-white font-bold text-[15px]">🖨️ {ui.recursosTitulo}</span>
                <span className="block text-white/50 text-[13px] mt-0.5">{ui.recursosSub}</span>
              </span>
              <span className="text-teal-300 font-bold shrink-0">→</span>
            </Link>
            {DIAS_SENALADOS.filter(d => d.juego.startsWith(`${ficha.path}/`)).map(d => <ClasePreparada key={d.id} dia={d} className="mt-4" />)}
          </section>

          {/* Alternativas */}
          <section className="mb-10">
            <h2 className="text-2xl font-black text-white mb-2">{ui.altH2}</h2>
            <p className="text-white/55 mb-5">{ui.altPre} {ficha.titulo}{ui.altPost}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {ficha.alternativas.map(a => {
                // Si nombra un juego o un examen de Tuthor, la tarjeta lleva a él;
                // las actividades en papel se quedan como texto.
                const ruta = rutaDeAlternativa(a.nombre, lang)
                const cuerpo = (
                  <>
                    <h3 className="font-bold text-white mb-1 flex items-start justify-between gap-3">
                      <span>{a.nombre}</span>
                      {ruta && <span className="text-[#EDAE49] shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>}
                    </h3>
                    <p className="text-white/55 text-sm leading-relaxed">{a.desc}</p>
                  </>
                )
                return ruta ? (
                  <Link key={a.nombre} to={localPath(ruta)} className="group block rounded-2xl border border-white/10 hover:border-[#EDAE49]/50 p-5 transition-colors" style={{ background: SURF }}>
                    {cuerpo}
                  </Link>
                ) : (
                  <div key={a.nombre} className="rounded-2xl border border-white/10 p-5" style={{ background: SURF }}>
                    {cuerpo}
                  </div>
                )
              })}
            </div>
          </section>


          {/* CTA final */}
          <footer className="text-center pt-4">
            <h2 className="text-2xl font-black text-white mb-3">{ui.listoH2}</h2>
            <p className="text-white/55 mb-6">{ui.listoSub}</p>
            <Link to={localPath(ficha.path)}
              className="inline-block py-4 px-10 bg-[#EDAE49] hover:bg-amber-300 text-black font-black text-lg rounded-2xl transition-all hover:scale-[1.02] shadow-lg shadow-amber-500/30">
              {ui.jugar} {ficha.titulo} →
            </Link>
          </footer>
          <DescubreTuthor id={slug} className="mt-10" conClase={false} />
        </div>
      </div>
    </div>
  )
}
