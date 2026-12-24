// «¿Te sirve? Pásalo a tu departamento», en el panel de quien ya tiene clases:
// un mensaje listo para el grupo de profes. Quien ya lo usa es quien mejor lo
// recomienda. En el móvil abre el menú de compartir; en el ordenador lo copia.
import { useState } from 'react'
import { useLang } from '../context/LangContext'
import { trackEvent } from '../lib/analytics'
import { WEB } from '../lib/insertado'

export default function PasaloDepartamento({ className = '' }) {
  const { tr, localPath } = useLang()
  const [copiado, setCopiado] = useState(false)
  const url = WEB + localPath('/profesores')
  const texto = tr({
    es: `Uso Tuthor en clase: juegos y exámenes de todas las materias que se corrigen solos. Es gratis y los alumnos entran sin cuenta: ${url}`,
    en: `I use Tuthor in class: games and self-marking quizzes for every subject. It’s free and students join without an account: ${url}`,
    ca: `Faig servir Tuthor a classe: jocs i exàmens de totes les matèries que es corregeixen sols. És gratuït i els alumnes hi entren sense compte: ${url}`,
  })
  const pasa = async () => {
    const menu = !!navigator.share && window.matchMedia('(pointer: coarse)').matches
    trackEvent('share', { method: menu ? 'menu' : 'copiar', content_type: 'departamento', item_id: '/profesores' })
    if (menu) {
      try { await navigator.share({ text: texto }); return } catch (e) { if (e?.name === 'AbortError') return }
    }
    try {
      await navigator.clipboard.writeText(texto)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2500)
    } catch { /* sin portapapeles */ }
  }
  return (
    <div className={`${className} flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl border border-white/[0.08] bg-[#141b2e] px-4 py-3.5`}>
      <div className="min-w-0 flex-1 basis-64">
        <p className="text-white font-black text-sm">{tr({ es: '¿Te sirve? Pásalo a tu departamento', en: 'Useful? Pass it on to your department', ca: 'Et serveix? Passa-ho al teu departament' })}</p>
        <p className="text-white/50 text-xs mt-0.5">{tr({ es: 'Un mensaje con el enlace, listo para el grupo de profes.', en: 'A message with the link, ready for your staff group.', ca: 'Un missatge amb l’enllaç, llest per al grup de professors.' })}</p>
      </div>
      <button type="button" onClick={pasa} className="shrink-0 rounded-xl border border-white/20 hover:border-white/45 bg-white/[0.05] px-4 py-2 text-white font-bold text-sm transition-colors">
        {copiado ? tr({ es: '✅ Mensaje copiado', en: '✅ Message copied', ca: '✅ Missatge copiat' }) : tr({ es: 'Compartir mensaje', en: 'Share message', ca: 'Compartir missatge' })}
      </button>
    </div>
  )
}
