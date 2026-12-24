// «Practica este tema» arriba de cada página de estudio.
//
// Analytics (nov-2026): quien entra por una página de estudio lee 40 s - 1 min
// y se va, mientras que quien entra por un juego se queda 5-12 minutos. Los
// juegos y exámenes de cada tema estaban al final, debajo de todo el texto,
// y casi nadie llegaba. Esta tarjeta los adelanta sin tocar cada página: ofrece el
// juego que mejor lo trabaja y, al lado, los demás. Sin juegos, el examen que
// la página enlace después del contenido; y si no hay nada, no se pinta.
import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { trackEvent } from '../lib/analytics'
import { useJuegosDelTema, usePracticaDelTema } from '../lib/practicaDelTema'
import { ARTE_JUEGOS, ArteJuego, slugDeRuta } from './arte'

export default function PracticaArriba() {
  const { tr, localPath } = useLang()
  const p = usePracticaDelTema()
  const otros = useJuegosDelTema().slice(1)
  if (!p) return null
  const slug = slugDeRuta(p.href)
  const bajar = () => document.querySelector('[data-fin-contenido-tema]')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  return (
    <div className="max-w-2xl mx-auto w-full mb-5 rounded-2xl border border-amber-400/30 bg-amber-400/[0.07] px-3.5 py-3 flex flex-wrap items-center gap-x-3 gap-y-2">
      {slug && ARTE_JUEGOS[slug] && <ArteJuego slug={slug} className="w-20 sm:w-28 aspect-video shrink-0 rounded-lg bg-[#141b2e]" />}
      <div className="min-w-0 flex-1">
        <p className="text-amber-200/80 text-[11px] font-bold uppercase tracking-widest">
          {p.juego ? tr({ es: 'Aprende este tema jugando', en: 'Learn this topic by playing', ca: 'Aprèn aquest tema jugant' }) : tr({ es: 'Ponte a prueba', en: 'Test yourself', ca: 'Posa’t a prova' })}
        </p>
        <p className="text-white font-bold leading-snug line-clamp-2">{p.titulo}</p>
      </div>
      <Link to={p.href} state={p.state} onClick={() => trackEvent('cta_practica_arriba', { item_id: p.href })}
        className="shrink-0 rounded-xl bg-[#EDAE49] hover:bg-amber-300 text-black font-black px-4 py-2 text-sm">
        {p.juego ? tr({ es: '▶ Jugar', en: '▶ Play', ca: '▶ Jugar' }) : tr({ es: '▶ Empezar', en: '▶ Start', ca: '▶ Començar' })}
      </Link>
      {otros.length > 0 && (
        <div className="basis-full flex flex-wrap items-center gap-1.5">
          <span className="text-white/60 text-xs font-semibold mr-0.5">{tr({ es: 'También con:', en: 'Also with:', ca: 'També amb:' })}</span>
          {otros.map(j => (
            <Link key={j.slug} to={localPath(j.ruta)} state={j.state} onClick={() => trackEvent('cta_practica_otro', { item_id: j.ruta })}
              className="rounded-full bg-white/[0.07] border border-white/15 hover:border-amber-300/70 px-2.5 py-1 text-white/85 hover:text-white text-xs font-semibold transition-colors">{j.titulo}</Link>
          ))}
        </div>
      )}
      <button type="button" onClick={bajar} className="basis-full text-left text-amber-200/70 hover:text-amber-100 text-xs font-semibold">
        {tr({ es: 'Ver también los exámenes del tema ↓', en: 'See the quizzes for this topic too ↓', ca: 'Veure també els exàmens del tema ↓' })}
      </button>
    </div>
  )
}
