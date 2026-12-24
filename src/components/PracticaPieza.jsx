// Ejercicio jugable DENTRO de las páginas de gramática inglesa: montar la frase
// con las fichas de La Pieza que Falta, sin reloj. Como PracticaFrase en
// gramática española: quien llega de Google practica sin cambiar de página.
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { genRound, frasesDe, esCorrecta, solucionTexto } from '../lib/piezaQueFalta'
import { FRASES_PAGINA } from '../data/frasesPiezaPagina'
import { trackEvent } from '../lib/analytics'
import PiezasBoard from './PiezasBoard'

const INVITA_TRAS = 3

// `examen`: { to, titulo } del primer examen de la página, para seguir después.
export default function PracticaPieza({ tema, examen }) {
  const { lang, tr, localPath } = useLang()
  const banco = FRASES_PAGINA[tema]
  const vistas = useRef([])
  const [ronda, setRonda] = useState(() => genRound(tema, { banco }))
  const [puestas, setPuestas] = useState([])
  const [cuenta, setCuenta] = useState({ hechas: 0, bien: 0 })
  if (!ronda) return null

  const hecho = puestas.length === ronda.sol.length
  const ok = hecho && esCorrecta(ronda, puestas.map(i => ronda.chips[i]))
  const pon = i => {
    if (hecho || puestas.includes(i)) return
    const p = [...puestas, i]
    setPuestas(p)
    if (p.length < ronda.sol.length) return
    const bien = esCorrecta(ronda, p.map(x => ronda.chips[x]))
    const c = { hechas: cuenta.hechas + 1, bien: cuenta.bien + (bien ? 1 : 0) }
    setCuenta(c)
    trackEvent('practica_inline', { item_id: tema, acierto: bien ? 1 : 0, n: c.hechas })
  }
  const otra = () => {
    // No repetir hasta haber visto casi todas las del tema
    vistas.current = [...vistas.current, ronda.id].slice(-((banco ?? frasesDe(tema)).length - 3))
    setRonda(genRound(tema, { banco, evitar: vistas.current }))
    setPuestas([])
  }
  // Los temas del juego invitan al juego; los demás, a su examen
  const seguir = banco
    ? examen && { to: examen.to, texto: tr(examen.titulo) }
    : { to: '/juegos/pieza-que-falta', texto: tr({ es: 'Jugar contrarreloj', en: 'Play against the clock', ca: 'Jugar contrarellotge' }) }

  return (
    <section className="my-4 rounded-2xl border border-amber-400/40 bg-[#141b2e] p-4 sm:p-5" aria-label={tr({ es: 'Pruébalo ahora', en: 'Try it now', ca: 'Prova-ho ara' })}>
      <div className="flex items-center justify-between gap-2 mb-1">
        <h2 className="text-white font-black text-xl">{tr({ es: 'Pruébalo ahora', en: 'Try it now', ca: 'Prova-ho ara' })}</h2>
        {cuenta.hechas > 0 && <span className="text-amber-300 text-sm font-bold">{cuenta.bien}/{cuenta.hechas} ✓</span>}
      </div>
      <p className="text-white/70 text-[15px] mb-3">{tr({ es: 'Completa la frase tocando las fichas en orden.', en: 'Complete the sentence by tapping the pieces in order.', ca: 'Completa la frase tocant les fitxes en ordre.' })}</p>
      <PiezasBoard round={ronda} placed={puestas} onPlace={pon} onRemove={pos => setPuestas(p => p.filter((_, i) => i !== pos))} reveal={hecho} ok={ok} l={lang} />
      {hecho && (
        <div className="mt-4" aria-live="polite">
          <p className={`text-[15px] font-bold ${ok ? 'text-green-300' : 'text-red-300'}`}>
            {ok ? tr({ es: '¡Bien!', en: 'Well done!', ca: 'Molt bé!' }) : <>{tr({ es: 'La correcta es:', en: 'The right answer is:', ca: 'La correcta és:' })} <span className="text-white" lang="en">{solucionTexto(ronda)}</span></>}
          </p>
          <p className="text-white/70 text-sm leading-relaxed mt-1">{ronda.rule[lang] ?? ronda.rule.es}</p>
          <div className="flex flex-wrap gap-2 mt-3">
            <button type="button" onClick={otra} className="px-5 py-2.5 rounded-xl bg-[#EDAE49] hover:bg-amber-300 text-black font-black">
              {tr({ es: 'Otra frase', en: 'Another sentence', ca: 'Una altra frase' })}
            </button>
            {seguir && cuenta.hechas >= INVITA_TRAS && (
              <Link to={localPath(seguir.to)} onClick={() => trackEvent('practica_inline_juego', { item_id: tema, n: cuenta.hechas })}
                className="px-5 py-2.5 rounded-xl border border-amber-400/50 text-amber-300 hover:text-amber-200 font-bold">
                {seguir.texto}
              </Link>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
