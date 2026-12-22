// Nivel de la partida, arriba y a la vista mientras se juega (dic-2026: en
// todos los juegos igual). Tocar otro nivel pide confirmación, porque la
// partida empieza de cero. Con una buena racha ofrece el siguiente.
//   niveles   { id: { label: {es,en,ca} } }, de menos a más difícil
//   children  lo que va debajo (los puntos)
//   puntos    los que lleva; con 0 no hay nada que perder y se cambia sin preguntar
//   racha     aciertos seguidos; sin ella no hay sugerencia ni hueco para ella
// La sugerencia tiene su hueco reservado y la confirmación flota: nada se
// mueve de sitio en plena partida (se tocaría otra cosa sin querer).
import { useEffect, useState } from 'react'
import { useLang } from '../context/LangContext'
import { NivelBarras } from './IntroJuego'
import { TXT } from '../lib/ritmoPartida'
import { anotaNivel, nivelComun, nivelSugerido } from '../lib/nivelPartida'

export default function SelectorNivel({ niveles, nivel, onCambiar, puntos, racha, children }) {
  const { tr } = useLang()
  const [pide, setPide] = useState(null) // nivel al que se quiere cambiar
  useEffect(() => { anotaNivel(nivel) }, [nivel])
  const sugerido = nivelSugerido(Object.keys(niveles), nivel, racha)
  const cambia = n => {
    setPide(null)
    import('../lib/estadisticasInternas').then(m => m.registrarCambioNivel(nivelComun(n))).catch(() => {})
    onCambiar(n)
  }
  return (
    <div className="min-w-0 relative">
      <div role="group" aria-label={tr(TXT.cambiarNivel)} className="inline-flex gap-0.5 p-0.5 rounded-lg bg-white/5 border border-white/10 mb-1">
        {Object.entries(niveles).map(([id, d], i) => (
          <button key={id} type="button" aria-pressed={nivel === id}
            onClick={() => (id !== nivel && puntos === 0 ? cambia(id) : setPide(id !== nivel ? id : null))}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold transition-colors ${nivel === id ? 'bg-white/15 text-white' : 'text-white/40 hover:text-white/75'}`}>
            <NivelBarras clave={id} i={i} className="w-3.5 h-3.5 shrink-0" />{tr(d.label)}
          </button>
        ))}
      </div>
      {children}
      {racha !== undefined && (
        <div className="h-4 leading-4">
          {sugerido && (
            <button type="button" onClick={() => setPide(sugerido)} className="text-[11px] font-bold text-amber-300 hover:text-amber-200 underline underline-offset-2 whitespace-nowrap">
              {tr({ es: `¿Muy fácil? Pasa a ${tr(niveles[sugerido].label)}`, en: `Too easy? Try ${tr(niveles[sugerido].label)}`, ca: `Massa fàcil? Passa a ${tr(niveles[sugerido].label)}` })} →
            </button>
          )}
        </div>
      )}
      {pide && (
        <div role="alertdialog" aria-label={tr({ es: 'Cambiar de nivel', en: 'Change level', ca: 'Canviar de nivell' })}
          className="absolute left-0 top-full z-30 w-[min(21rem,calc(100vw-2rem))] rounded-xl border border-amber-300/50 bg-[#231d16] shadow-2xl px-3 py-2 text-sm text-white flex flex-wrap items-center gap-2">
          <span className="flex-1 min-w-[12rem]">{tr({ es: `¿Pasar a ${tr(niveles[pide].label)}? La partida empieza de cero.`, en: `Switch to ${tr(niveles[pide].label)}? The game restarts from zero.`, ca: `Passar a ${tr(niveles[pide].label)}? La partida torna a començar.` })}</span>
          <button type="button" onClick={() => cambia(pide)} className="px-3 py-1.5 rounded-lg bg-[#EDAE49] text-black font-black text-xs">{tr({ es: 'Sí, cambiar', en: 'Yes, switch', ca: 'Sí, canviar' })}</button>
          <button type="button" onClick={() => setPide(null)} className="px-3 py-1.5 rounded-lg bg-white/10 text-white font-bold text-xs">No</button>
        </div>
      )}
    </div>
  )
}
