// Una ronda de ¿Qué Ves? (ver lib/queVes): la escena del parque y una frase
// sobre ella con huecos. Tocar una ficha la pone en el primer hueco libre;
// tocar un hueco lleno lo vacía.
import { useState } from 'react'
import { useLang } from '../../context/LangContext'
import { esCorrecta, explicacion, fraseCorrecta } from '../../lib/queVes'

const FichaVisual = ({ id, x, y, lado, tipo }) => (
  <image href={`/que-ves/${id}.webp`} x={x - lado / 2} y={y - lado / 2}
    width={lado} height={lado} data-tipo={tipo} />
)

// Sitio de cada figura de un grupo, repartidas como en un parque de verdad y no
// en fila. Van en orden: con 3 pájaros se usan los 3 primeros sitios.
const SITIOS = {
  birds: { lado: 44, en: [[42, 34], [112, 24], [182, 42], [250, 24], [84, 76]] },
  butterflies: { lado: 32, en: [[28, 288], [70, 294], [112, 286], [154, 294], [196, 286]] },
  flowers: { lado: 42, en: [[32, 330], [72, 334], [112, 330], [152, 334], [192, 330]] },
  ducks: { lado: 36, en: [[262, 290], [302, 284], [284, 318], [328, 312], [334, 288]] },
}
const LINEA = { stroke: '#1E293B', strokeWidth: 2.5, strokeLinejoin: 'round', strokeLinecap: 'round' }

const Arbol = ({ x, y, k = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} {...LINEA}>
    <path d="M-5 0V-26H5V0Z" fill="#9A6236" />
    <path d="M-20 -22a13 13 0 0 1 -4 -24a16 16 0 0 1 28 -14a14 14 0 0 1 20 18a12 12 0 0 1 -6 20Z" fill="#3FA65A" />
  </g>
)

// Donde está cada niño según lo que hace: los que nadan, en una piscina; los
// que duermen, en una manta. Comer y cantar son dibujos de medio cuerpo: una
// mesa o un escenario delante tapa el corte.
const Detras = ({ accion, w }) => {
  if (accion === 'swim') return <ellipse cx="0" cy={w * 0.28} rx={w * 0.64} ry={w * 0.21} fill="#5CC4F2" {...LINEA} />
  if (accion === 'sleep') return <path d={`M${-w * 0.5} ${w * 0.46}L${-w * 0.42} ${w * 0.14}H${w * 0.48}L${w * 0.56} ${w * 0.46}Z`} fill="#F87171" {...LINEA} />
  return <ellipse cx="0" cy={w * 0.45} rx={w * 0.42} ry={w * 0.08} fill="#14532D" fillOpacity=".35" />
}
const Delante = ({ accion, w }) => {
  if (accion === 'eat') return <path d={`M${-w * 0.52} ${w * 0.4}H${w * 0.52}V${w * 0.52}H${-w * 0.52}Z`} fill="#C98A4B" {...LINEA} />
  if (accion === 'sing') return <path d={`M${-w * 0.52} ${w * 0.4}H${w * 0.52}V${w * 0.52}H${-w * 0.52}Z`} fill="#8B5CF6" {...LINEA} />
  return null
}

export function Escena({ esc, etiqueta = 'Park' }) {
  const dos = esc.ninos.length === 2
  const xs = dos ? [92, 268] : [56, 172, 288]
  const w = dos ? 124 : 86
  const pet = dos ? 66 : 50
  const grupo = id => SITIOS[id].en.slice(0, esc.grupos[id]).map(([x, y], i) => (
    <FichaVisual key={i} id={id} tipo={id} x={x} y={y} lado={SITIOS[id].lado} />
  ))
  return (
    <svg viewBox="0 0 360 360" className="w-full h-auto block select-none" role="img" aria-label={etiqueta}>
      <rect width="360" height="360" fill="#A5DEFA" />
      <circle cx="326" cy="36" r="19" fill="#FFD54A" {...LINEA} />
      <path d="M-4 128Q70 84 150 116T290 104T364 118V200H-4Z" fill="#8FD486" />
      <path d="M-4 146Q90 128 180 138T364 134V364H-4Z" fill="#6CC46A" />
      <Arbol x={14} y={146} /><Arbol x={178} y={138} k={0.8} /><Arbol x={346} y={142} k={0.95} />
      {grupo('birds')}

      <path d="M8 330Q8 318 22 318H204Q218 318 218 330V350Q218 356 208 356H18Q8 356 8 350Z" fill="#A0673A" {...LINEA} />
      {grupo('flowers')}
      {grupo('butterflies')}
      <path d="M232 308Q228 276 264 272Q300 260 334 272Q358 282 354 312Q350 344 304 342Q238 346 232 308Z" fill="#5CC4F2" {...LINEA} />
      {grupo('ducks')}

      {esc.ninos.map((p, i) => (
        <g key={p.n} transform={`translate(${xs[i]} ${dos ? 168 : 180})`}>
          <Detras accion={p.accion} w={w} />
          <FichaVisual id={`${p.he}-${p.accion}`} tipo="accion" x={-w * 0.12} y={0} lado={w} />
          <Delante accion={p.accion} w={w} />
          <FichaVisual id={p.mascota} tipo="mascota" x={w * 0.5} y={w * 0.36} lado={pet} />
          <rect x={-w * 0.12 - 27} y={w * 0.54} width="54" height="21" rx="10.5" fill="#fff" {...LINEA} strokeWidth="2" />
          <text x={-w * 0.12} y={w * 0.54 + 15.5} textAnchor="middle" fontSize="14" fontWeight="900" fill="#1E293B">{p.n}</text>
        </g>
      ))}
    </svg>
  )
}

