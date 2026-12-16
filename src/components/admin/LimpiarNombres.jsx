// /admin → borra de los rankings públicos los nombres y fotos reales guardados
// antes de dic-2026 y deja solo el nombre de pila (api/limpiar-nombres.js). Se usa una vez tras publicar.
import { useState } from 'react'
import { auth } from '../../lib/firebase'

export default function LimpiarNombres() {
  const [estado, setEstado] = useState('')
  const [ocupado, setOcupado] = useState(false)
  async function limpiar() {
    if (!window.confirm('Se borrarán de los rankings los apellidos y las fotos, y no se pueden recuperar. Los puntos no cambian. ¿Seguir?')) return
    setOcupado(true); setEstado('Limpiando…')
    try {
      let total = 0, desde = null
      do {
        const r = await fetch('/api/limpiar-nombres', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${await auth.currentUser.getIdToken()}` },
          body: JSON.stringify({ desde }),
        })
        const d = await r.json()
        if (!r.ok) throw new Error(d.error ?? r.status)
        total += d.cambiados; desde = d.sigue
        setEstado(`Limpiando… ${total} filas`)
      } while (desde)
      setEstado(total ? `Hecho: ${total} filas recortadas.` : 'No queda ningún apellido ni foto en los rankings.')
    } catch (e) { setEstado(`No se ha podido terminar (${e.message}). Puedes volver a pulsar.`) }
    setOcupado(false)
  }
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
      <h2 className="text-white font-bold mb-1">🧹 Apellidos y fotos en los rankings</h2>
      <p className="text-white/60 text-xs mb-3">Los rankings ya solo enseñan el nombre de pila. Este botón borra además los apellidos y fotos que siguen guardados de antes.</p>
      <button type="button" disabled={ocupado} onClick={limpiar} className="rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 px-4 py-2 text-sm font-bold text-white">Borrar apellidos y fotos</button>
      {estado && <p className="text-white/80 text-sm mt-3">{estado}</p>}
    </div>
  )
}
