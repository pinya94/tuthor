// Una ronda de la Clave dicotómica: la ficha del ser vivo (con sus rasgos) y
// la clave, pregunta a pregunta. Lo respondido queda como un camino; al
// fallar una pregunta se acaba la ronda y se enseña el camino bueno entero.
// La usan el juego (contra reloj) y el examen (MechanicExam). El estado de los
// pasos vive aquí: el padre monta una por ronda (key) y recibe al final 'ok' o
// el índice del paso fallado.
import { useState } from 'react'
import { useLang } from '../../context/LangContext'
import { SERES, nombreSer, rasgosSer, nombreGrupo, pregunta, conclusion, imagenSer } from '../../lib/claveDicotomica'

export default function PreguntaClave({ ronda, revelado, onResponder }) {
  const { tr, lang } = useLang()
  const l = lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es'
  const [hechos, setHechos] = useState([]) // respuestas dadas ('si'|'no'), en orden
  const [sinImagen, setSinImagen] = useState(false) // si la imagen no carga, el emoji
  const ser = SERES[ronda.ser]
  const paso = hechos.length
  const fallo = hechos.findIndex((r, i) => r !== ronda.pasos[i].resp)
  const terminado = revelado || fallo >= 0 || paso >= ronda.pasos.length
  const SI = tr({ es: 'Sí', en: 'Yes', ca: 'Sí' })
  const NO = tr({ es: 'No', en: 'No', ca: 'No' })

  function responder(r) {
    if (terminado) return
    const nuevos = [...hechos, r]
    setHechos(nuevos)
    if (r !== ronda.pasos[paso].resp) onResponder(paso)
    else if (nuevos.length === ronda.pasos.length) onResponder('ok')
  }

  // Qué filas se ven: las respondidas y, al terminar, el resto del camino bueno.
  const filas = terminado ? ronda.pasos : ronda.pasos.slice(0, paso)
  const acierto = terminado && fallo < 0 && hechos.length === ronda.pasos.length

  return (
    <div className="w-full">
      {/* La ficha del ser vivo: la imagen grande manda (30-nov); los rasgos
          escritos siguen ahí porque la clave pregunta cosas que no se ven en
          una foto (si mama leche, si pone huevos). La leyenda no dice el grupo. */}
      <div className={`rounded-2xl bg-[#0b1226] border border-white/[0.08] overflow-hidden mb-3 ${terminado ? 'flex items-stretch' : ''}`}>
        <div className={`relative bg-black/30 overflow-hidden ${terminado ? 'w-36 sm:w-44 min-h-24 sm:min-h-28 shrink-0' : 'w-full h-44 sm:h-60'}`}>
          {sinImagen
            ? <span className="absolute inset-0 grid place-items-center text-7xl">{ser.emoji ?? '🔍'}</span>
            : <><img src={imagenSer(ronda.ser)} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover scale-125 blur-xl opacity-60" draggable={false} />
              <img src={imagenSer(ronda.ser)} alt={nombreSer(ronda, l)} className={`${terminado ? 'absolute inset-0' : 'relative'} w-full h-full object-contain`} draggable={false}
                onError={() => setSinImagen(true)} /></>}
          <span className="absolute bottom-1.5 right-1.5 rounded bg-black/55 px-1.5 py-0.5 text-[9.5px] text-white/85">{tr({ es: 'Imagen hecha con IA', en: 'AI-made image', ca: 'Imatge feta amb IA' })}</span>
        </div>
        <div className={terminado ? 'px-3 py-2 self-center' : 'p-3'}>
          <p className="text-white font-black text-lg leading-tight">{nombreSer(ronda, l)}</p>
          <p className="text-white/70 text-[13.5px] leading-snug mt-0.5">{rasgosSer(ronda, l)}</p>
        </div>
      </div>

      <ol className={terminado ? 'space-y-1 mb-2' : 'space-y-1.5 mb-3'}>
        {filas.map((p, i) => {
          const dada = hechos[i]
          const mal = dada !== undefined && dada !== p.resp
          const pendiente = dada === undefined || (fallo >= 0 && i > fallo)
          return (
            <li key={p.nodo} className={`rounded-xl border px-3 ${terminado ? 'py-1 sm:py-1.5' : 'py-1.5 sm:py-2'} text-[13px] flex items-start justify-between gap-3 ${mal ? 'border-red-400/50 bg-red-500/10' : pendiente ? 'border-white/10 bg-white/[0.02] opacity-70' : 'border-green-500/30 bg-green-500/[0.07]'}`}>
              <span className="text-white/80 leading-snug">{pregunta(p.nodo, l)}</span>
              <span className="shrink-0 font-black text-[12.5px]">
                {mal && <span className="text-red-300 line-through mr-1.5">{dada === 'si' ? SI : NO}</span>}
                <span className={mal || pendiente ? 'text-green-300/80' : 'text-green-300'}>{p.resp === 'si' ? SI : NO}</span>
              </span>
            </li>
          )
        })}
      </ol>

      {!terminado ? (
        <div className="rounded-2xl border border-amber-300/40 bg-amber-300/[0.06] p-3">
          <p className="text-white/45 text-[11px] font-bold uppercase tracking-wide mb-1">{tr({ es: `Pregunta ${paso + 1} de la clave`, en: `Key question ${paso + 1}`, ca: `Pregunta ${paso + 1} de la clau` })}</p>
          <p className="text-white font-bold leading-snug mb-3">{pregunta(ronda.pasos[paso].nodo, l)}</p>
          <div className="grid grid-cols-2 gap-2">
            {[['si', SI], ['no', NO]].map(([r, t]) => (
              <button key={r} onClick={() => responder(r)}
                className="py-3 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] active:scale-95 text-white font-bold transition-all">{t}</button>
            ))}
          </div>
        </div>
      ) : (
        <div className={`rounded-2xl border px-3 py-2 sm:py-3 text-center flex sm:block items-baseline justify-center gap-2 ${acierto ? 'border-green-400/60 bg-green-500/15' : 'border-white/15 bg-white/[0.04]'}`}>
          <p className="text-white/45 text-[11px] font-bold uppercase tracking-wide">{acierto ? tr({ es: '¡Clasificado!', en: 'Classified!', ca: 'Classificat!' }) : tr({ es: 'Su grupo era', en: 'Its group was', ca: 'El seu grup era' })}</p>
          <p className="text-white font-black text-xl">{nombreGrupo(ronda.grupo, l)}</p>
        </div>
      )}
      {terminado && <p className="mt-3 text-white/75 text-sm rounded-xl px-3 py-2.5 bg-white/5 border border-white/10">💡 {conclusion(ronda, l)}</p>}
    </div>
  )
}
