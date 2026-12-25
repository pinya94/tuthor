// Las guías de /info/estudiar ya no existen: cada una lleva a la página de su
// tema (data/guiasUnidas.js). Los enlaces de fuera los redirige vercel.json;
// esto es para quien llega sin pasar por el servidor.
import { Navigate, useParams } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { destinoGuia, HUB_GUIAS } from '../data/guiasUnidas'

export default function GuiaUnida() {
  const { slug } = useParams()
  const { lang, localPath } = useLang()
  return <Navigate to={localPath(destinoGuia(slug, lang) ?? HUB_GUIAS)} replace />
}
