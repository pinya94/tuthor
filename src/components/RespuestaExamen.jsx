// La respuesta de una pregunta de escribir, ya corregida: ocupa el sitio que
// tenía la casilla, para que nada se mueva.
import { useLang } from '../context/LangContext'

//   respuesta  la buena; dato, algo más que decir de ella
export default function RespuestaExamen({ bien, respuesta, dato }) {
  const { tr } = useLang()
  return (
    <p className={`rounded-xl border-2 px-4 py-2.5 text-lg text-center font-black ${bien ? 'bg-green-500/15 border-green-500/50 text-green-300' : 'bg-red-500/15 border-red-500/50 text-red-300'}`}>
      {bien ? `✓ ${respuesta}` : `✗ ${tr({ es: 'Era', en: 'It was', ca: 'Era' })} ${respuesta}`}
      {dato && <span className="font-bold text-white/60 text-base"> · {dato}</span>}
    </p>
  )
}
