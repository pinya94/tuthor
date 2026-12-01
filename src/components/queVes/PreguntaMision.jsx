// Rondas de observación de ¿Qué Ves? 2.0 (ver lib/queVesMisiones): lámina
// con pregunta, encontrar el dibujo, contar tocando y colocar en su sitio.
// Las frases de gramática siguen en PreguntaQueVes.
import { useState } from 'react'
import { useLang } from '../../context/LangContext'
import {
  vocab, imagenVocab, imagenEscena, esCorrectaMision, enunciadoMision, notaMision, fraseCuenta, textoParaOir,
} from '../../lib/queVesMisiones'

const capital = t => t.charAt(0).toUpperCase() + t.slice(1)

function Oir({ texto, tr }) {
  if (!texto || typeof window === 'undefined' || !window.speechSynthesis) return null
  const habla = () => {
    try {
      const u = new SpeechSynthesisUtterance(texto)
      u.lang = 'en-GB'; u.rate = 0.9
      window.speechSynthesis.cancel(); window.speechSynthesis.speak(u)
    } catch { /* sin voz: no pasa nada */ }
  }
  return (
    <button type="button" onClick={habla} aria-label={tr({ es: 'Escuchar en inglés', en: 'Listen', ca: 'Escoltar en anglès' })}
      className="shrink-0 w-11 h-11 rounded-xl bg-white/10 hover:bg-white/15 text-xl">🔊</button>
  )
}

function Sprite({ id, className = '' }) {
  const v = vocab(id)
  return <img src={imagenVocab(v)} alt="" draggable={false} className={`object-contain select-none ${className}`} />
}

const Comprobar = ({ listo, onClick, tr }) => (
  <button type="button" disabled={!listo} onClick={onClick}
    className="w-full rounded-xl bg-amber-400 hover:bg-amber-300 py-2.5 text-black font-black disabled:opacity-40">
    {tr({ es: 'Comprobar', en: 'Check', ca: 'Comprovar' })}
  </button>
)

