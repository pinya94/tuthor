import { useState } from 'react'
import { useLang } from '../context/LangContext'
import { enlazaEnSuIdioma } from '../lib/compartir'
import { Enlace } from './Iconos'

export default function ShareButton({ text }) {
  const { tr, localPath } = useLang()
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState(() => enlazaEnSuIdioma(text, localPath))
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try { await navigator.clipboard.writeText(value) } catch { return }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const copyLabel = copied
    ? tr({ es: '✓ ¡Copiado!', en: '✓ Copied!', ca: '✓ Copiat!' })
    : tr({ es: 'Copiar', en: 'Copy', ca: 'Copia' })

  return (
    <div className="w-full">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-center gap-2 bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-white/70 hover:text-white font-semibold py-3 rounded-xl transition-all text-sm"
      >
        <Enlace className="w-4 h-4" />
        {tr({ es: 'Compartir resultado', en: 'Share result', ca: 'Compartir resultat' })}
      </button>
      {open && (
        <div className="mt-2 space-y-2">
          <textarea
            value={value}
            onChange={e => setValue(e.target.value)}
            rows={3}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white/80 text-sm resize-none focus:outline-none focus:border-violet-500/50"
          />
          <button
            onClick={handleCopy}
            className="w-full bg-violet-600 hover:bg-violet-500 text-white font-bold py-2.5 rounded-lg text-sm transition-colors"
          >
            {copyLabel}
          </button>
        </div>
      )}
    </div>
  )
}
