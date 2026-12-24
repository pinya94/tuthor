// Dirección que no existe. En vez de mandar a una portada sin avisar, lleva a
// la página buena si está claro cuál es y, si no, propone las parecidas.
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { buscarRutaPerdida } from '../lib/descubre'
import BuscadorTuthor from '../components/BuscadorTuthor'
import SEOHead from '../components/SEOHead'

export default function PaginaPerdida() {
  const { lang, tr, localPath } = useLang()
  const { pathname } = useLocation()
  const { directa, sugerencias } = buscarRutaPerdida(pathname, lang)
  if (directa) return <Navigate to={localPath(directa)} replace />
  const titulo = tr({ es: 'Página no encontrada', en: 'Page not found', ca: 'Pàgina no trobada' })
  return (
    <div className="relative z-10 min-h-[calc(100vh-4rem)] px-4 sm:px-8 py-10">
      <SEOHead title={titulo} path={pathname} noindex />
      <div className="max-w-xl mx-auto w-full">
        <h1 className="text-2xl sm:text-3xl font-black text-white mb-2">{titulo}</h1>
        <p className="text-white/70 text-[15px] leading-relaxed mb-6">
          {sugerencias.length
            ? tr({ es: 'Esta dirección no existe. Quizá buscabas una de estas:', en: 'This address does not exist. Perhaps you were looking for one of these:', ca: 'Aquesta adreça no existeix. Potser buscaves una d’aquestes:' })
            : tr({ es: 'Esta dirección no existe. Busca aquí el tema o el juego:', en: 'This address does not exist. Search for the topic or game here:', ca: 'Aquesta adreça no existeix. Busca aquí el tema o el joc:' })}
        </p>
        {sugerencias.length > 0 && (
          <ul className="space-y-2 mb-8">
            {sugerencias.map(s => (
              <li key={s.ruta}>
                <Link to={localPath(s.ruta)} className="block rounded-xl bg-[#141b2e] border border-white/[0.08] hover:border-amber-400/50 px-4 py-3 transition-colors">
                  <span className="block text-white font-bold text-[15px]">{s.label}</span>
                  <span className="block text-white/60 text-sm">{s.sub}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        <BuscadorTuthor className="mb-6" />
        <Link to={localPath('/')} className="inline-block rounded-xl bg-[#EDAE49] hover:bg-amber-300 text-black font-black px-6 py-3">
          {tr({ es: 'Ir a la portada', en: 'Go to the home page', ca: 'Anar a la portada' })}
        </Link>
      </div>
    </div>
  )
}
