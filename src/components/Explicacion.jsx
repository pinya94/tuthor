// El porqué de la respuesta, al corregir. En los exámenes sale siempre (su
// portada lo promete); en los juegos, al fallar, con el reloj parado.
export default function Explicacion({ children, className = 'mb-3' }) {
  return <p className={`${className} text-white/75 text-sm rounded-xl px-3 py-2.5 bg-white/5 border border-white/10`}>💡 {children}</p>
}