export default function PreguntaMision({ ronda: r, revelado, elegida, onResponder }) {
  const { tr, lang } = useLang()
  const l = lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es'
  const [puestas, setPuestas] = useState([])   // observe: índices de fichas
  const [marcadas, setMarcadas] = useState([]) // count: celdas
  const [sitio, setSitio] = useState(null)     // position (y find: el dibujo tocado)
  const [celda, setCelda] = useState(null)     // position: casilla donde se puso
  const acierto = revelado && esCorrectaMision(r, elegida)

  let cuerpo = null
  let respuesta = null
  let listo = false

  if (r.mecanica === 'observe') {
    const nHuecos = r.modo === 'hueco' ? 1 : r.huecos
    const palabras = puestas.map(i => r.fichas[i])
    respuesta = palabras; listo = puestas.length === nHuecos
    const poner = i => { if (!revelado && puestas.length < nHuecos && !puestas.includes(i)) setPuestas(p => [...p, i]) }
    const quitar = k => { if (!revelado) setPuestas(p => p.filter((_, j) => j !== k)) }
    const huecos = Array.from({ length: nHuecos }, (_, k) => (
      <button key={k} type="button" disabled={revelado || puestas[k] == null} onClick={() => quitar(k)}
        className={`inline-block align-middle mx-0.5 min-w-[3rem] px-2 py-0.5 rounded-lg border-2 font-bold leading-normal ${puestas[k] != null ? 'bg-[#EDAE49]/20 border-[#EDAE49]/70 text-white' : `border-dashed ${k === puestas.length ? 'border-amber-300 bg-amber-300/10' : 'border-white/30'} text-transparent`}`}>
        {puestas[k] != null ? (k === 0 && r.modo === 'montar' ? capital(palabras[k]) : palabras[k]) : '___'}
      </button>
    ))
    const [antes, despues] = r.modo === 'hueco' ? r.pregunta.split('___') : [null, null]
    cuerpo = (
      <>
        <div className="rounded-2xl overflow-hidden border border-white/10 mb-3 bg-black/20">
          <img src={imagenEscena(r.escena)} alt={tr({ es: 'Lámina ilustrada', en: 'Illustrated scene', ca: 'Làmina il·lustrada' })} className="w-full h-auto max-h-[300px] object-contain block mx-auto" draggable={false} />
        </div>
        <div lang="en" className={`rounded-xl px-3 py-3 border mb-3 text-lg leading-[2.6rem] ${revelado ? (acierto ? 'border-green-500/60 bg-green-500/10' : 'border-red-500/60 bg-red-500/10') : 'border-white/15 bg-[#0d1117]'}`}>
          {r.modo === 'hueco'
            ? <><span className="text-white">{antes}</span>{huecos}<span className="text-white">{despues}</span></>
            : huecos}
        </div>
        {!revelado && (
          <div lang="en" className="flex flex-wrap gap-2 justify-center mb-3">
            {r.fichas.map((f, i) => (puestas.includes(i)
              ? <span key={i} className="px-3 py-2 rounded-lg border border-dashed border-white/10 text-transparent select-none">{f}</span>
              : <button key={i} type="button" onClick={() => poner(i)} className="px-3 py-2 rounded-lg border bg-white/5 border-white/15 text-white/90 text-base font-semibold hover:bg-white/10">{f}</button>))}
          </div>
        )}
        {revelado && !acierto && <p lang="en" className="text-center text-green-300 font-bold mb-2">{r.modo === 'hueco' ? r.pregunta.replace('___', r.respuesta) : r.respuesta}</p>}
      </>
    )
  } else if (r.mecanica === 'find') {
    respuesta = sitio; listo = !!sitio
    cuerpo = (
      <div className={`grid ${r.opciones.length > 4 ? 'grid-cols-3' : 'grid-cols-2'} gap-2 mb-3`}>
        {r.opciones.map(id => {
          const marcada = sitio === id
          const buena = revelado && id === r.objetivo
          const mala = revelado && marcada && id !== r.objetivo
          return (
            <button key={id} type="button" disabled={revelado} onClick={() => setSitio(id)} aria-label={revelado ? vocab(id).word : tr({ es: 'Dibujo', en: 'Picture', ca: 'Dibuix' })}
              className={`relative aspect-square rounded-2xl bg-white p-2 border-4 ${buena ? 'border-green-400' : mala ? 'border-red-400' : marcada ? 'border-amber-400' : 'border-transparent'}`}>
              <Sprite id={id} className="w-full h-full" />
              {revelado && <span lang="en" className="absolute bottom-1 inset-x-1 text-[11px] font-bold text-slate-700 bg-white/90 rounded">{vocab(id).word}</span>}
            </button>
          )
        })}
      </div>
    )
  } else if (r.mecanica === 'count') {
    respuesta = marcadas; listo = true
    const toca = i => { if (!revelado && r.celdas[i]) setMarcadas(m => (m.includes(i) ? m.filter(x => x !== i) : [...m, i])) }
    cuerpo = (
      <>
        <div className="grid grid-cols-4 gap-1.5 mb-2 rounded-2xl bg-[#e8f1e4] p-2">
          {r.celdas.map((c, i) => {
            const marcada = marcadas.includes(i)
            const objetivo = c === r.objetivo
            const cls = revelado
              ? (objetivo ? (marcada ? 'border-green-500 bg-green-200' : 'border-green-500 border-dashed') : marcada ? 'border-red-500 bg-red-200' : 'border-transparent')
              : marcada ? 'border-amber-500 bg-amber-200' : 'border-transparent'
            return (
              <button key={i} type="button" disabled={revelado || !c} onClick={() => toca(i)}
                className={`aspect-square rounded-xl border-4 p-1 ${c ? 'bg-white/70' : 'bg-transparent'} ${cls}`}>
                {c && <Sprite id={c} className="w-full h-full" />}
              </button>
            )
          })}
        </div>
        <p className="text-center text-white/50 text-xs mb-3">{revelado
          ? <span lang="en" className="text-green-300 font-bold text-sm">{fraseCuenta(r)}</span>
          : tr({ es: `Toca todos los que veas (llevas ${marcadas.length}). Si no hay ninguno, comprueba sin tocar nada.`, en: `Tap every one you can see (${marcadas.length} so far). If there are none, check without tapping.`, ca: `Toca tots els que vegis (en portes ${marcadas.length}). Si no n’hi ha cap, comprova sense tocar res.` })}</p>
      </>
    )
  } else if (r.mecanica === 'position') {
    const colocar = r.modo === 'colocar'
    respuesta = sitio; listo = !!sitio
    // Casillas: arriba = on, abajo = under, izq/der = next to. El objeto se
    // ve donde lo puso el alumno (colocar) o donde está (frase); al corregir
    // se enmarcan en verde las casillas buenas.
    const SITIO_DE = { arriba: 'on', abajo: 'under', izq: 'next to', der: 'next to' }
    const real = r.sitio === 'on' ? 'arriba' : r.sitio === 'under' ? 'abajo' : r.lado
    const objetoEn = colocar ? celda : real
    const casilla = clave => {
      const buena = revelado && colocar && SITIO_DE[clave] === r.sitio
      const mala = revelado && colocar && celda === clave && SITIO_DE[clave] !== r.sitio
      return (
        <button type="button" disabled={!colocar || revelado} onClick={() => { setCelda(clave); setSitio(SITIO_DE[clave]) }}
          aria-label={SITIO_DE[clave]}
          className={`aspect-square rounded-xl flex justify-center ${clave === 'arriba' ? 'items-end' : clave === 'abajo' ? 'items-start' : 'items-center'} ${buena ? 'border-4 border-green-500 bg-green-400/20' : mala ? 'border-4 border-red-500 bg-red-400/20' : colocar && !revelado ? 'border-2 border-dashed border-sky-500/60 bg-sky-300/20' : ''}`}>
          {objetoEn === clave && <Sprite id={r.objeto} className="w-4/5 h-4/5 drop-shadow" />}
        </button>
      )
    }
    cuerpo = (
      <>
        {colocar && !revelado && (
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className={`w-14 h-14 rounded-xl bg-white p-1 ${celda ? 'opacity-30' : ''}`}><Sprite id={r.objeto} className="w-full h-full" /></span>
            <span className="text-white/50 text-xs">{tr({ es: 'Toca el sitio donde va', en: 'Tap where it goes', ca: 'Toca el lloc on va' })}</span>
          </div>
        )}
        <div className="grid grid-cols-3 gap-0.5 rounded-2xl bg-[#f4ead8] p-2 mb-3 max-w-[300px] mx-auto">
          <span />{casilla('arriba')}<span />
          {casilla('izq')}
          <div className="aspect-square rounded-xl bg-white/60 p-1"><Sprite id={r.mueble} className="w-full h-full" /></div>
          {casilla('der')}
          <span />{casilla('abajo')}<span />
        </div>
        {!colocar && !revelado && (
          <div lang="en" className="flex flex-wrap gap-2 justify-center mb-3">
            {['on', 'under', 'next to', 'in'].map(t => (
              <button key={t} type="button" onClick={() => setSitio(t)}
                className={`px-4 py-2 rounded-lg border text-base font-semibold ${sitio === t ? 'bg-[#EDAE49]/25 border-[#EDAE49] text-white' : 'bg-white/5 border-white/15 text-white/90'}`}>{t}</button>
            ))}
          </div>
        )}
        {revelado && <p lang="en" className="text-center text-green-300 font-bold mb-2">{`The ${vocab(r.objeto).word} is ${r.sitio} the ${vocab(r.mueble).word}.`}</p>}
      </>
    )
  }

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 mb-3">
        <p lang="en" className="flex-1 text-white font-black text-lg leading-snug text-center">{r.mecanica === 'observe' ? (r.modo === 'hueco' ? '👀 Look and complete' : `👀 ${r.pregunta}`) : enunciadoMision(r)}</p>
        <Oir texto={textoParaOir(r)} tr={tr} />
      </div>
      {cuerpo}
      {!revelado && <Comprobar listo={listo} onClick={() => onResponder(respuesta)} tr={tr} />}
      {revelado && (
        <div className={`rounded-xl px-3 py-2.5 border ${acierto ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'}`}>
          <p className={`font-black text-center ${acierto ? 'text-green-400' : 'text-red-400'}`}>
            {acierto ? tr({ es: '✓ Correcto', en: '✓ Correct', ca: '✓ Correcte' }) : tr({ es: '✗ Incorrecto', en: '✗ Incorrect', ca: '✗ Incorrecte' })}
          </p>
          <p className="mt-1 text-white/75 text-sm">💡 {notaMision(r, l)}</p>
        </div>
      )}
    </div>
  )
}