export default function PreguntaQueVes({ ronda: r, revelado, onResponder }) {
  const { tr, lang } = useLang()
  const l = lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es'
  const nHuecos = r.partes.filter(p => typeof p !== 'string').length
  const [puestas, setPuestas] = useState(() => Array(nHuecos).fill(null))
  const usadas = new Set(puestas.filter(x => x !== null))
  const texto = id => r.fichas.find(f => f.id === id)?.texto
  const elegidas = puestas.map(texto)
  const completa = puestas.every(x => x !== null)
  const acierto = revelado && esCorrecta(r, elegidas)
  const siguiente = puestas.indexOf(null)

  const poner = id => { if (!revelado && siguiente >= 0) setPuestas(p => p.map((x, i) => (i === siguiente ? id : x))) }
  const quitar = i => { if (!revelado) setPuestas(p => p.map((x, j) => (j === i ? null : x))) }

  let k = -1
  return (
    <div className="w-full">
      <div className="rounded-2xl overflow-hidden border border-white/10 mb-3 max-w-[440px] mx-auto"><Escena esc={r.escena} etiqueta={tr({
        es: 'Parque con personajes, mascotas y grupos de figuras',
        en: 'Park with characters, pets and groups of figures',
        ca: 'Parc amb personatges, mascotes i grups de figures',
      })} /></div>

      <div lang="en" className={`rounded-xl px-3 py-3 border mb-3 text-lg leading-[2.6rem] ${revelado ? (acierto ? 'border-green-500/60 bg-green-500/10' : 'border-red-500/60 bg-red-500/10') : 'border-white/15 bg-[#0d1117]'}`}>
        {r.partes.map((p, idx) => {
          if (typeof p === 'string') return <span key={idx} className="text-white">{p}</span>
          k++
          const i = k
          const lleno = puestas[i] !== null
          const bien = revelado && p.ok.includes(elegidas[i])
          const cls = revelado
            ? (bien ? 'bg-green-500/25 border-green-400 text-green-100' : 'bg-red-500/25 border-red-400 text-red-100 line-through')
            : lleno ? 'bg-[#EDAE49]/20 border-[#EDAE49]/70 text-white' : `border-dashed ${i === siguiente ? 'border-amber-300 bg-amber-300/10' : 'border-white/30'} text-transparent`
          return (
            <button key={idx} type="button" onClick={() => quitar(i)} disabled={revelado || !lleno}
              className={`inline-block align-middle mx-0.5 min-w-[3.2rem] px-2 py-0.5 rounded-lg border-2 font-bold leading-normal ${cls}`}>
              {lleno ? elegidas[i] : '___'}
            </button>
          )
        })}
      </div>

      {!revelado && (
        <>
          <p className="text-center text-white/40 text-xs mb-2">{tr({ es: 'Mira el dibujo y llena los huecos en orden (toca un hueco para vaciarlo)', en: 'Look at the picture and fill the gaps in order (tap a gap to empty it)', ca: 'Mira el dibuix i omple els buits en ordre (toca un buit per buidar-lo)' })}</p>
          <div lang="en" className="flex flex-wrap gap-2 justify-center mb-3">
            {r.fichas.map(f => (usadas.has(f.id)
              ? <span key={f.id} className="px-3 py-2 rounded-lg border border-dashed border-white/10 text-transparent select-none">{f.texto}</span>
              : <button key={f.id} type="button" onClick={() => poner(f.id)}
                  className="px-3 py-2 rounded-lg border bg-white/5 border-white/15 text-white/90 text-base font-semibold hover:bg-white/10 hover:border-white/30">{f.texto}</button>))}
          </div>
          <button type="button" disabled={!completa} onClick={() => onResponder(elegidas)}
            className="w-full rounded-xl bg-amber-400 hover:bg-amber-300 py-2.5 text-black font-black disabled:opacity-40">
            {tr({ es: 'Comprobar', en: 'Check', ca: 'Comprovar' })}
          </button>
        </>
      )}

      {revelado && (
        <div className={`rounded-xl px-3 py-2.5 border ${acierto ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'}`}>
          <p className={`font-black text-center ${acierto ? 'text-green-400' : 'text-red-400'}`}>
            {acierto ? tr({ es: '✓ Correcto', en: '✓ Correct', ca: '✓ Correcte' }) : tr({ es: '✗ Incorrecto', en: '✗ Incorrect', ca: '✗ Incorrecte' })}
          </p>
          {!acierto && <p lang="en" className="mt-1 text-center text-green-300 font-bold">{fraseCorrecta(r)}</p>}
          <p className="mt-1 text-white/75 text-sm">💡 {explicacion(r, l)}</p>
        </div>
      )}
    </div>
  )
}
