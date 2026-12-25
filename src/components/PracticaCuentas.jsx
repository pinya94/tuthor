// Ejercicio DENTRO de las páginas de cálculo: sale una cuenta nueva (sumar o
// restar llevando, multiplicar o dividir por una o dos cifras), escribes el
// resultado y te enseña los pasos. Como PracticaFrase en gramática: quien llega
// de Google buscando «divisiones de dos cifras» practica sin cambiar de página.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { NIVELES_CUENTA, nuevaCuenta, esCorrecta, explicaCuenta } from '../lib/cuentas'
import { useJuegosDelTema } from '../lib/practicaDelTema'
import { trackEvent } from '../lib/analytics'

const INVITA_TRAS = 3
const T = (es, en, ca) => ({ es, en, ca })
const CIFRAS = { 1: T('Por una cifra', 'By one digit', 'Per una xifra'), 2: T('Por dos cifras', 'By two digits', 'Per dues xifres'), 3: T('Por tres cifras', 'By three digits', 'Per tres xifres') }
const DE_CIFRAS = { 2: T('De dos cifras', 'Two digits', 'De dues xifres'), 3: T('De tres cifras', 'Three digits', 'De tres xifres') }
const CAJA = 'rounded-lg border-2 bg-white/[0.06] text-white font-mono tabular-nums text-2xl sm:text-3xl px-2 py-1 outline-none disabled:opacity-90'

