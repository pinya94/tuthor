// Piezas de pantalla del ritmo de partida (ver lib/ritmoPartida.js y
// lib/useRitmoPartida.js):
//   <HudPartida>        nivel (se puede cambiar EN la partida, con confirmación),
//                       puntos, racha, reloj y «Terminar partida». Sin `niveles`,
//                       enseña `titulo` en su sitio
//   <PanelRespuesta>    tras responder: acierto breve, o fallo con el reloj
//                       parado y «Seguir» (Enter/Espacio)
//   <LineasCorreccion>  una línea por pieza con ✓/✗ (no solo color) y el
//                       «¿Por qué?» desplegable
import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { useLang } from '../context/LangContext'
import { Corazon, Racha } from './Iconos'
import SelectorNivel from './SelectorNivel'
import BotonPantalla from './BotonPantalla'
import { TXT } from '../lib/ritmoPartida'
import { useAjustePantalla } from '../lib/useAjustePantalla'
import { marcarSalida } from '../lib/analytics'

// Con el marcador al lado, enfrente (a la derecha del juego) queda un hueco del
// mismo ancho: ahí sale PanelRespuesta, y así responder no empuja nada.
let huecoRespuesta = null
const pendientes = new Set()
const ponHueco = e => { if (e !== huecoRespuesta) { huecoRespuesta = e; pendientes.forEach(f => f()) } }
const suscribe = f => { pendientes.add(f); return () => pendientes.delete(f) }
const useHuecoRespuesta = () => useSyncExternalStore(suscribe, () => huecoRespuesta, () => null)

function RelojAnillo({ restante, total, pausa, grande }) {
  const { tr } = useLang()
  const color = restante > total * 0.66 ? '#22c55e' : restante > total * 0.28 ? '#f59e0b' : '#ef4444'
  const vuelta = 2 * Math.PI * 24
  const pct = Math.max(0, Math.min(1, restante / total))
  return (
    <div className={`relative shrink-0 ${grande ? 'w-20 h-20' : 'w-12 h-12'}`} role="timer" aria-label={tr({ es: `${restante} segundos`, en: `${restante} seconds`, ca: `${restante} segons` })}>
      <svg className="absolute inset-0" viewBox="0 0 56 56" aria-hidden="true">
        <circle cx="28" cy="28" r="24" fill="none" stroke="#ffffff15" strokeWidth="4" />
        <circle cx="28" cy="28" r="24" fill="none" stroke={color} strokeWidth="4"
          strokeDasharray={vuelta} strokeDashoffset={vuelta * (1 - pct)}
          strokeLinecap="round" style={{ transform: 'rotate(-90deg)', transformOrigin: 'center', transition: 'stroke-dashoffset .25s linear' }} />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className={`font-black tabular-nums ${grande ? 'text-2xl' : 'text-sm'}`} style={{ color }}>{pausa ? '⏸' : restante}</span>
      </div>
    </div>
  )
}

// Las vidas, para el `extra` del marcador
export function Vidas({ quedan, de }) {
  const { tr } = useLang()
  const muchas = de > 5
  return (
    <span className="flex items-center gap-0.5" role="img" aria-label={tr({ es: `Vidas: ${quedan} de ${de}`, en: `Lives: ${quedan} of ${de}`, ca: `Vides: ${quedan} de ${de}` })}>
      {Array.from({ length: muchas ? 1 : de }, (_, i) => <Corazon key={i} className={`w-5 h-5 ${i < quedan ? '' : 'opacity-20 grayscale'}`} />)}
      {muchas && <span className="text-white text-sm font-black tabular-nums">{quedan}</span>}
    </span>
  )
}

