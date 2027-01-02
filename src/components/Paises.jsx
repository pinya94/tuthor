// Los países de un mapa, dentro de <ComposableMap>. En vez de <Geographies> de
// react-simple-maps, que lee y proyecta el fichero entero cada vez que se monta:
// aquí, una vez (lib/mapaPaises.js).
//   mapa      MUNDO o MUNDO_DETALLE (lib/atlas); al compilar es null y no se pinta
//   recorta   dibuja solo lo que cae en el encuadre: mapas fijos de un trozo del
//             mundo. Con <ZoomableGroup>, no: faltarían países al moverse
//   children  ({ geographies }) => …, con <Geography> como siempre
import { useEffect, useState } from 'react'
import { useMapContext } from 'react-simple-maps'
import { dibujaPaises, leePaises, paisesLeidos } from '../lib/mapaPaises'

export default function Paises({ mapa, recorta = false, children }) {
  const contexto = useMapContext()
  const [, setLeido] = useState(null)
  useEffect(() => {
    if (!mapa || paisesLeidos(mapa)) return
    let vivo = true
    leePaises(mapa).then(() => { if (vivo) setLeido(mapa) })
    return () => { vivo = false }
  }, [mapa])
  if (!mapa || !paisesLeidos(mapa)) return null
  return <g>{children({ geographies: dibujaPaises(mapa, contexto, recorta) })}</g>
}
