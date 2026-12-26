// Casilla para escribir la respuesta y su botón de comprobar, en una línea. Para
// vaciarla en cada intento, darle otra `key`.
//   numero    solo cifras (teclado numérico en el móvil)
//   largo     cuántas letras caben
import { useState } from 'react'
import { useLang } from '../context/LangContext'

export default function CampoRespuesta({ placeholder, numero = false, largo = 50, onEnviar }) {
  const { tr } = useLang()
  const [texto, setTexto] = useState('')
  const vacio = !texto.trim()
  return (
    <form className="flex gap-2" onSubmit={e => { e.preventDefault(); if (!vacio) onEnviar(texto.trim()) }}>
      <input autoFocus type={numero ? 'number' : 'text'} inputMode={numero ? 'numeric' : undefined} step="any" value={texto} onChange={e => setTexto(e.target.value)}
        placeholder={placeholder} aria-label={placeholder} maxLength={largo} autoComplete="off" autoCorrect="off" spellCheck={false}
        className="flex-1 min-w-0 bg-white/10 border-2 border-white/20 focus:border-[#EDAE49] rounded-xl px-4 py-2.5 text-white text-lg font-bold placeholder:text-white/35 placeholder:font-normal outline-none transition-colors [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" />
      <button type="submit" disabled={vacio} className="shrink-0 px-5 rounded-xl bg-[#EDAE49] hover:bg-amber-300 disabled:opacity-30 text-black font-black transition-all">
        {tr({ es: 'Comprobar', en: 'Check', ca: 'Comprovar' })}
      </button>
    </form>
  )
}
