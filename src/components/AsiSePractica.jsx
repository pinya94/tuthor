// «Así se practica»: una captura real del juego del tema, a mitad de la teoría.
// Quien entra por un juego se queda 3-8 minutos; quien entra por un tema, uno
// (Analytics, dic-2026). Aquí se ve qué va a hacer antes de pulsar.
import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { trackEvent } from '../lib/analytics'
import { usePracticaDelTema } from '../lib/practicaDelTema'
import { rutaCaptura } from '../lib/capturas'
import { slugDeRuta } from './arte'
import CapturaJuego from './CapturaJuego'

export default function AsiSePractica({ className = '' }) {
  const { tr, lang } = useLang()
  const p = usePracticaDelTema()
  const slug = p?.juego ? slugDeRuta(p.href) : null
  const c = slug && rutaCaptura(slug, lang)
  if (!c) return null
  return (
    <section className={className}>
      <div className="grid gap-5 sm:grid-cols-[1fr_230px] sm:items-center">
        <div>
          <h2 className="text-white font-black text-xl mb-1">{tr({ es: 'Practícalo jugando', en: 'Practise by playing', ca: 'Practica-ho jugant' })}</h2>
          <p className="text-white font-bold mb-1">{c.titulo}</p>
          <p className="text-white/75 text-[15px] leading-relaxed mb-4">{c.sub}. {tr({ es: 'Gratis y sin registrarte.', en: 'Free, no sign-up.', ca: 'Gratis i sense registrar-te.' })}</p>
          <Link to={p.href} onClick={() => trackEvent('cta_captura', { item_id: p.href })}
            className="inline-block rounded-xl bg-[#EDAE49] hover:bg-amber-300 text-black font-black px-6 py-3">
            {tr({ es: '▶ Jugar', en: '▶ Play', ca: '▶ Jugar' })}
          </Link>
        </div>
        <CapturaJuego slug={slug} />
      </div>
    </section>
  )
}
