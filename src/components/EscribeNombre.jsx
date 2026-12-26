// Casilla para escribir un nombre, con sugerencias: países, comunidades, estados
// o elementos. Se elige tocando, con las flechas o con Enter. Para vaciarla en
// cada intento, darle otra `key`.
//   nombres   los que se sugieren (en el idioma de la página)
//   onEnviar  (texto) lo elegido o lo que haya escrito
import { useEffect, useId, useMemo, useRef, useState } from 'react'

// Sin tildes ni mayúsculas, y con el apóstrofo del teclado (Costa d'Ivori)
export const llano = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, '\'').toLowerCase().trim()

export default function EscribeNombre({ nombres, onEnviar, placeholder }) {
  const id = useId()
  const casilla = useRef(null)
  const [texto, setTexto] = useState('')
  const [marcada, setMarcada] = useState(-1)
  const [abierta, setAbierta] = useState(true)
  useEffect(() => { casilla.current?.focus({ preventScroll: true }) }, [])

  const salen = useMemo(() => {
    const busca = llano(texto)
    if (!busca) return []
    // Primero los que empiezan así: con «al», Alemania antes que Portugal
    const si = nombres.filter(n => llano(n).includes(busca))
    return [...si.filter(n => llano(n).startsWith(busca)), ...si.filter(n => !llano(n).startsWith(busca))].slice(0, 6)
  }, [texto, nombres])

  const tecla = e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      setMarcada(m => Math.max(0, Math.min(salen.length - 1, m + (e.key === 'ArrowDown' ? 1 : -1))))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const dado = salen[marcada] ?? (salen.length === 1 ? salen[0] : texto.trim())
      if (dado) onEnviar(dado)
    }
  }

  const lista = abierta && salen.length > 0
  return (
    <div className="relative">
      {lista && (
        <ul id={id} role="listbox" className="absolute z-50 bottom-full mb-1 w-full grid grid-cols-2 bg-[#1a1a2e] border border-white/20 rounded-xl overflow-hidden shadow-2xl">
          {salen.map((n, k) => (
            // Al apretar, no al soltar: la casilla no llega a perder el foco
            <li key={n} id={`${id}-${k}`} role="option" aria-selected={k === marcada} onMouseDown={e => { e.preventDefault(); onEnviar(n) }}
              className={`px-3.5 py-2.5 text-sm leading-tight cursor-pointer flex items-center transition-colors ${k === marcada ? 'bg-[#EDAE49]/20 text-[#EDAE49]' : 'text-white/80 hover:bg-white/10'}`}>{n}</li>
          ))}
        </ul>
      )}
      <input ref={casilla} type="text" value={texto} placeholder={placeholder} aria-label={placeholder}
        role="combobox" aria-expanded={lista} aria-controls={id} aria-autocomplete="list" aria-activedescendant={lista && marcada >= 0 ? `${id}-${marcada}` : undefined}
        autoComplete="off" autoCorrect="off" spellCheck={false}
        onChange={e => { setTexto(e.target.value); setMarcada(-1); setAbierta(true) }}
        onFocus={() => setAbierta(true)} onBlur={() => setAbierta(false)} onKeyDown={tecla}
        className="w-full bg-white/10 border-2 border-white/20 focus:border-[#EDAE49] rounded-xl px-4 py-2.5 text-white text-lg placeholder:text-white/35 outline-none transition-colors" />
    </div>
  )
}
