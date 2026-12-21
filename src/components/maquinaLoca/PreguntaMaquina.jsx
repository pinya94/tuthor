// Una ronda de La Máquina Loca: la orden (en el idioma que se aprende) y la máquina. Lleva la
// cuenta de lo que se toca y responde en cuanto se acierta todo o se toca
// algo que no era. La usan el juego, el examen y el directo de clase.
import { useState } from 'react'
import { useLang } from '../../context/LangContext'
import Maquina from './Maquina'
import { estado } from '../../lib/maquinaLoca'

export default function PreguntaMaquina({ ronda, revelado, onResponder, guia = false }) {
  const { tr } = useLang()
  const { maquina, orden } = ronda
  const palanca0 = maquina.piezas.find(p => p.tipo === 'palanca')?.pos
  const [hechas, setHechas] = useState([])
  const [palanca, setPalanca] = useState(palanca0)
  const [giros, setGiros] = useState(0)
  const [cerrada, setCerrada] = useState(false)

  const accion = a => {
    if (revelado || cerrada) return
    if (a.act === 'pull') setPalanca(p => (p === 'up' ? 'down' : 'up'))
    if (a.act === 'turn') setGiros(g => g + 1)
    const nuevas = [...hechas, a]
    setHechas(nuevas)
    const e = estado(orden.pasos, nuevas)
    if (e !== 'sigue') { setCerrada(true); onResponder(nuevas) }
  }

  // Al corregir: numeradas las piezas que había que tocar y, en azul, lo que
  // había que mirar (la luz, la pantalla…).
  const resaltar = {}
  if (revelado) {
    ;(orden.mira ?? []).forEach(id => { resaltar[id] = 'mira' })
    // Lo que se tocó mal, en rojo (si no era también una de las buenas)
    const ultima = hechas[hechas.length - 1]
    if (ultima && estado(orden.pasos, hechas) === 'mal' && !orden.ids.includes(ultima.id)) resaltar[ultima.id] = 'mal'
    orden.ids.forEach((id, i) => { resaltar[id] = orden.ids.length > 1 ? i + 1 : 'ok' })
  }
  const veces = orden.pasos.length > 1 && new Set(orden.pasos.map(p => p.id)).size === 1
  const guiaId = guia && !revelado && hechas.length === 0 ? orden.pasos[0].id : null

  return (
    <div className="w-full">
      <div className="rounded-2xl bg-[#141b2e] border border-white/[0.08] px-4 py-3 mb-2">
        <p className="text-white text-[17px] sm:text-lg font-bold leading-snug text-center" lang={ronda.idioma ?? 'en'}>{orden.texto}</p>
      </div>
      <p className={`text-center text-xs mb-2 min-h-4 ${guiaId != null ? 'text-amber-300 font-semibold' : 'text-white/40'}`}>
        {guiaId != null
          ? tr({ es: 'Lee la orden y hazla en la máquina: empieza por lo que brilla', en: 'Read the order and do it on the machine: start with what is glowing', ca: 'Llegeix l’ordre i fes-la a la màquina: comença pel que brilla' })
          : revelado
            ? (veces ? tr({ es: `Había que tocarlo ${orden.pasos.length} veces`, en: `It had to be done ${orden.pasos.length} times`, ca: `Calia tocar-ho ${orden.pasos.length} vegades` }) : '\u00a0')
            : hechas.length > 0 ? tr({ es: 'Sigue…', en: 'Keep going…', ca: 'Continua…' }) : '\u00a0'}
      </p>
      <div className="max-w-[340px] mx-auto">
        <Maquina maquina={maquina} estado={{ palanca, giros }} onAccion={accion} resaltar={resaltar} guia={guiaId} disabled={revelado || cerrada} />
      </div>
    </div>
  )
}
