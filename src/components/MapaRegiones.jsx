import { useEffect, useState } from 'react'
import { SIN_MAPA } from '../lib/atlas'

// Un mapa dividido en regiones con una destacada. Los dibujos son los del Puzle
// de Mapas (data/puzleMapa) y se bajan al verlo.
const MAPAS = {
  comunidades: { caja: '0 0 800 600', cargar: () => import('../data/puzleMapa/comunidades.js') },
  'estados-unidos': { caja: '0 0 975 610', cargar: () => import('../data/puzleMapa/estados-unidos.js') },
}

//   mapa      clave de MAPAS
//   destaca   pieza => true en la que se pregunta
export default function MapaRegiones({ mapa, destaca }) {
  const { caja, cargar } = MAPAS[mapa]
  const [datos, setDatos] = useState(null)
  useEffect(() => {
    if (SIN_MAPA) return
    let vivo = true
    cargar().then(m => { if (vivo) setDatos(m) })
    return () => { vivo = false }
  }, [cargar])

  const canarias = datos?.RECUADRO_CANARIAS
  // La destacada, la última: que las vecinas no le tapen el borde
  const piezas = [...(datos?.default ?? [])].sort((a, b) => destaca(a) - destaca(b))
  return (
    <svg viewBox={caja} className="w-full h-auto block" aria-hidden="true">
      {piezas.map(p => (
        <path key={p.id} d={p.d} fill={destaca(p) ? '#EDAE49' : '#1e3a4a'} stroke="#0d1117" strokeWidth="1.1" strokeLinejoin="round" />
      ))}
      {canarias && (
        <rect x={canarias[0][0]} y={canarias[0][1]} width={canarias[1][0] - canarias[0][0]} height={canarias[1][1] - canarias[0][1]}
          rx="6" fill="none" stroke="#94A3B8" strokeOpacity=".5" strokeWidth="1.5" />
      )}
    </svg>
  )
}
