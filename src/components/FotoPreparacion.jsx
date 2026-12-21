// Una foto de microscopio con su zona rodeada. El fichero no se toca nunca: el
// recorte, la luz y la marca se ponen al pintarla (ver PROCEDENCIA.md).
import { encuadre } from '../lib/preparaciones'

export default function FotoPreparacion({ preparacion, zona }) {
  const { c, razon, cx, cy, r } = encuadre(preparacion, zona)
  return (
    <div className="relative w-full mx-auto rounded-2xl overflow-hidden border border-white/10 mb-3 bg-black"
      style={{ aspectRatio: razon, maxWidth: `min(420px, calc((100dvh - 25rem) * ${razon.toFixed(3)}))` }}>
      <img src={preparacion.foto} alt="" className="absolute max-w-none"
        style={{ width: `${10000 / c.w}%`, height: `${10000 / c.h}%`, left: `${-c.x / c.w * 100}%`, top: `${-c.y / c.h * 100}%`, filter: preparacion.filtro }} />
      {/* Se coloca por el centro (translate) porque el tamaño va en % del
          ancho y `top` en % del alto: restar el radio mezclaría las dos. */}
      <span className="absolute rounded-full border-[3px] border-cyan-300 shadow-[0_0_0_2px_rgba(0,0,0,0.6),0_0_0_9999px_rgba(0,0,0,0.25)] aspect-square pointer-events-none"
        style={{ left: `${cx}%`, top: `${cy}%`, width: `${r * 2}%`, transform: 'translate(-50%, -50%)' }} />
    </div>
  )
}
