// Una misión de Órbita 2.0 (ver lib/orbitaMisiones). Cada tipo se resuelve
// con las manos: lanzar la sonda, contar lunas con ±, tocar, ordenar o llevar
// cada ficha a su sitio. Al terminar llama a onResponder(resultado, elegida),
// con resultado 'perfecto' | 'bien' | 'fallo'.
import { useState } from 'react'
import { useLang } from '../../context/LangContext'
import BarraOrbita from '../BarraOrbita'
import { evaluarLanzamiento } from '../../lib/orbita'
import { PLANETAS } from '../../data/planetas'
import {
  CUERPOS, ESCALAS, PLANETAS_IDS, VIAJES_LUZ, evaluaMision, enunciadoOrbita, notaOrbita, nombre, valorTxt, unidadTxt,
  toleranciaDe, margenLunas,
} from '../../lib/orbitaMisiones'
import { Sonda } from './PlanetaDibujo'

const SLIDER_MAX = 1000
const cap = t => t.charAt(0).toUpperCase() + t.slice(1)
const T = (es, en, ca) => ({ es, en, ca })
const COLOR = { mercurio: '#9ca3af', venus: '#fcd34d', tierra: '#3b82f6', marte: '#dc2626', jupiter: '#e7c9a0', saturno: '#eab308', urano: '#67e8f9', neptuno: '#2563eb' }

function Cuerpo({ id, l, className = 'w-16 h-16' }) {
  const c = CUERPOS[id]
  return c.img
    ? <img src={c.img} alt={nombre(id, l)} draggable={false} className={`${className} rounded-full object-cover bg-black`} />
    : <span className={`${className} rounded-full bg-gradient-to-br from-slate-500 to-slate-800 grid place-items-center text-white/80 text-xl`} aria-hidden="true">🌑</span>
}

const Boton = ({ children, onClick, disabled }) => (
  <button type="button" disabled={disabled} onClick={onClick}
    className="w-full mt-3 py-4 rounded-2xl bg-[#EDAE49] hover:bg-amber-400 text-black font-black text-lg disabled:opacity-40">{children}</button>
)

// Barra con escala real: marcas rotuladas, la sonda donde la pone el alumno
// y, al corregir, el destino y la franja de acierto.
function BarraEscala({ r, valor, revelado, l }) {
  const e = ESCALAS[r.escala]
  const pct = v => Math.max(0, Math.min(100, (v / e.max) * 100))
  const tol = toleranciaDe(r)
  const marcas = [0, 0.25, 0.5, 0.75, 1].map(f => f * e.max)
  return (
    <div className="relative w-full h-28 rounded-2xl border border-white/10 bg-gradient-to-b from-[#0b1030] to-[#050714] overflow-hidden">
      <div className="absolute inset-x-3 top-[55%] h-px bg-white/25" />
      {marcas.map(m => (
        <div key={m} className="absolute top-[55%] -translate-x-1/2 flex flex-col items-center" style={{ left: `calc(12px + (100% - 24px) * ${pct(m) / 100})` }}>
          <span className="w-px h-2 bg-white/40" />
          <span className="text-[9.5px] text-white/50 tabular-nums mt-0.5 whitespace-nowrap">{new Intl.NumberFormat(l === 'en' ? 'en-GB' : 'es-ES', { notation: m >= 100000 ? 'compact' : 'standard', maximumFractionDigits: 1 }).format(m)}</span>
        </div>
      ))}
      {revelado && (
        <>
          <div className="absolute top-2 bottom-8 bg-green-400/15 border-x border-green-400/50"
            style={{ left: `calc(12px + (100% - 24px) * ${pct(r.real * (1 - tol)) / 100})`, width: `calc((100% - 24px) * ${(pct(r.real * (1 + tol)) - pct(r.real * (1 - tol))) / 100})` }} />
          <div className="absolute top-[30%] -translate-x-1/2" style={{ left: `calc(12px + (100% - 24px) * ${pct(r.real) / 100})` }}>
            <Cuerpo id={r.destino} l={l} className="w-7 h-7" />
          </div>
        </>
      )}
      <div className="absolute top-[8%] -translate-x-1/2 select-none" style={{ left: `calc(12px + (100% - 24px) * ${pct(valor) / 100})` }}>
        <Sonda className="w-7 h-7" />
        <span className="block mx-auto w-px h-4 bg-[#EDAE49]/70" />
      </div>
      <span className="absolute right-2 bottom-1 text-[10px] text-white/40">{unidadTxt(e.unidad, l)}</span>
    </div>
  )
}

