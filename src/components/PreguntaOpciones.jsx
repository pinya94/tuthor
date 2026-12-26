// Una pregunta tipo test: el enunciado, sus opciones y, al acabar, el porqué.
// La usan los exámenes (ExamenMC) y los retos de clase (reto/PreguntaTest).
//   emoji        o `dibujo`, si es parte de la pregunta (nodo)
//   columnas     clases de la rejilla, si no son dos columnas
//   buena        índice de la correcta, cuando ya se enseña (si no, null)
//   malas        índices de las que ha probado y no eran
//   aviso        lo que dice debajo mientras se contesta. Ahí mismo sale luego
//                la explicación: así responder no mueve las opciones de sitio
export default function PreguntaOpciones({ emoji, dibujo, pregunta, opciones, buena = null, malas = [], bloqueada = false, onElegir, aviso, explicacion, columnas = 'grid-cols-2' }) {
  return (
    <>
      <div className="rounded-2xl bg-[#141b2e] border border-white/[0.08] px-4 py-3.5 sm:px-5 sm:py-4 mb-3 flex items-center gap-3.5 sm:gap-4 min-h-[5.5rem]">
        {dibujo}
        {emoji && <span className="shrink-0 text-[2.6rem] sm:text-5xl leading-none" aria-hidden="true">{emoji}</span>}
        <div className="text-white font-bold text-lg leading-snug">{pregunta}</div>
      </div>
      <div className={`grid ${columnas} gap-2.5`}>
        {opciones.map((op, i) => {
          const mala = malas.includes(i)
          const color = i === buena ? 'bg-green-500/20 border-green-400 text-green-300'
            : mala ? 'bg-red-500/15 border-red-400/70 text-red-300'
            : buena !== null ? 'bg-white/5 border-white/10 text-white/40'
            : 'bg-white/10 border-white/20 text-white enabled:hover:bg-white/20 enabled:hover:border-white/40'
          return (
            <button key={i} type="button" disabled={bloqueada || mala || buena !== null} onClick={() => onElegir(i)}
              className={`min-h-[3.25rem] py-2.5 px-3 rounded-xl border-2 text-center text-sm sm:text-[15px] font-bold leading-snug transition-colors ${color}`}>
              {i === buena ? '✓ ' : mala ? '✗ ' : ''}{op}
            </button>
          )
        })}
      </div>
      {buena !== null
        ? explicacion && <p className="mt-3 rounded-xl px-3.5 py-2.5 bg-white/5 border border-white/10 text-white/80 text-sm leading-relaxed">💡 {explicacion}</p>
        : aviso && <p role="status" className={`mt-3 text-center text-sm font-bold ${malas.length ? 'text-red-300' : 'text-white/35'}`}>{aviso}</p>}
    </>
  )
}
