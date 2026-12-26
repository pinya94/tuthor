// La cabecera de un examen en marcha: por qué pregunta va, cuáles lleva bien y
// la salida. Es a los exámenes lo que <HudPartida> a los juegos: hija directa de
// la caja de la pregunta, la ajusta al alto de la ventana
// (lib/useAjustePantalla.js) y, si a los lados hay sitio, se pone a la izquierda
// y <SiguienteExamen> sale a la derecha.
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { createPortal } from 'react-dom'
import { useLang } from '../context/LangContext'
import BotonPantalla from './BotonPantalla'
import { useAjustePantalla } from '../lib/useAjustePantalla'
import { ponHueco, useHuecoAlLado } from '../lib/huecoAlLado'
import { useTeclaSeguir } from '../lib/useTeclaSeguir'

const COLUMNA = 480 // ancho de la pregunta, como el de los juegos
const BOTON = 60 // lo que ocupa «Siguiente» si va debajo

//   titulo       el del examen (ya traducido)
//   i, total     la pregunta que se ve (desde 0) y cuántas son
//   resultados   [true, false…], las ya contestadas; [] si no se cuentan
//   salir        { to, state } o { onClick }: en el móvil no hay otra salida
//   corrigiendo  se está enseñando la corrección
//   reserva      lo que crece la pregunta al corregirse (la explicación)
//   extra        algo más (los fallos que quedan, las vidas…)
//   ancho        el de la pregunta, si no es el normal
//   comoH1       el examen no tiene portada: su título es el de la página
//   ajuste       false: ya la ajusta la pantalla que la lleva (PantallaPartida)
export function HudExamen({ titulo, i, total, resultados, salir, corrigiendo = false, reserva = 90, extra, ancho = COLUMNA, comoH1 = false, ajuste = true }) {
  const { tr } = useLang()
  const Titulo = comoH1 ? 'h1' : 'p'
  const { ref, lado } = useAjustePantalla({ activo: ajuste, puedeLado: true, corrigiendo, reserva: reserva + BOTON, reservaLado: reserva })
  const bien = resultados.filter(Boolean).length
  const cuenta = tr({ es: `${bien} bien de ${resultados.length}`, en: `${bien} right out of ${resultados.length}`, ca: `${bien} bé de ${resultados.length}` })
  const Salida = salir.to ? Link : 'button'
  const { onClick, ...destino } = salir
  const salida = clase => (
    <Salida {...destino} {...(salir.to ? {} : { type: 'button' })} onClick={onClick} className={`font-bold text-white/45 hover:text-white transition-colors ${clase}`}>
      {lado ? tr({ es: 'Salir del examen', en: 'Leave the exam', ca: 'Sortir de l’examen' }) : `← ${tr({ es: 'Salir', en: 'Exit', ca: 'Sortir' })}`}
    </Salida>
  )
  if (lado) {
    return (
      <>
        <div ref={ponHueco} className="absolute bottom-4 w-44 z-10" style={{ left: 'calc(50% + var(--juego) / 2 + 28px)' }} />
        <div ref={ref} className="absolute top-4 w-44 rounded-2xl bg-[#141b2e] border border-white/10 px-3 pt-4 pb-2.5 flex flex-col items-center gap-2.5 text-center"
          style={{ right: 'calc(50% + var(--juego) / 2 + 28px)' }}>
          <Titulo className="text-white/40 text-[11px] leading-tight uppercase tracking-widest">{titulo}</Titulo>
          <p className="text-white font-black text-3xl leading-none tabular-nums">{i + 1}<span className="text-white/35 text-lg">/{total}</span></p>
          <div className="grid grid-cols-5 gap-1.5 w-full" role="img" aria-label={cuenta}>
            {Array.from({ length: total }, (_, n) => {
              const r = resultados[n]
              const color = r === undefined ? (n === i ? 'bg-white/25 text-white' : 'bg-white/[0.07] text-white/35') : r ? 'bg-green-500/25 text-green-300' : 'bg-red-500/25 text-red-300'
              return <span key={n} className={`h-6 rounded-md grid place-items-center text-[11px] font-black tabular-nums ${color}`}>{r === undefined ? n + 1 : r ? '✓' : '✗'}</span>
            })}
          </div>
          {extra}
          {salida('text-[11px] leading-tight underline underline-offset-2')}
          <BotonPantalla conTexto />
        </div>
      </>
    )
  }
  return (
    <div ref={ref} className="w-full mb-3 px-1" style={{ maxWidth: ancho }}>
      <div className="flex items-center gap-2.5 mb-1.5">
        {salida('shrink-0 text-sm py-1')}
        <Titulo className="flex-1 min-w-0 truncate text-center text-white/40 text-xs">{titulo}</Titulo>
        {extra}
        <BotonPantalla />
        <p className="shrink-0 text-white font-bold text-sm tabular-nums">{i + 1}/{total}{resultados.length > 0 && <span className="text-green-400"> · ✓ {bien}</span>}</p>
      </div>
      <div className="flex gap-1" role="img" aria-label={cuenta}>
        {Array.from({ length: total }, (_, n) => {
          const r = resultados[n]
          return <span key={n} className={`flex-1 h-1.5 rounded-full transition-colors ${r === undefined ? (n === i ? 'bg-white/60' : 'bg-white/15') : r ? 'bg-green-500' : 'bg-red-500'}`} />
        })}
      </div>
    </div>
  )
}

// «Siguiente», con la corrección a la vista (también con Enter o Espacio).
//   ok      si ha acertado, para decirlo junto al botón
//   ultima  la que viene ya es la nota
//   texto   otro rótulo para el botón
export function SiguienteExamen({ ok, ultima, onClick, texto, ancho = COLUMNA }) {
  const { tr } = useLang()
  const btn = useRef(null)
  const hueco = useHuecoAlLado()
  const seguir = useTeclaSeguir(btn, true, onClick)
  const boton = (
    <button ref={btn} type="button" onClick={seguir} className="w-full py-3 rounded-xl bg-[#EDAE49] text-black font-black hover:bg-amber-300 transition-colors">
      {texto ?? (ultima ? tr({ es: 'Ver resultados →', en: 'See results →', ca: 'Veure resultats →' }) : tr({ es: 'Siguiente →', en: 'Next →', ca: 'Següent →' }))}
    </button>
  )
  // Pegado abajo: aunque la corrección no quepa, se puede seguir sin bajar
  if (!hueco) return <div className="w-full px-1 mt-3 sticky bottom-3 z-10" style={{ maxWidth: ancho }}>{boton}</div>
  return createPortal(
    <div className={`rounded-2xl border p-3 text-center ${ok ? 'bg-[#10241f] border-green-500/40' : 'bg-[#141b2e] border-white/10'}`}>
      {ok !== undefined && (
        <p role="status" className={`font-black text-lg leading-tight mb-2.5 ${ok ? 'text-green-400' : 'text-red-400'}`}>
          {ok ? `✓ ${tr({ es: '¡Bien!', en: 'Well done!', ca: 'Molt bé!' })}` : `✗ ${tr({ es: 'Esta no', en: 'Not this one', ca: 'Aquesta no' })}`}
        </p>
      )}
      {boton}
    </div>, hueco)
}
