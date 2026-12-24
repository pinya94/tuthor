// «Cómo aprender X»: ver data/comoAprender.js.
import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { trackEvent } from '../lib/analytics'
import { useJuegosDelTema } from '../lib/practicaDelTema'
import { rutaCaptura } from '../lib/capturas'
import CapturaJuego from './CapturaJuego'

const ENLACE = 'font-bold text-amber-300 hover:text-amber-200 underline underline-offset-4 decoration-amber-300/40'

// `anclas`: traduce las de los datos («ejercicios») a la del apartado de la página.
export default function ComoAprender({ guia, id, anclas = {}, className = '' }) {
  const { lang, tr, localPath } = useLang()
  const juegos = useJuegosDelTema()
  const vale = x => !x?.idiomas || x.idiomas.includes(lang)
  const pasos = guia.pasos.filter(vale)
  const enPasos = new Set(pasos.map(p => p.practica?.juego))
  // Analiza la Frase ya está dentro de las páginas de gramática (PracticaFrase)
  const otros = juegos.filter(j => !enPasos.has(j.slug) && !(j.slug === 'analiza-frases' && pasos.some(p => p.practica?.ancla === 'practica')))

  return (
    <section id={id} className={className}>
      <h2 className="text-white font-black text-xl mb-2">{tr(guia.titulo)}</h2>
      <p className="text-white/75 text-[15px] leading-relaxed mb-5">{tr(guia.intro)}</p>
      <ol className="space-y-6">
        {pasos.map((paso, i) => {
          const p = vale(paso.practica) ? paso.practica : null
          const ruta = p && (p.juego ? '/juegos/' + p.juego : p.examen)
          const nombre = p && (p.juego ? rutaCaptura(p.juego, lang)?.titulo : tr(p.titulo))
          const state = p?.state && { ...p.state, titulo: nombre }
          return (
            <li key={i} className="flex gap-3">
              <span aria-hidden="true" className="shrink-0 w-7 h-7 rounded-full bg-[#EDAE49] text-black text-sm font-black flex items-center justify-center">{i + 1}</span>
              <div className="min-w-0 flex-1">
                <h3 className="text-white font-bold text-[17px] leading-snug mb-1.5">{tr(paso.titulo)}</h3>
                <p className="text-white/80 text-[15px] leading-relaxed">{tr(paso.texto)}</p>
                {p && (
                  <p className="mt-2.5 border-l-2 border-amber-400/60 pl-3 text-white/75 text-[15px] leading-relaxed">
                    {p.juego && <>{tr({ es: 'Practícalo gratis en', en: 'Practise it for free in', ca: 'Practica-ho gratis a' })}{' '}</>}
                    {p.ancla
                      ? <a href={'#' + (anclas[p.ancla] ?? p.ancla)} className={ENLACE}>{nombre}</a>
                      : <Link to={localPath(ruta)} state={state} onClick={() => trackEvent('cta_como_aprender', { item_id: ruta })} className={ENLACE}>{nombre}</Link>}
                    {p.examen && tr({ es: ' (gratis)', en: ' (free)', ca: ' (gratis)' })}: {tr(p.hace)}
                  </p>
                )}
                {p?.captura && (
                  <Link to={localPath(ruta)} onClick={() => trackEvent('cta_captura', { item_id: ruta })} className="block mt-4 max-w-[230px]">
                    <CapturaJuego slug={p.juego} />
                  </Link>
                )}
              </div>
            </li>
          )
        })}
      </ol>
      {otros.length > 0 && (
        <p className="mt-6 pt-4 border-t border-white/10 text-white/70 text-[15px] leading-relaxed">
          {tr({ es: 'Otros juegos gratis para repasar:', en: 'Other free games to revise with:', ca: 'Altres jocs gratis per repassar:' })}{' '}
          {otros.map((j, i) => (
            <span key={j.slug}>{i > 0 && ', '}<Link to={localPath(j.ruta)} state={j.state} onClick={() => trackEvent('cta_practica_otro', { item_id: j.ruta })} className={ENLACE}>{j.titulo}</Link></span>
          ))}.
        </p>
      )}
    </section>
  )
}