// Va de hija directa de la pantalla de la partida: la ajusta al alto de la
// ventana (lib/useAjustePantalla.js) y, si a los lados hay sitio, se pone a la
// izquierda del juego para no quitarle alto.
//   unidad   lo que se cuenta, si no son puntos (ya traducido); con `cifra`, lo
//            que se enseña en su lugar («3/8»)
//   reloj    en vez de la cuenta atrás: tiempo que se suma, o por dónde se va
//            («3/10», con su `icono`) si se juega sin prisa
//   extra    algo más al lado de los puntos (vidas, comodines…)
//   ajuste   false: el juego ya se coloca solo (Rayos X)
export function HudPartida({ titulo, niveles, nivel, onCambiarNivel, puntos, racha = 0, restante, total, onTerminar, fase, unidad, cifra = puntos, reloj, icono = '⏱️', extra, ajuste = true }) {
  const { tr } = useLang()
  const pausa = fase === 'fallo' || fase === 'acierto'
  const { ref, lado } = useAjustePantalla({ activo: ajuste, puedeLado: true, corrigiendo: pausa, nivel })
  const cuenta = unidad ?? tr({ es: 'puntos', en: 'points', ca: 'punts' })
  const llamas = racha >= 2 && <span className="flex items-center gap-0.5 text-orange-400 text-sm font-black"><Racha className="w-4 h-4" />{racha}</span>
  const marcador = lado
    ? (
      <p className="flex flex-wrap items-baseline justify-center gap-x-1.5 leading-7 text-white/60 text-xs font-bold">
        <span className="text-white font-black text-2xl tabular-nums">{cifra}</span>{cuenta}{llamas}{extra}
      </p>
    )
    : <p className="text-white font-bold text-lg leading-7 flex items-center gap-2 whitespace-nowrap">{cifra} {cuenta}{llamas}{extra}</p>
  const tiempo = reloj !== undefined
    ? <span className={`font-black text-white/75 tabular-nums whitespace-nowrap ${lado ? 'text-2xl' : 'text-sm sm:text-base'}`}>{icono} {reloj}</span>
    : total > 0 && <RelojAnillo restante={restante} total={total} pausa={pausa} grande={lado} />
  const rotulo = titulo && <p className={`text-white/40 text-xs uppercase tracking-widest ${lado ? 'text-center' : ''}`}>{titulo}</p>
  const terminar = onTerminar && (
    <button type="button" onClick={() => { marcarSalida(); onTerminar() }} className={`text-[11px] leading-tight font-bold text-white/45 hover:text-white underline underline-offset-2 ${lado ? '' : 'max-w-16 text-center'}`}>
      {tr(TXT.terminarPartida)}
    </button>
  )
  if (lado) {
    return (
      <>
      <div ref={ponHueco} className="absolute bottom-4 w-44 z-10" style={{ left: 'calc(50% + var(--juego) / 2 + 28px)' }} />
      <div ref={ref} className="absolute top-4 w-44 rounded-2xl bg-[#141b2e] border border-white/10 px-3 pt-4 pb-2.5 flex flex-col items-center gap-2.5"
        style={{ right: 'calc(50% + var(--juego) / 2 + 28px)' }}>
        {tiempo}
        {rotulo}
        {niveles
          ? <SelectorNivel vertical puntos={puntos} niveles={niveles} nivel={nivel} onCambiar={onCambiarNivel} racha={racha}>{marcador}</SelectorNivel>
          : marcador}
        {terminar}
        <BotonPantalla conTexto />
      </div>
      </>
    )
  }
  return (
    <div ref={ref} className="w-full max-w-[480px] mb-2 px-1 flex items-center justify-between gap-2">
      {niveles
        ? <SelectorNivel puntos={puntos} niveles={niveles} nivel={nivel} onCambiar={onCambiarNivel} racha={racha}>{marcador}</SelectorNivel>
        : <div className="min-w-0">{rotulo}{marcador}</div>}
      <div className="flex items-center gap-2 shrink-0">
        <BotonPantalla />
        {terminar}
        {tiempo}
      </div>
    </div>
  )
}

const GUARDA_MS = 350

