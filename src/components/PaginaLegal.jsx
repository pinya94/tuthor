// Marco común del aviso legal y la privacidad. Cada sección es { t, p } con
// { es, en, ca }; dentro del texto, {titular} {nif} {domicilio} {email} se
// sustituyen por los datos de data/titular.js.
import { Link } from 'react-router-dom'
import SEOEstatico from './SEOEstatico'
import { useLang } from '../context/LangContext'
import { TITULAR } from '../data/titular'

export default function PaginaLegal({ path, icono, titulo, intro, secciones, actualizado }) {
  const { tr, localPath } = useLang()
  const falta = tr({ es: '[PENDIENTE DE RELLENAR]', en: '[TO BE COMPLETED]', ca: '[PENDENT D’OMPLIR]' })
  const datos = { titular: TITULAR.nombre, nif: TITULAR.nif, domicilio: TITULAR.domicilio, email: TITULAR.email }
  const rellena = txt => txt.replace(/\{(\w+)\}/g, (_, k) => datos[k] || falta)
  return (
    <div className="min-h-screen px-4 py-10 sm:px-8">
      <SEOEstatico path={path} />
      <div className="max-w-2xl mx-auto">
        <Link to={localPath('/')} className="inline-block text-white/60 hover:text-white text-sm mb-6">
          ← {tr({ es: 'Inicio', en: 'Home', ca: 'Inici' })}
        </Link>
        <div className="bg-[#111726] border border-white/10 rounded-2xl p-6 sm:p-8">
          <h1 className="text-white font-bold text-2xl mb-4"><span aria-hidden="true">{icono}</span> {tr(titulo)}</h1>
          <p className="text-white/75 text-sm leading-relaxed mb-8">{rellena(tr(intro))}</p>
          <div className="flex flex-col gap-6">
            {secciones.map(s => (
              <section key={s.t.es}>
                <h2 className="text-white font-semibold text-base mb-2">{tr(s.t)}</h2>
                <p className="text-white/70 text-sm leading-relaxed whitespace-pre-line break-words">{rellena(tr(s.p))}</p>
              </section>
            ))}
          </div>
          <p className="text-white/55 text-xs mt-8">{tr({ es: 'Última actualización', en: 'Last updated', ca: 'Última actualització' })}: {tr(actualizado)}</p>
        </div>
      </div>
    </div>
  )
}