export default function PreguntaOrbita({ ronda: r, revelado, elegida, resultado, onResponder }) {
  const { tr, lang } = useLang()
  const l = lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es'
  const [slider, setSlider] = useState(SLIDER_MAX / 2)
  const [n, setN] = useState(0)
  const [sel, setSel] = useState([])       // anillos / tamano (orden)
  const [asig, setAsig] = useState({})      // satelite / exterior / luz
  const [activo, setActivo] = useState(() => (r.lunas ?? r.cuerpos ?? r.viajes ?? [])[0] ?? null)
  const enviar = x => onResponder(r.mecanica === 'viaje' && r.escala === 'ordinal'
    ? evaluarLanzamiento(x, PLANETAS.findIndex(p => p.id === r.destino))
    : evaluaMision(r, x), x)

  let cuerpo = null
  if (r.mecanica === 'viaje') {
    if (r.escala === 'ordinal') {
      const pos = revelado ? elegida : slider / (SLIDER_MAX / 100)
      cuerpo = (
        <>
          <BarraOrbita pos={pos} objetivoIdx={revelado ? PLANETAS.findIndex(p => p.id === r.destino) : null} resultado={revelado ? resultado : null} />
          {!revelado && <>
            <input type="range" min={0} max={SLIDER_MAX} value={slider} onChange={e => setSlider(Number(e.target.value))} className="w-full mt-4 accent-[#EDAE49]" aria-label={tr(T('Distancia al Sol', 'Distance from the Sun', 'Distància al Sol'))} />
            <div className="flex justify-between text-[10px] text-white/30 uppercase tracking-widest px-0.5">
              <span>{tr(T('Sol', 'Sun', 'Sol'))}</span><span>{tr(T('Muy lejos', 'Very far', 'Molt lluny'))}</span>
            </div>
            <Boton onClick={() => enviar(slider / (SLIDER_MAX / 100))}>{tr(T('¡Lanzar aquí!', 'Launch here!', 'Llança aquí!'))}</Boton>
          </>}
        </>
      )
    } else {
      const e = ESCALAS[r.escala]
      const valor = revelado ? elegida : (slider / SLIDER_MAX) * e.max
      const paso = Math.max(1, Math.round(SLIDER_MAX / 200))
      cuerpo = (
        <>
          <p className="text-center text-white/50 text-xs mb-2">{tr(T(`Distancia ${e.desde.es}`, `Distance ${e.desde.en}`, `Distància ${e.desde.ca}`))}</p>
          <BarraEscala r={r} valor={valor} revelado={revelado} l={l} />
          <p className="text-center text-2xl font-black text-white tabular-nums mt-3">{valorTxt(Math.round(valor * 100) / 100, e.unidad, l)}</p>
          {!revelado && <>
            <div className="flex items-center gap-2 mt-2">
              <button type="button" onClick={() => setSlider(v => Math.max(0, v - paso))} className="w-11 h-11 rounded-xl bg-white/10 text-white font-black text-xl" aria-label="−">−</button>
              <input type="range" min={0} max={SLIDER_MAX} value={slider} onChange={ev => setSlider(Number(ev.target.value))} className="flex-1 accent-[#EDAE49]"
                aria-label={tr(T('Distancia', 'Distance', 'Distància'))} aria-valuetext={valorTxt(valor, e.unidad, l)} />
              <button type="button" onClick={() => setSlider(v => Math.min(SLIDER_MAX, v + paso))} className="w-11 h-11 rounded-xl bg-white/10 text-white font-black text-xl" aria-label="+">+</button>
            </div>
            <p className="text-center text-white/40 text-xs mt-1">{tr(T(`Aciertas si te desvías menos de un ${Math.round(toleranciaDe(r) * 100)} %`, `You get it if you are within ${Math.round(toleranciaDe(r) * 100)}%`, `Encertes si et desvies menys d’un ${Math.round(toleranciaDe(r) * 100)} %`))}</p>
            <Boton onClick={() => enviar(valor)}>{tr(T('¡Lanzar aquí!', 'Launch here!', 'Llança aquí!'))}</Boton>
          </>}
          {revelado && <p className="text-center text-white/60 text-sm mt-1">{tr(T('Te desviaste un', 'You were off by', 'Et vas desviar un'))} {Math.round(Math.abs(elegida - r.real) / r.real * 100)} %</p>}
        </>
      )
    }
  } else if (r.mecanica === 'lunas') {
    const grande = r.nivel === 'dificil'
    const valor = revelado ? elegida : n
    const pasos = grande ? [-100, -10, -1, 1, 10, 100] : [-1, 1]
    cuerpo = (
      <>
        <div className="flex flex-col items-center gap-2 mb-3">
          <Cuerpo id={r.planeta} l={l} className="w-28 h-28" />
          <p className="text-4xl font-black text-white tabular-nums">{valor}</p>
          <div className="flex flex-wrap justify-center gap-1 max-w-[280px] min-h-[1rem]">
            {valor <= 12
              ? Array.from({ length: valor }, (_, i) => <span key={i} className="w-3 h-3 rounded-full bg-slate-300" />)
              : <>{Array.from({ length: Math.min(30, Math.floor(valor / 10)) }, (_, i) => <span key={i} className="px-1 rounded bg-slate-300/80 text-[9px] font-black text-slate-800">10</span>)}{valor % 10 > 0 && <span className="text-[10px] text-white/60">+{valor % 10}</span>}</>}
          </div>
        </div>
        {!revelado && <>
          <div className={`grid ${grande ? 'grid-cols-6' : 'grid-cols-2'} gap-1.5`}>
            {pasos.map(d => <button key={d} type="button" onClick={() => setN(v => Math.max(0, Math.min(400, v + d)))} className="h-11 rounded-xl bg-white/10 text-white font-black">{d > 0 ? `+${d}` : `−${-d}`}</button>)}
          </div>
          {grande && <p className="text-center text-white/40 text-xs mt-2">{tr(T(`Vale una cifra cercana (±10 %)`, `A close figure counts (±10%)`, `Val una xifra propera (±10 %)`))}</p>}
          <Boton onClick={() => enviar(n)}>{tr(T('Comprobar', 'Check', 'Comprovar'))}</Boton>
        </>}
        {revelado && <p className="text-center text-green-300 font-bold">{r.real}{margenLunas(r.real) > 0 && ` (±${margenLunas(r.real)})`}</p>}
      </>
    )
  } else if (r.mecanica === 'anillos') {
    const toca = id => !revelado && setSel(s => (s.includes(id) ? s.filter(x => x !== id) : [...s, id]))
    cuerpo = (
      <>
        <div className="grid grid-cols-4 gap-2">
          {PLANETAS_IDS.map(id => {
            const marcado = (revelado ? elegida : sel).includes(id)
            const tiene = CUERPOS[id].anillos
            const cls = revelado ? (tiene ? (marcado ? 'border-green-400 bg-green-400/15' : 'border-green-400 border-dashed') : marcado ? 'border-red-400 bg-red-400/15' : 'border-white/10') : marcado ? 'border-amber-300 bg-amber-300/15' : 'border-white/10 bg-white/5'
            return (
              <button key={id} type="button" disabled={revelado} onClick={() => toca(id)} className={`rounded-xl border-2 py-2 flex flex-col items-center gap-1 ${cls}`}>
                <span className="w-8 h-8 rounded-full" style={{ background: COLOR[id] }} aria-hidden="true" />
                <span className="text-white text-[11px] font-bold">{nombre(id, l)}</span>
              </button>
            )
          })}
        </div>
        {!revelado && <Boton onClick={() => enviar(sel)} disabled={!sel.length}>{tr(T('Comprobar', 'Check', 'Comprovar'))}</Boton>}
      </>
    )
  } else if (r.mecanica === 'tamano') {
    const orden = revelado ? elegida : sel
    const toca = id => { if (revelado) return; setSel(s => (s.includes(id) ? s.slice(0, s.indexOf(id)) : [...s, id])) }
    cuerpo = (
      <>
        <div className={`grid ${r.cuerpos.length > 4 ? 'grid-cols-3' : 'grid-cols-2'} gap-2`}>
          {r.cuerpos.map(id => {
            const i = orden.indexOf(id)
            const bien = revelado && r.orden.indexOf(id) === i
            return (
              <button key={id} type="button" disabled={revelado} onClick={() => toca(id)}
                className={`relative rounded-2xl border-2 p-2 flex flex-col items-center gap-1 bg-black/30 ${revelado ? (bien ? 'border-green-400' : 'border-red-400') : i >= 0 ? 'border-amber-300' : 'border-white/10'}`}>
                <Cuerpo id={id} l={l} className="w-16 h-16" />
                <span className="text-white text-xs font-bold text-center leading-tight">{cap(nombre(id, l))}</span>
                {i >= 0 && <span className="absolute top-1 left-1 w-6 h-6 rounded-full bg-amber-300 text-black text-sm font-black grid place-items-center">{i + 1}</span>}
                {revelado && <span className="text-[10px] text-white/50 tabular-nums">{new Intl.NumberFormat(l === 'en' ? 'en-GB' : 'es-ES').format(CUERPOS[id].diam)} km</span>}
              </button>
            )
          })}
        </div>
        {!revelado && <>
          <p className="text-center text-white/40 text-xs mt-2">{tr(T('Toca el más grande primero. Los dibujos no están a escala. Toca uno marcado para deshacer.', 'Tap the biggest first. The pictures are not to scale. Tap a numbered one to undo.', 'Toca el més gran primer. Els dibuixos no són a escala. Toca’n un de marcat per desfer.'))}</p>
          <Boton onClick={() => enviar(sel)} disabled={sel.length !== r.cuerpos.length}>{tr(T('Comprobar', 'Check', 'Comprovar'))}</Boton>
        </>}
      </>
    )
  } else if (r.mecanica === 'satelite' || r.mecanica === 'exterior' || r.mecanica === 'luz') {
    const fichas = r.mecanica === 'satelite' ? r.lunas : r.mecanica === 'exterior' ? r.cuerpos : r.viajes
    const destinos = r.mecanica === 'satelite' ? r.planetas : r.mecanica === 'exterior' ? ['cinturon', 'kuiper'] : r.tiempos
    const textoDestino = d => r.mecanica === 'satelite' ? cap(nombre(d, l))
      : r.mecanica === 'exterior' ? tr(d === 'cinturon' ? T('Cinturón de asteroides (entre Marte y Júpiter)', 'Asteroid belt (between Mars and Jupiter)', 'Cinturó d’asteroides (entre Mart i Júpiter)') : T('Más allá de Neptuno', 'Beyond Neptune', 'Més enllà de Neptú'))
      : tr(VIAJES_LUZ.find(v => v.id === d).tiempo)
    const textoFicha = f => r.mecanica === 'luz' ? tr(VIAJES_LUZ.find(v => v.id === f).t) : cap(nombre(f, l))
    const bueno = f => (r.mecanica === 'satelite' ? CUERPOS[f].padre : r.mecanica === 'exterior' ? CUERPOS[f].zona : f)
    const actual = revelado ? elegida : asig
    const pon = d => { if (!revelado && activo) { setAsig(a => ({ ...a, [activo]: d })); setActivo(fichas.find(f => f !== activo && !asig[f]) ?? null) } }
    cuerpo = (
      <>
        <div className="space-y-1.5 mb-3">
          {fichas.map(f => {
            const puesto = actual[f]
            const ok = revelado && puesto === bueno(f)
            return (
              <button key={f} type="button" disabled={revelado} onClick={() => setActivo(f)}
                className={`w-full flex items-center gap-2 rounded-xl border-2 px-2 py-1.5 text-left ${revelado ? (ok ? 'border-green-400 bg-green-400/10' : 'border-red-400 bg-red-400/10') : activo === f ? 'border-amber-300 bg-amber-300/10' : 'border-white/10 bg-white/5'}`}>
                {r.mecanica !== 'luz' && <Cuerpo id={f} l={l} className="w-10 h-10 shrink-0" />}
                <span className="text-white text-sm font-bold flex-1">{textoFicha(f)}</span>
                <span className={`text-xs font-bold text-right ${puesto ? 'text-amber-200' : 'text-white/30'}`}>{puesto ? textoDestino(puesto) : '?'}</span>
                {revelado && !ok && <span className="text-xs font-bold text-green-300 ml-1">→ {textoDestino(bueno(f))}</span>}
              </button>
            )
          })}
        </div>
        {!revelado && <>
          <p className="text-center text-white/40 text-xs mb-2">{activo ? tr(T('Ahora toca dónde va:', 'Now tap where it goes:', 'Ara toca on va:')) : tr(T('Toca una ficha de arriba', 'Tap one of the cards above', 'Toca una fitxa de dalt'))}</p>
          <div className={`grid ${destinos.length > 3 ? 'grid-cols-3' : destinos.length === 2 ? 'grid-cols-1' : 'grid-cols-3'} gap-1.5`}>
            {destinos.map(d => (
              <button key={d} type="button" disabled={!activo} onClick={() => pon(d)}
                className="rounded-xl bg-white/10 hover:bg-white/15 disabled:opacity-40 text-white text-sm font-bold py-2.5 px-1 flex flex-col items-center gap-1">
                {r.mecanica === 'satelite' && <Cuerpo id={d} l={l} className="w-8 h-8" />}
                {textoDestino(d)}
              </button>
            ))}
          </div>
          <Boton onClick={() => enviar(asig)} disabled={!fichas.every(f => asig[f])}>{tr(T('Comprobar', 'Check', 'Comprovar'))}</Boton>
        </>}
      </>
    )
  }

  return (
    <div className="w-full">
      <p className="text-center text-2xl font-black text-white mb-4 leading-tight">{enunciadoOrbita(r, l)}</p>
      {cuerpo}
      {revelado && notaOrbita(r, l) && <div className="bg-[#141b2e] border border-white/[0.08] rounded-2xl p-4 mt-3 text-sm text-white/70 leading-relaxed">{notaOrbita(r, l)}</div>}
    </div>
  )
}
