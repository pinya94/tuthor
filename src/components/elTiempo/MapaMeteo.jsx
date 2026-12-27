// Mapa del tiempo de El Tiempo 2.0: provincias reales de España (las del
// Puzle de Mapas, cargadas al abrir el juego), Portugal, Francia y el norte de
// África de contexto, el mar y las ciudades. Las capas (radar, isobaras,
// símbolos…) van como hijos, en las mismas coordenadas (lib/meteo.js).
import { useEffect, useState } from 'react'
import { useLang } from '../../context/LangContext'
import { VIEWBOX, VISTA, CIUDADES, proyecta, PROVINCIAS_FUERA, enIdioma } from '../../lib/meteo'

let cargando = null
export function useProvincias() {
  const [prov, setProv] = useState(null)
  useEffect(() => {
    let vivo = true
    cargando ??= import('../../data/puzleMapa/provincias.js').then(m => m.default.filter(p => !PROVINCIAS_FUERA.has(p.id)))
    cargando.then(p => { if (vivo) setProv(p) })
    return () => { vivo = false }
  }, [])
  return prov
}

// Países vecinos, aproximados (solo de fondo, sin datos)
const ruta = pts => pts.map(([lon, lat], i) => `${i ? 'L' : 'M'}${proyecta(lon, lat).join(' ')}`).join('') + 'Z'
const PORTUGAL = ruta([[-8.9, 41.9], [-8.1, 42.0], [-6.6, 41.9], [-6.9, 41.0], [-7.0, 40.2], [-7.3, 39.6], [-7.0, 38.9], [-7.2, 38.2], [-7.4, 37.2], [-8.0, 37.0], [-8.9, 37.0], [-8.8, 38.0], [-9.4, 38.7], [-9.0, 39.5], [-8.8, 40.2], [-8.7, 41.2]])
const FRANCIA = ruta([[-1.78, 43.37], [-1.45, 44.6], [-1.2, 46.2], [-2.3, 47.2], [-4.8, 47.9], [-3.0, 48.9], [0, 49.6], [4, 49.6], [7.6, 48.0], [7.5, 43.8], [6.2, 43.1], [4.8, 43.4], [3.2, 43.0], [3.17, 42.43], [1.72, 42.5], [0.66, 42.84], [-0.73, 42.9], [-1.4, 43.1]])
const AFRICA = ruta([[-11, 28], [-9.8, 30.5], [-9.6, 32.5], [-6.8, 34.2], [-5.9, 35.8], [-5.3, 35.9], [-4.4, 35.2], [-2.2, 35.1], [-1.2, 35.3], [1.0, 36.6], [3.5, 36.8], [8.6, 36.9], [10, 33], [2, 30]])

export function Ciudad({ id, rotulo = true, activa = false, marca = null, onClick, dx = 0 }) {
  const { lang } = useLang()
  const c = CIUDADES.find(x => x.id === id)
  if (!c) return null
  const [x, y] = c.xy, nombre = enIdioma(c.nombre, lang)
  return (
    <g onClick={onClick} style={onClick ? { cursor: 'pointer' } : undefined} role={onClick ? 'button' : undefined} aria-label={onClick ? nombre : undefined}>
      {onClick && <circle cx={x} cy={y} r="30" fill="transparent" />}
      <circle cx={x} cy={y} r={activa ? 9 : 6} fill={marca ?? (activa ? '#FBBF24' : '#F8FAFC')} stroke="#0B1220" strokeWidth="2" />
      {rotulo && <text x={x + 11 + dx} y={y + 7} fontSize="21" fontWeight="800" fill="#F8FAFC" stroke="#0B1220" strokeWidth="3.5" paintOrder="stroke" pointerEvents="none">{nombre}</text>}
    </g>
  )
}

export default function MapaMeteo({ children, className = '', onPointerDown, onPointerMove, onPointerUp, svgRef, provincias: pintar = null, onProvincia }) {
  const prov = useProvincias()
  return (
    <svg ref={svgRef} viewBox={VIEWBOX} className={`w-full lg:max-w-[400px] mx-auto h-auto block select-none touch-none rounded-2xl ${className}`}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
      <defs>
        <linearGradient id="meteo-mar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0E2A47" /><stop offset="1" stopColor="#0A1F36" />
        </linearGradient>
      </defs>
      <rect x={VISTA.x} y={VISTA.y} width={VISTA.w} height={VISTA.h} fill="url(#meteo-mar)" />
      <path d={FRANCIA} fill="#22332C" />
      <path d={AFRICA} fill="#2B2E25" />
      <path d={PORTUGAL} fill="#22332C" stroke="#3E5A4D" strokeWidth="1" />
      {prov
        ? prov.map(p => {
          const color = pintar?.[p.id]
          return (
            <path key={p.id} d={p.d} fill={color ?? '#2E4A3D'} stroke={color ? '#0B1220' : '#466B59'} strokeWidth={color ? 1.6 : 0.8}
              onClick={onProvincia && pintar && p.id in pintar ? () => onProvincia(p.id) : undefined}
              style={onProvincia && pintar && p.id in pintar ? { cursor: 'pointer' } : undefined} />
          )
        })
        : <text x={VISTA.x + VISTA.w / 2} y={VISTA.y + VISTA.h / 2} textAnchor="middle" fill="#94A3B8" fontSize="18">…</text>}
      {children}
    </svg>
  )
}
