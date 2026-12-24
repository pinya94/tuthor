// Migas de un examen: «Matemáticas / Potencias». Dicen de qué materia es,
// llevan a la teoría del tema y le dan al buscador la ruta (BreadcrumbList).
import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { relacionados } from '../lib/descubre'
import BreadcrumbSchema from './BreadcrumbSchema'

export default function MigasExamen({ id, titulo, path, soloMateria }) {
  const { tr, lang, localPath } = useLang()
  const rel = relacionados(id, lang)
  if (!path) return null
  const pasos = [
    { name: tr({ es: 'Estudiar', en: 'Study', ca: 'Estudiar' }), path: '/estudiar' },
    ...(rel?.hub ? [{ name: rel.materia, path: rel.hub }] : []),
    ...(rel?.pagina && !soloMateria ? [{ name: rel.tema, path: rel.pagina }] : []),
  ]
  return (
    <nav aria-label={tr({ es: 'Dónde estás', en: 'Breadcrumb', ca: 'On ets' })} className="text-white/45 text-xs mb-5 text-center">
      <BreadcrumbSchema lang={lang} items={[...pasos, { name: titulo, path }]} />
      {pasos.map((p, i) => (
        <span key={p.path}>
          {i > 0 && <span aria-hidden="true"> / </span>}
          <Link to={localPath(p.path)} className="hover:text-white underline-offset-2 hover:underline">{p.name}</Link>
        </span>
      ))}
    </nav>
  )
}
