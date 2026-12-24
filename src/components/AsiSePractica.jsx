// «Juegos para practicar…»: a mitad de la teoría, una captura real del juego que
// mejor trabaja el tema y debajo todos los demás, cada uno con lo que se hace.
// Quien entra por un juego se queda 3-8 minutos; quien entra por un tema, uno
// (Analytics, dic-2026). Los enlaces con su línea también son para el buscador.
import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { trackEvent } from '../lib/analytics'
import { useJuegosDelTema } from '../lib/practicaDelTema'
import { ARTE_JUEGOS, ArteJuego } from './arte'
import CapturaJuego from './CapturaJuego'

// `sinPrincipal`: la página ya lleva un ejercicio de Analiza la Frase dentro, y
// aquí solo hacen falta los otros juegos.
export default function AsiSePractica({ className = '', sinPrincipal = false }) {
  const { tr, localPath } = useLang()
  const juegos = useJuegosDelTema().filter(j => !sinPrincipal || j.slug !== 'analiza-frases')
  if (!juegos.length) return null
  const principal = sinPrincipal ? null : juegos[0]
  const otros = principal ? juegos.slice(1) : juegos
  return (
    <section className={className}>
      <h2 className="text-white font-black text-xl mb-3">{juegos.length > 1
        ? tr({ es: 'Juegos para practicar este tema', en: 'Games to practise this topic', ca: 'Jocs per practicar aquest tema' })
        : tr({ es: 'Practícalo jugando', en: 'Practise by playing', ca: 'Practica-ho jugant' })}</h2>
      {principal && (
        <div className="grid gap-5 sm:grid-cols-[1fr_230px] sm:items-center">
          <div>
            <h3 className="text-white font-bold mb-1">{principal.titulo}</h3>
            <p className="text-white/75 text-[15px] leading-relaxed mb-4">{principal.sub.replace(/\.$/, '')}. {tr({ es: 'Gratis y sin registrarte.', en: 'Free, no sign-up.', ca: 'Gratis i sense registrar-te.' })}</p>
            <Link to={localPath(principal.ruta)} state={principal.state} onClick={() => trackEvent('cta_captura', { item_id: principal.ruta })}
              className="inline-block rounded-xl bg-[#EDAE49] hover:bg-amber-300 text-black font-black px-6 py-3">
              {tr({ es: '▶ Jugar', en: '▶ Play', ca: '▶ Jugar' })}
            </Link>
          </div>
          <CapturaJuego slug={principal.slug} />
        </div>
      )}
      {otros.length > 0 && (
        <>
          {principal && <p className="text-white/70 text-[15px] font-semibold mt-6 mb-3">{tr({ es: 'También puedes practicarlo con:', en: 'You can also practise it with:', ca: 'També pots practicar-ho amb:' })}</p>}
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {otros.map(j => (
              <li key={j.slug}>
                <Link to={localPath(j.ruta)} state={j.state} onClick={() => trackEvent('cta_practica_otro', { item_id: j.ruta })}
                  className="group flex items-center gap-3 h-full rounded-xl bg-white/[0.04] border border-white/10 hover:border-amber-400/50 p-2.5 transition-colors">
                  {ARTE_JUEGOS[j.slug] && <span style={{ '--r-escena': 0 }} className="w-24 aspect-video shrink-0 rounded-lg overflow-hidden bg-[#0f1628]"><ArteJuego slug={j.slug} className="w-full h-full" /></span>}
                  <span className="min-w-0">
                    <span className="block text-white font-bold text-[15px] leading-tight group-hover:text-amber-300 transition-colors">{j.titulo}</span>
                    <span className="block text-white/60 text-xs leading-snug mt-0.5">{j.sub}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