export default function PracticaCuentas({ modo }) {
  const { lang, tr, localPath } = useLang()
  const niveles = NIVELES_CUENTA[modo]
  const [nivel, setNivel] = useState(niveles[0])
  const [c, setC] = useState(() => nuevaCuenta(modo, niveles[0]))
  const [res, setRes] = useState('')
  const [resto, setResto] = useState('')
  const [hecho, setHecho] = useState(false)
  const [cuenta, setCuenta] = useState({ hechas: 0, bien: 0 })
  const juego = useJuegosDelTema()[0]

  const ok = hecho && esCorrecta(c, res, resto)
  const nueva = n => { setNivel(n); setC(nuevaCuenta(modo, n)); setRes(''); setResto(''); setHecho(false) }
  const comprobar = e => {
    e.preventDefault()
    if (hecho || !res) return
    const bien = esCorrecta(c, res, resto)
    const hechas = cuenta.hechas + 1
    setHecho(true)
    setCuenta({ hechas, bien: cuenta.bien + (bien ? 1 : 0) })
    trackEvent('practica_inline', { item_id: modo, acierto: bien ? 1 : 0, n: hechas })
  }
  const solo = f => e => f(e.target.value.replace(/\D/g, '').slice(0, 7))
  const caja = (valor, pon, nombre, extra = '', ancho) => (
    <input type="text" inputMode="numeric" autoComplete="off" value={valor} onChange={solo(pon)} disabled={hecho} aria-label={nombre}
      className={`${CAJA} ${!hecho ? 'border-white/25 focus:border-amber-400' : ok ? 'border-green-400' : 'border-red-400'} ${extra}`} style={{ width: ancho }} />
  )
  const nombreRes = tr(T('Resultado', 'Answer', 'Resultat'))
  const solucion = c.op === '÷'
    ? tr(T(`${c.res}${c.resto ? ` y ${c.resto === 1 ? 'sobra' : 'sobran'} ${c.resto}` : ''}`, `${c.res}${c.resto ? ` with ${c.resto} left over` : ''}`, `${c.res}${c.resto ? ` i ${c.resto === 1 ? 'en sobra' : 'en sobren'} ${c.resto}` : ''}`))
    : c.res

  return (
    <section className="my-4 rounded-2xl border border-amber-400/40 bg-[#141b2e] p-4 sm:p-5" aria-label={tr(T('Pruébalo ahora', 'Try it now', 'Prova-ho ara'))}>
      <div className="flex items-center justify-between gap-2 mb-3">
        <h2 className="text-white font-black text-xl">{tr(T('Pruébalo ahora', 'Try it now', 'Prova-ho ara'))}</h2>
        {cuenta.hechas > 0 && <span className="text-amber-300 text-sm font-bold">{cuenta.bien}/{cuenta.hechas} ✓</span>}
      </div>
      <div className="flex flex-wrap gap-2 mb-4">
        {niveles.map(n => (
          <button key={n} type="button" onClick={() => nueva(n)} aria-pressed={n === nivel}
            className={`px-3 py-1.5 rounded-lg border text-sm font-bold transition-colors ${n === nivel ? 'bg-[#EDAE49] border-[#EDAE49] text-black' : 'border-white/15 text-white/70 hover:text-white hover:border-white/40'}`}>
            {tr((modo === 'sumas-restas' ? DE_CIFRAS : CIFRAS)[n])}
          </button>
        ))}
      </div>

      <form onSubmit={comprobar} className="flex flex-wrap items-end gap-x-6 gap-y-4">
        {c.op === '÷' ? (
          <div>
            <p className="font-mono tabular-nums text-2xl sm:text-3xl text-white mb-3">{c.a} <span className="text-amber-300">÷</span> {c.b}</p>
            <div className="flex gap-3">
              <label className="text-white/60 text-xs font-bold"><span className="block mb-1">{tr(T('Cociente', 'Quotient', 'Quocient'))}</span>{caja(res, setRes, tr(T('Cociente', 'Quotient', 'Quocient')), '', '6ch')}</label>
              <label className="text-white/60 text-xs font-bold"><span className="block mb-1">{tr(T('Resto', 'Remainder', 'Residu'))}</span>{caja(resto, setResto, tr(T('Resto', 'Remainder', 'Residu')), '', '4.5ch')}</label>
            </div>
          </div>
        ) : (
          // En columna, con las unidades del resultado debajo de las unidades
          <div className="font-mono tabular-nums text-2xl sm:text-3xl text-white text-right leading-tight" style={{ width: `calc(${Math.max(String(c.res).length, 3) + 1.5}ch + 1.25rem)` }}>
            <p className="pr-[10px]">{c.a}</p>
            <p className="pr-[10px] pb-1.5 border-b-2 border-white/40 flex justify-between"><span className="text-amber-300 pl-1">{c.op}</span>{c.b}</p>
            <div className="mt-2">{caja(res, setRes, nombreRes, 'text-right', '100%')}</div>
          </div>
        )}
        {!hecho && (
          <button type="submit" disabled={!res} className="px-5 py-2.5 rounded-xl bg-[#EDAE49] hover:bg-amber-300 text-black font-black disabled:opacity-40">
            {tr(T('Comprobar', 'Check', 'Comprova'))}
          </button>
        )}
      </form>

      {hecho && (
        <div className="mt-4" aria-live="polite">
          <p className={`text-[15px] font-bold mb-2 ${ok ? 'text-green-300' : 'text-red-300'}`}>
            {ok ? tr(T('¡Bien!', 'Well done!', 'Molt bé!')) : <>{tr(T('No es eso. El resultado es', 'Not quite. The answer is', 'No és això. El resultat és'))} <span className="text-white">{solucion}</span></>}
          </p>
          <details open={!ok} className="mb-3">
            <summary className="cursor-pointer text-sky-300 text-sm font-bold select-none">{tr(T('Paso a paso', 'Step by step', 'Pas a pas'))}</summary>
            <ol className="mt-2 space-y-1.5 list-decimal pl-5 marker:text-amber-300 marker:font-bold">
              {explicaCuenta(c, lang).map((x, i) => <li key={i} className="text-white/80 text-[15px] leading-relaxed">{x}</li>)}
            </ol>
          </details>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => nueva(nivel)} autoFocus className="px-5 py-2.5 rounded-xl bg-[#EDAE49] hover:bg-amber-300 text-black font-black">
              {tr(T('Otra cuenta', 'Another one', 'Una altra'))}
            </button>
            {juego && cuenta.hechas >= INVITA_TRAS && (
              <Link to={localPath(juego.ruta)} onClick={() => trackEvent('practica_inline_juego', { item_id: modo, n: cuenta.hechas })}
                className="px-5 py-2.5 rounded-xl border border-amber-400/50 text-amber-300 hover:text-amber-200 font-bold">
                {tr(T('Jugar a', 'Play', 'Jugar a'))} {juego.titulo}
              </Link>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
