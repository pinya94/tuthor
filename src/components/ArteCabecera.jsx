// El dibujo junto al título de una página de estudio, sacado de su ruta: el
// mismo de su tarjeta en la portada de la materia. Antes era un emoji suelto;
// solo queda para los temas que aún no tienen dibujo ni juego.
import { createElement } from 'react'
import { useLocation } from 'react-router-dom'
import { juegoDePagina } from '../lib/descubre'
import { ARTE_JUEGOS, slugDeRuta } from './arte'
import { ARTE_TEMAS } from './arte/temas'

// Temas cuya URL no se llama como su dibujo
const OTRO_NOMBRE = {
  'ortografia/b-y-v': 'ortografia/bv', 'ortografia/g-y-j': 'ortografia/gj', 'ortografia/h-ll-y-c-z': 'ortografia/letras',
  'literatura/figuras-literarias': 'lengua/figuras', 'literatura/generos-literarios': 'lengua/literatura',
  'literatura/tipos-de-texto': 'lengua/textos', 'literatura/la-descripcion': 'lengua/textos', 'literatura/texto-argumentativo': 'lengua/textos',
  'geografia/continentes-y-oceanos': 'geografia/continentes-oceanos', 'geografia/provincias-de-espana': 'geografia/espana',
  'geografia/relieve-de-espana': 'geografia/fisica', 'geografia/clima-de-espana': 'geologia/atmosfera-clima', 'geografia/ciclo-del-agua': 'geologia/atmosfera-clima',
}

// Temas sin dibujo propio que enseñan el de su juego
const DEL_JUEGO = { 'quimica/reacciones-quimicas': 'balanza-ecuaciones', 'biologia/los-sentidos': 'ojo-y-oido' }

export function arteDePagina(pathname) {
  const ruta = pathname.replace(/^\/(en|ca)(?=\/)/, '').replace(/\/$/, '')
  const clave = ruta.split('/').slice(-2).join('/').replace(/^grammar\//, 'ingles/')
  return ARTE_TEMAS[OTRO_NOMBRE[clave] ?? clave] ?? ARTE_JUEGOS[DEL_JUEGO[clave]] ?? ARTE_JUEGOS[slugDeRuta(juegoDePagina(ruta)?.ruta)]
    ?? (ruta.includes('/ingles/grammar/') ? ARTE_TEMAS['lengua/gramatica'] : null)
}

export default function ArteCabecera({ emoji }) {
  const { pathname } = useLocation()
  const arte = arteDePagina(pathname)
  if (!arte) return <span className="text-5xl" aria-hidden="true">{emoji}</span>
  return (
    <div style={{ '--r-escena': 0 }} className="w-20 sm:w-36 aspect-video shrink-0 rounded-xl overflow-hidden bg-[#141b2e] border border-white/[0.08]">
      {createElement(arte, { className: 'w-full h-full' })}
    </div>
  )
}
