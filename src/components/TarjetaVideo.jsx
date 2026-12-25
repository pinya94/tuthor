// Enlace a un vídeo que ayuda con el tema (se abre aparte: nada de YouTube se
// carga dentro de la web, así no hay cookies suyas).
export default function TarjetaVideo({ href, titulo, desc }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#141b2e] p-4 transition-colors hover:border-amber-500/40 group">
      <span className="text-2xl shrink-0" aria-hidden="true">🎬</span>
      <div className="flex-1 min-w-0">
        <p className="font-bold text-white group-hover:text-amber-300 transition-colors">{titulo}</p>
        <p className="text-white/50 text-sm leading-snug">{desc}</p>
      </div>
      <span className="text-amber-400 font-black shrink-0" aria-hidden="true">→</span>
    </a>
  )
}
