import { useState, useEffect, useRef } from 'react'
import { useLang } from '../context/LangContext'
import { Moneda } from './Iconos'

// Badge persistente para la pantalla de resultado: la animación dura 2,6s,
// esto deja constancia fija de las monedas ganadas en la partida.
export function CoinsEarnedBadge({ coins, lang = 'es', corto = false, className = 'mt-3' }) {
  if (!coins || coins <= 0) return null
  const una = coins === 1
  const label = corto
    ? { es: una ? 'moneda' : 'monedas', en: una ? 'coin' : 'coins', ca: una ? 'moneda' : 'monedes' }
    : { es: una ? 'moneda ganada' : 'monedas ganadas', en: una ? 'coin earned' : 'coins earned', ca: una ? 'moneda guanyada' : 'monedes guanyades' }
  return (
    <p className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-300 text-sm font-bold whitespace-nowrap ${className}`}>
      <Moneda className="w-4 h-4" />
      +{coins.toLocaleString()} <span className="text-amber-300/60 font-semibold">{label[lang] ?? label.es}</span>
    </p>
  )
}

// Tapa la pantalla un momento, y un toque la quita. Lo que lleve `data-bajo-monedas`
// (la caja sorpresa y «Regístrate») se ve debajo y se pulsa a la primera: antes
// este dibujo se comía el toque y había que abrir la caja dos veces. Lo demás no,
// que tocar para quitar las monedas no puede sacar a nadie de la pantalla final.
export default function CoinsAnimation({ points, coins: explicitCoins, onDone }) {
  const { tr } = useLang()
  const coins = explicitCoins !== undefined
    ? Math.max(0, Math.round(explicitCoins))
    : Math.min(Math.floor((points || 0) / 10), 200)
  const [phase, setPhase] = useState('in') // 'in' | 'out' (se va sola) | 'quitada' (de un toque) | 'gone'
  const desde = useRef(0)

  useEffect(() => {
    if (coins <= 0) { setPhase('gone'); onDone?.(); return }
    desde.current = Date.now()
    const t1 = setTimeout(() => setPhase(p => (p === 'in' ? 'out' : p)), 2000)
    const t2 = setTimeout(() => { setPhase('gone'); onDone?.() }, 2600)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  function quita(e) {
    // Los primeros toques son los últimos de la partida, que aún iban en camino
    if (Date.now() - desde.current < 450) return
    const debajo = document.elementsFromPoint(e.clientX, e.clientY).map(x => x.closest('[data-bajo-monedas]')).find(Boolean)
    if (phase === 'in') { setPhase('quitada'); setTimeout(() => { setPhase('gone'); onDone?.() }, 500) }
    debajo?.click()
  }

  if (phase === 'gone' || coins <= 0) return null

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-500 ${phase === 'in' ? 'opacity-100' : 'opacity-0'} ${phase === 'out' ? 'pointer-events-none' : ''}`}
      style={{ background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)' }}
      onClick={quita}
    >
      <div className="text-center select-none">
        <Moneda className="w-24 h-24 mx-auto mb-4" style={{ animation: 'bounce 0.5s infinite alternate' }} />
        <p className="text-amber-400 font-black tabular-nums" style={{ fontSize: 64, lineHeight: 1 }}>+{coins.toLocaleString()}</p>
        <p className="text-amber-400/60 text-lg mt-2 font-semibold">{coins === 1 ? tr({ es: 'moneda', en: 'coin', ca: 'moneda' }) : tr({ es: 'monedas', en: 'coins', ca: 'monedes' })}</p>
      </div>
    </div>
  )
}
