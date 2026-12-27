// Las formas de enviar un juego, un examen o un tema a una clase: Google
// Classroom, el enlace, un QR grande para proyectar, el código para insertarlo
// en otra web y el directo con código. Nació al ver en Analytics que dos
// colegios ya pegaban enlaces a mano en Google Classroom y en su aula virtual.
// `ruta` (con su idioma) cuando se envía otra página: desde la ficha de un
// juego se envía el juego, no la ficha. De la página abierta se envía también el
// tema que lleve en la dirección: es otro examen.
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { trackEvent } from '../lib/analytics'
import { idDeRuta } from '../lib/descubre'
import { examenDeReto } from '../data/retosExamenes'
import { codigoInsertar, sePuedeInsertar, WEB } from '../lib/insertado'
import { soloTema } from '../lib/temaEnDireccion'

export default function CompartirClase({ ruta }) {
  const { tr, localPath } = useLang()
  const { pathname, search } = useLocation()
  const pagina = ruta ?? pathname
  const destino = ruta ?? pathname + soloTema(search)
  const url = WEB + destino
  const [copiado, setCopiado] = useState(null) // 'enlace' | 'codigo'
  const [qr, setQr] = useState(null)
  const [codigo, setCodigo] = useState(null)
  const examen = examenDeReto(idDeRuta(pagina))

  // En Analytics: cuántas veces y por qué vía se comparte (evento estándar «share»)
  const cuenta = method => trackEvent('share', { method, content_type: 'clase', item_id: destino })
  const copia = async (texto, que) => {
    try {
      await navigator.clipboard.writeText(texto)
      setCopiado(que)
      setTimeout(() => setCopiado(null), 2000)
    } catch { /* sin portapapeles (http, permisos): el enlace se ve en el QR y el código, en su cuadro */ }
  }
  const verQr = async () => {
    cuenta('qr')
    // La librería solo se descarga si alguien pide el QR
    const QRCode = (await import('qrcode')).default
    setQr(await QRCode.toDataURL(url, { width: 640, margin: 2 }))
  }
  const verCodigo = () => {
    if (codigo) { setCodigo(null); return }
    cuenta('insertar')
    setCodigo(codigoInsertar(destino, document.querySelector('h1')?.textContent.replace(/\s+/g, ' ').trim() || 'Tuthor'))
  }

  const boton = 'inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-teal-600/20 hover:border-teal-400/40 px-3 py-2 text-white/85 text-sm font-semibold transition-colors'
  const hecho = tr({ es: '¡Copiado!', en: 'Copied!', ca: 'Copiat!' })
  return (
    <div>
      <p className="text-white/45 text-[11px] font-bold uppercase tracking-widest">
        {tr({ es: '¿Eres profe?', en: 'Are you a teacher?', ca: 'Ets profe?' })}
      </p>
      <p className="text-white font-black text-base mt-0.5 mb-3">
        {tr({ es: 'Envíalo a tu clase: no necesitan cuenta', en: 'Send it to your class: no accounts needed', ca: 'Envia-ho a la teva classe: no els cal compte' })}
      </p>
      <div className="flex flex-wrap gap-2">
        <a className={boton} target="_blank" rel="noopener noreferrer"
          href={`https://classroom.google.com/share?url=${encodeURIComponent(url)}`} onClick={() => cuenta('classroom')}>
          <span aria-hidden="true">🏫</span>Google Classroom
        </a>
        <button type="button" className={boton} onClick={() => { cuenta('copiar'); copia(url, 'enlace') }}>
          <span aria-hidden="true">{copiado === 'enlace' ? '✅' : '🔗'}</span>
          {copiado === 'enlace' ? hecho : tr({ es: 'Copiar enlace', en: 'Copy link', ca: 'Copia l’enllaç' })}
        </button>
        <button type="button" className={boton} onClick={verQr}>
          <span aria-hidden="true">📱</span>{tr({ es: 'QR para proyectar', en: 'QR code to project', ca: 'QR per projectar' })}
        </button>
        {sePuedeInsertar(destino) && (
          <button type="button" className={boton} onClick={verCodigo} aria-expanded={!!codigo}>
            <span aria-hidden="true">🧩</span>{tr({ es: 'Insertar en tu aula virtual', en: 'Embed in your class site', ca: 'Inserir a la teva aula virtual' })}
          </button>
        )}
      </div>

      {codigo && (
        <div className="mt-3">
          <label className="block text-white/65 text-sm" htmlFor="codigo-insertar">
            {tr({ es: 'Pega este código en una página de tu aula virtual o de tu blog y se juega ahí mismo:', en: 'Paste this code into a page of your virtual classroom or blog and it can be played right there:', ca: 'Enganxa aquest codi en una pàgina de la teva aula virtual o del teu blog i s’hi juga allà mateix:' })}
          </label>
          <textarea id="codigo-insertar" readOnly rows={5} value={codigo} onFocus={e => e.target.select()}
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 font-mono text-xs text-white/80 resize-none outline-none focus:border-teal-400/60 break-all" />
          <button type="button" className={`${boton} mt-1`} onClick={() => copia(codigo, 'codigo')}>
            <span aria-hidden="true">{copiado === 'codigo' ? '✅' : '📋'}</span>
            {copiado === 'codigo' ? hecho : tr({ es: 'Copiar código', en: 'Copy code', ca: 'Copia el codi' })}
          </button>
        </div>
      )}

      <Link to={`${localPath('/profesores')}${examen ? `?examen=${encodeURIComponent(examen)}` : ''}#retos`} className="inline-block mt-3 text-amber-200/90 text-sm font-bold hover:underline">
        🏆 {tr({ es: 'O juégalo en directo con tu clase, con sus móviles →', en: 'Or play it live with your class, on their phones →', ca: 'O juga-hi en directe amb la classe, amb els mòbils →' })}
      </Link>

      {qr && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 px-4" onClick={() => setQr(null)}>
          <div className="w-full max-w-md rounded-2xl bg-white p-5 text-center" onClick={e => e.stopPropagation()}>
            <img src={qr} alt={tr({ es: 'Código QR de esta página', en: 'QR code for this page', ca: 'Codi QR d’aquesta pàgina' })} className="w-full h-auto" />
            <p className="mt-2 text-slate-700 text-sm font-semibold break-all">{url}</p>
            <p className="mt-1 text-slate-500 text-xs">{tr({ es: 'Los alumnos lo escanean con la cámara del móvil', en: 'Students scan it with their phone camera', ca: 'Els alumnes l’escanegen amb la càmera del mòbil' })}</p>
            <button type="button" onClick={() => setQr(null)} className="mt-4 w-full py-3 rounded-xl bg-slate-900 text-white font-bold">
              {tr({ es: 'Cerrar', en: 'Close', ca: 'Tanca' })}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