// fase: 'acierto' | 'fallo'. delta: segundos que cambió el reloj.
// `compacto`: solo el botón «Seguir», para ponerlo al lado de la corrección en
// pantallas donde la lámina no puede moverse (Rayos X).
// `conBoton`: también al acertar sale «Seguir», para juegos con una explicación
// larga (se ponen con un revelarOkMs alto y quien ya la ha leído sigue antes).
export function PanelRespuesta({ compacto = false, conBoton = false, fase, delta, puntos = 10, racha = 0, onSeguir, textoAcierto }) {
  const { tr } = useLang()
  const btn = useRef(null)
  const hueco = useHuecoRespuesta()
  // El mismo Enter/Espacio que cierra la ronda (p. ej. sentar el último
  // instrumento con el teclado) no debe «pulsar» también Seguir y saltarse la
  // corrección: durante los primeros GUARDA_MS no se hace caso.
  const listoEn = useRef(0)
  const seguir = useCallback(() => { if (performance.now() >= listoEn.current) onSeguir() }, [onSeguir])
  useEffect(() => {
    if (fase !== 'fallo') return
    listoEn.current = performance.now() + GUARDA_MS
    btn.current?.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' })
    const foco = setTimeout(() => btn.current?.focus({ preventScroll: true }), GUARDA_MS)
    // Enter/Espacio aunque el foco esté en otro sitio (si está en el botón,
    // ya lo pulsa el propio navegador).
    const k = e => {
      if (e.key !== 'Enter' && e.key !== ' ') return
      if (e.target === btn.current) return
      const t = e.target?.tagName
      if (t === 'INPUT' || t === 'TEXTAREA' || t === 'SUMMARY' || (t === 'BUTTON' && !e.target.disabled)) return
      e.preventDefault()
      seguir()
    }
    window.addEventListener('keydown', k)
    return () => { clearTimeout(foco); window.removeEventListener('keydown', k) }
  }, [fase, seguir])
  if (compacto) {
    return fase !== 'fallo' ? null : (
      <button ref={btn} type="button" onClick={seguir}
        className="shrink-0 px-4 py-3 rounded-2xl bg-[#EDAE49] text-black font-black text-sm hover:bg-amber-300 transition-colors">
        {tr(TXT.seguir)} →
      </button>
    )
  }
  const bien = textoAcierto ?? tr({ es: '¡Bien!', en: 'Well done!', ca: 'Molt bé!' })
  const premio = `+${puntos}${delta > 0 ? ` · +${delta} s` : ''}${racha >= 2 ? ` · 🔥 ${racha}` : ''}`
  if (hueco && (fase === 'acierto' || fase === 'fallo')) {
    const ok = fase === 'acierto'
    return createPortal(
      <div className={`rounded-2xl border p-3 text-center ${ok ? 'bg-[#10241f] border-green-500/40' : 'bg-[#141b2e] border-white/10'}`}>
        {ok
          ? <p role="status" className="text-green-400 font-black text-lg leading-tight">✓ {bien}<span className="block text-sm mt-0.5">{premio}</span></p>
          : (
            <p className="text-xs text-white/55">
              {delta < 0 && <span className="block text-red-400 font-black text-xl leading-tight mb-0.5">{delta} s</span>}
              ⏸ {tr(TXT.relojParado)}
            </p>
          )}
        {(!ok || conBoton) && (
          <button ref={btn} type="button" onClick={ok ? onSeguir : seguir}
            className={`w-full mt-2.5 py-3 rounded-xl font-black text-base transition-colors ${ok ? 'bg-white/10 border border-white/15 text-white hover:bg-white/15' : 'bg-[#EDAE49] text-black hover:bg-amber-300'}`}>
            {tr(TXT.seguir)} →
          </button>
        )}
      </div>, hueco)
  }
  if (fase === 'acierto') {
    const linea = (
      <p role="status" className="text-center text-sm font-black mt-2 text-green-400">
        ✓ {bien} · {premio}
      </p>
    )
    return !conBoton ? linea : (
      <>
        {linea}
        <button type="button" onClick={onSeguir}
          className="w-full mt-2 py-3 rounded-2xl bg-white/10 border border-white/15 text-white font-black text-base hover:bg-white/15 transition-colors">
          {tr(TXT.seguir)} →
        </button>
      </>
    )
  }
  if (fase !== 'fallo') return null
  return (
    <div className="mt-3 flex items-center gap-3">
      <p className="w-[38%] shrink-0 text-center text-xs text-white/45 leading-tight">
        {delta < 0 && <b className="text-red-400">{delta} s · </b>}⏸ {tr(TXT.relojParado)}
      </p>
      <button ref={btn} type="button" onClick={seguir}
        className="flex-1 py-3 rounded-2xl bg-[#EDAE49] text-black font-black text-base hover:bg-amber-300 transition-colors">
        {tr(TXT.seguir)} →
      </button>
    </div>
  )
}

// lineas: [{ ok, texto }]. porQue: texto del desplegable. Si todo está bien
// no sale nada (la confirmación breve ya lo dice y se pasa sola).
export function LineasCorreccion({ lineas, porQue, abierto = false }) {
  const { tr } = useLang()
  const fallos = lineas.filter(x => !x.ok).length
  return (
    <div className="mt-3">
      {fallos > 0 && (
        <ul className="space-y-1 rounded-xl px-3 py-2 bg-white/5 border border-white/10">
          {lineas.map((x, i) => (
            <li key={i} className={`text-sm leading-snug flex gap-1.5 ${x.ok ? 'text-white/60' : 'text-white'}`}>
              <span aria-hidden="true" className={`font-black ${x.ok ? 'text-green-400' : 'text-red-400'}`}>{x.ok ? '✓' : '✗'}</span>
              <span><span className="sr-only">{x.ok ? tr({ es: 'Bien: ', en: 'Right: ', ca: 'Bé: ' }) : tr({ es: 'Mal: ', en: 'Wrong: ', ca: 'Malament: ' })}</span>{x.texto}</span>
            </li>
          ))}
        </ul>
      )}
      {porQue && fallos > 0 && (
        <details className="mt-2 rounded-xl bg-white/[0.03] border border-white/10 px-3 py-2 text-sm text-white/75" open={abierto}>
          <summary className="cursor-pointer font-bold text-white/80 select-none">{tr(TXT.porQue)}</summary>
          <p className="mt-1.5 leading-snug">{porQue}</p>
        </details>
      )}
    </div>
  )
}
