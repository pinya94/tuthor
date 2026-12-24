// El texto de un enlace de vuelta, con el nombre del sitio al que lleva. Solo
// queda «Volver» a secas si la ruta no es de ningún juego, tema ni materia.
import { useLang } from '../context/LangContext'
import { nombreDeRuta } from '../lib/descubre'

export default function DondeVuelve({ to }) {
  const { tr, lang } = useLang()
  return <>← {nombreDeRuta(to, lang) ?? tr({ es: 'Volver', en: 'Back', ca: 'Tornar' })}</>
}
