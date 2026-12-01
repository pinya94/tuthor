// Una ronda de La Fiesta. Cada tipo se responde construyendo la respuesta:
// llenar el bol con bolsitas, meter productos en el carro, rellenar huecos de
// la tabla, mandar situaciones a su caja o repartir monedas en las huchas.
// La usan el juego (contra reloj) y el examen.
import { useState } from 'react'
import { useLang } from '../../context/LangContext'
import {
  RECETAS, BOLSITAS, PRODUCTOS, TABLAS, INVERSAS, NOMBRES, ingDe, cantidad, unidadTxt, eur, num,
  enunciado, explicacion, esCorrecta, solucion, situacion, nombreClase, unidadInversa,
} from '../../lib/laFiesta'

const COLOR_CLASE = {
  directa: 'bg-emerald-500/80 border-emerald-300',
  inversa: 'bg-sky-500/80 border-sky-300',
  ninguna: 'bg-rose-500/80 border-rose-300',
}

function Teclado({ onTecla }) {
  return (
    <div className="grid grid-cols-4 gap-1.5 mb-3">
      {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '⌫'].map(t => (
        <button key={t} type="button" onClick={() => onTecla(t)}
          className={`rounded-xl bg-white/10 hover:bg-white/15 active:scale-95 text-white text-lg font-black py-2.5 ${t === '⌫' ? 'col-span-2' : ''}`}>{t}</button>
      ))}
    </div>
  )
}
const teclea = (x, t) => (t === '⌫' ? x.slice(0, -1) : x.length < 5 ? (x === '0' ? t : x + t) : x)

function Comprobar({ listo, onClick, tr }) {
  return (
    <button type="button" disabled={!listo} onClick={onClick}
      className="w-full py-3 rounded-2xl bg-[#EDAE49] text-black font-black disabled:opacity-30">
      {tr({ es: 'Comprobar', en: 'Check', ca: 'Comprovar' })}
    </button>
  )
}

