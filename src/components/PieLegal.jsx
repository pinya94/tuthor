// Pie de todas las páginas: aviso legal, privacidad, cookies y contacto.
import { Link } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { abrirCookies } from '../lib/consent'

export default function PieLegal({ claro = false }) {
  const { tr, localPath } = useLang()
  const cls = claro ? 'hover:text-slate-900 transition-colors' : 'hover:text-white transition-colors'
  return (
    <footer className={`relative z-10 px-4 py-6 text-center text-xs ${claro ? 'text-slate-500' : 'text-white/55'}`}>
      <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2">
        <Link to={localPath('/aviso-legal')} className={cls}>{tr({ es: 'Aviso legal', en: 'Legal notice', ca: 'Avís legal' })}</Link>
        <Link to={localPath('/privacidad')} className={cls}>{tr({ es: 'Privacidad', en: 'Privacy', ca: 'Privacitat' })}</Link>
        <button type="button" onClick={abrirCookies} className={cls}>{tr({ es: 'Cookies', en: 'Cookies', ca: 'Galetes' })}</button>
        <Link to={localPath('/contacto')} className={cls}>{tr({ es: 'Contacto', en: 'Contact', ca: 'Contacte' })}</Link>
      </nav>
    </footer>
  )
}