export default function PreguntaFiesta({ ronda: r, revelado, elegida, onResponder }) {
  const { tr, lang } = useLang()
  const l = lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es'
  // Estado de cada mecánica (solo se usa el del tipo de la ronda)
  const [bol, setBol] = useState([])           // receta: bolsitas echadas
  const [carro, setCarro] = useState(0)        // compra
  const [huecos, setHuecos] = useState(['', '']) // tabla
  const [activo, setActivo] = useState(0)
  const [valor, setValor] = useState('')       // inversa
  const [cajas, setCajas] = useState({})       // clasifica: id → clase
  const [huchas, setHuchas] = useState([0, 0, 0]) // reparto

  const ok = revelado && esCorrecta(r, elegida)
  const sol = solucion(r)

  let cuerpo = null
  let respuesta = null
  let listo = false

  if (r.tipo === 'receta') {
    const R = RECETAS[r.receta]; const ing = ingDe(r)
    const total = bol.reduce((a, b) => a + b, 0)
    respuesta = String(total); listo = total > 0
    cuerpo = (
      <>
        <div className="rounded-2xl bg-[#0b1226] border border-white/[0.08] p-3 mb-3">
          <p className="text-white font-bold flex items-center gap-2 mb-2"><span className="text-3xl leading-none">{R.emoji}</span>{tr(R.nombre)}
            <span className="ml-auto text-white/50 text-xs font-semibold">{tr({ es: `para ${r.A} personas`, en: `serves ${r.A}`, ca: `per a ${r.A} persones` })}</span></p>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-1 text-sm">
            {R.ing.map(i => (
              <li key={i.id} className={`flex justify-between gap-2 rounded-lg px-2 py-1 ${i.id === ing.id ? 'bg-amber-300/15 text-amber-100 font-bold' : 'text-white/70'}`}>
                <span className="truncate">{tr(i.nombre)}</span><span className="tabular-nums shrink-0">{cantidad(i.porPersona * r.A, i.unidad, l)}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className={`rounded-2xl border p-3 mb-3 text-center ${revelado ? (ok ? 'border-green-400/60 bg-green-500/10' : 'border-red-400/50 bg-red-500/10') : 'border-dashed border-amber-300/60 bg-amber-300/5'}`}>
          <p className="text-white/50 text-[11px] font-bold uppercase tracking-wide">{tr({ es: `Bol para ${r.B} personas`, en: `Bowl for ${r.B} people`, ca: `Bol per a ${r.B} persones` })} · {tr(ing.nombre)}</p>
          <p className="text-3xl font-black tabular-nums text-white my-1">{cantidad(total, ing.unidad, l)}</p>
          {revelado && !ok && <p className="text-green-300 font-bold text-sm">{tr({ es: 'Hacía falta', en: 'You needed', ca: 'Calia' })}: {cantidad(Number(sol), ing.unidad, l)}</p>}
          <div className="flex flex-wrap justify-center gap-1 min-h-[1.5rem] mt-1">
            {bol.map((b, i) => <span key={i} className="text-[10px] font-bold rounded-md bg-white/10 text-white/70 px-1.5 py-0.5 tabular-nums">{num(b, l)}</span>)}
          </div>
        </div>
        {!revelado && (
          <div className="flex gap-1.5 mb-3">
            {BOLSITAS[ing.unidad].map(b => (
              <button key={b} type="button" onClick={() => setBol(x => (x.length < 40 ? [...x, b] : x))}
                className="flex-1 rounded-xl bg-amber-300/15 border border-amber-300/40 text-amber-100 font-black py-2.5 active:scale-95">
                +{num(b, l)}<span className="block text-[10px] font-semibold text-amber-100/60">{unidadTxt(ing.unidad, l)}</span>
              </button>
            ))}
            <button type="button" onClick={() => setBol(x => x.slice(0, -1))} className="rounded-xl bg-white/10 text-white font-black px-3 active:scale-95" aria-label={tr({ es: 'Quitar la última', en: 'Remove the last one', ca: 'Treure l’última' })}>↩</button>
          </div>
        )}
      </>
    )
  } else if (r.tipo === 'compra') {
    const P = PRODUCTOS[r.producto]
    respuesta = String(carro); listo = carro > 0
    cuerpo = (
      <>
        <div className="rounded-2xl bg-[#0b1226] border border-white/[0.08] p-3 mb-3 flex items-center gap-3">
          <button type="button" disabled={revelado} onClick={() => setCarro(c => Math.min(c + 1, 20))}
            className="shrink-0 rounded-2xl bg-white/[0.07] border border-white/15 w-24 h-24 grid place-items-center active:scale-95 disabled:opacity-60">
            <span className="text-5xl leading-none">{P.emoji}</span>
            <span className="text-[10px] font-bold text-white/60">{tr({ es: '+1 al carro', en: '+1 to trolley', ca: '+1 al carro' })}</span>
          </button>
          <div className="min-w-0">
            <p className="inline-block rounded-lg bg-red-500/85 text-white font-black text-sm px-2 py-1">{r.n} × {eur(r.precio, l)}</p>
            <p className="text-white/60 text-xs mt-1">{tr({ es: 'En el monedero', en: 'In your purse', ca: 'Al moneder' })}: <b className="text-white">{eur(r.presupuesto, l)}</b></p>
          </div>
        </div>
        <div className={`rounded-2xl border p-3 mb-3 ${revelado ? (ok ? 'border-green-400/60 bg-green-500/10' : 'border-red-400/50 bg-red-500/10') : 'border-white/10 bg-white/[0.04]'}`}>
          <p className="text-white/50 text-[11px] font-bold uppercase tracking-wide mb-1">🛒 {tr({ es: 'Carro', en: 'Trolley', ca: 'Carro' })} · {carro}</p>
          <div className="flex flex-wrap gap-1 min-h-[2.25rem]">
            {Array.from({ length: carro }, (_, i) => (
              <button key={i} type="button" disabled={revelado} onClick={() => setCarro(c => c - 1)} className="text-3xl leading-none active:scale-90" aria-label={tr({ es: 'Sacar del carro', en: 'Take out', ca: 'Treure del carro' })}>{P.emoji}</button>
            ))}
          </div>
          {revelado && !ok && <p className="text-green-300 font-bold text-sm mt-1">{tr({ es: 'Eran', en: 'It was', ca: 'Eren' })} {sol}</p>}
        </div>
        {!revelado && <p className="text-white/40 text-xs text-center mb-2">{tr({ es: 'Toca el producto para meterlo; toca el carro para sacar uno', en: 'Tap the product to add it; tap the trolley to take one out', ca: 'Toca el producte per posar-lo; toca el carro per treure’n un' })}</p>}
      </>
    )
  } else if (r.tipo === 'tabla') {
    const def = TABLAS[r.clase][r.ctx]
    respuesta = huecos.join('|'); listo = huecos.every(Boolean)
    const buenos = sol.split('|')
    cuerpo = (
      <>
        <div className="rounded-2xl bg-[#0b1226] border border-white/[0.08] p-2 mb-3 overflow-x-auto">
          <table className="w-full table-fixed border-separate border-spacing-1 text-center">
            <colgroup><col className="w-[34%]" />{r.xs.map((_, i) => <col key={i} />)}</colgroup>
            <tbody>
              {[['x', r.xs], ['y', r.ys]].map(([fila, vals]) => (
                <tr key={fila}>
                  <th className="text-left text-white/70 text-[12px] font-bold leading-tight px-1">{tr(def[fila])}</th>
                  {vals.map((v, i) => {
                    const h = fila === 'y' ? r.huecos.indexOf(i) : -1
                    if (h < 0) return <td key={i} className="rounded-lg bg-white/[0.06] text-white font-black tabular-nums py-2">{num(v, l)}</td>
                    const bien = revelado && huecos[h] === buenos[h]
                    return (
                      <td key={i} className="p-0">
                        <button type="button" disabled={revelado} onClick={() => setActivo(h)}
                          className={`w-full rounded-lg font-black tabular-nums py-2 border ${revelado ? (bien ? 'border-green-400/60 bg-green-500/15 text-green-300' : 'border-red-400/50 bg-red-500/10 text-red-300') : activo === h ? 'border-amber-300 ring-2 ring-amber-300 bg-amber-300/10 text-amber-200' : 'border-dashed border-amber-300/60 text-amber-200'}`}>
                          {revelado && !bien ? <><s className="opacity-60">{huecos[h] || '?'}</s> {buenos[h]}</> : huecos[h] || '?'}
                        </button>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!revelado && <Teclado onTecla={t => setHuecos(hs => hs.map((x, i) => (i === activo ? teclea(x, t) : x)))} />}
      </>
    )
  } else if (r.tipo === 'inversa') {
    const I = INVERSAS[r.ctx]
    respuesta = valor; listo = !!valor
    const fila = (n, txt) => (
      <div className="flex items-center gap-2">
        <span className="w-8 text-right text-white font-black tabular-nums">{n}</span>
        <span className="flex flex-wrap gap-0.5 text-lg leading-none">{Array.from({ length: Math.min(n, 12) }, (_, i) => <span key={i}>{r.ctx === 'mesas' ? '🍽️' : '🙂'}</span>)}</span>
        <span className="ml-auto text-white/80 font-bold tabular-nums whitespace-nowrap">{txt}</span>
      </div>
    )
    cuerpo = (
      <>
        <div className="rounded-2xl bg-[#0b1226] border border-white/[0.08] p-3 mb-3 space-y-2">
          <p className="text-4xl text-center leading-none">{I.emoji}</p>
          {fila(r.A, `${num(r.K / r.A, l)} ${unidadInversa(r, l)}`)}
          {fila(r.B, revelado
            ? <span className={ok ? 'text-green-300' : 'text-green-300'}>{num(r.bueno, l)} {unidadInversa(r, l)}{!ok && <s className="text-red-300/80 ml-1">{elegida}</s>}</span>
            : <span className="text-amber-200">{valor || '?'} {unidadInversa(r, l)}</span>)}
        </div>
        {!revelado && <Teclado onTecla={t => setValor(x => teclea(x, t))} />}
      </>
    )
  } else if (r.tipo === 'clasifica') {
    respuesta = r.items.map(id => cajas[id] ?? '').join('|'); listo = r.items.every(id => cajas[id])
    cuerpo = (
      <div className="space-y-2 mb-3">
        {r.items.map(id => {
          const sit = situacion(id)
          const puesta = cajas[id]
          return (
            <div key={id} className={`rounded-2xl border p-2.5 ${revelado ? (puesta === sit.c ? 'border-green-400/60 bg-green-500/10' : 'border-red-400/50 bg-red-500/10') : 'border-white/10 bg-[#0b1226]'}`}>
              <p className="text-white text-[14px] font-semibold leading-snug mb-2">{tr(sit.t)}</p>
              <div className="flex gap-1.5">
                {r.clases.map(c => {
                  const marcada = puesta === c
                  const correcta = revelado && sit.c === c
                  return (
                    <button key={c} type="button" disabled={revelado} onClick={() => setCajas(x => ({ ...x, [id]: c }))}
                      className={`flex-1 rounded-lg border text-[12.5px] font-black py-1.5 ${marcada ? `${COLOR_CLASE[c]} text-white` : correcta ? 'border-green-300 text-green-300' : 'border-white/15 text-white/55'}`}>
                      {nombreClase(c, l)}{correcta && !marcada ? ' ✓' : ''}
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    )
  } else if (r.tipo === 'reparto') {
    const nombres = NOMBRES[l] ?? NOMBRES.es
    const puesto = huchas.reduce((a, b) => a + b, 0)
    const quedan = r.total - puesto
    respuesta = huchas.join('|'); listo = quedan === 0
    const mueve = (i, d) => setHuchas(hs => hs.map((x, j) => (j === i ? Math.max(0, Math.min(x + d, x + Math.max(0, quedan))) : x)))
    cuerpo = (
      <>
        <p className={`text-center font-black mb-2 ${quedan === 0 ? 'text-green-300' : 'text-amber-200'}`}>💰 {tr({ es: 'Quedan por repartir', en: 'Left to share', ca: 'Queden per repartir' })}: {quedan} €</p>
        <div className="grid grid-cols-3 gap-2 mb-3">
          {nombres.map((n, i) => {
            const bien = revelado && huchas[i] === r.bueno[i]
            return (
              <div key={n} className={`rounded-2xl border p-2 text-center ${revelado ? (bien ? 'border-green-400/60 bg-green-500/10' : 'border-red-400/50 bg-red-500/10') : 'border-white/10 bg-[#0b1226]'}`}>
                <p className="text-white font-bold text-sm truncate">{n}</p>
                <p className="text-white/50 text-[11px]">🎟️ × {r.partes[i]}</p>
                <p className="text-2xl my-1">🐷</p>
                <p className="text-white font-black text-lg tabular-nums">{huchas[i]} €</p>
                {revelado && !bien && <p className="text-green-300 font-bold text-xs">{r.bueno[i]} €</p>}
                {!revelado && (
                  <div className="grid grid-cols-2 gap-1 mt-1">
                    <button type="button" onClick={() => mueve(i, -1)} className="rounded-lg bg-white/10 text-white font-black py-1 active:scale-95">−1</button>
                    <button type="button" onClick={() => mueve(i, 1)} className="rounded-lg bg-amber-300/20 text-amber-100 font-black py-1 active:scale-95">+1</button>
                    <button type="button" onClick={() => mueve(i, -5)} className="rounded-lg bg-white/10 text-white font-black py-1 active:scale-95">−5</button>
                    <button type="button" onClick={() => mueve(i, 5)} className="rounded-lg bg-amber-300/20 text-amber-100 font-black py-1 active:scale-95">+5</button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </>
    )
  }

  return (
    <div className="w-full">
      <p className="text-white font-bold text-center mb-3 leading-snug">{enunciado(r, l)}</p>
      {cuerpo}
      {!revelado && <Comprobar listo={listo} onClick={() => onResponder(respuesta)} tr={tr} />}
      {revelado && <p className="mt-1 text-white/75 text-sm rounded-xl px-3 py-2.5 bg-white/5 border border-white/10">💡 {explicacion(r, l)}</p>}
    </div>
  )
}
