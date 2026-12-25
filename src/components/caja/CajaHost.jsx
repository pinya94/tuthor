// Sitio fijo de la caja sorpresa, montado en App: la tarjeta de la pantalla
// final desaparece en cuanto la persona entra con su cuenta, así que la
// pantalla de la caja no puede colgar de ella. Se abre con abrirCaja()
// (lib/caja.js). La animación se descarga solo al abrirla; mientras llega, la
// caja ya está en su sitio.
import { useEffect, useState } from 'react'
import { alAbrirCaja } from '../../lib/caja'
import { useLang } from '../../context/LangContext'
import CajaDibujo from './CajaDibujo'

export default function CajaHost() {
  const { tr } = useLang()
  const [pedida, setPedida] = useState(null)
  const [Caja, setCaja] = useState(null)
  const [fallo, setFallo] = useState(false)

  useEffect(() => alAbrirCaja(detalle => {
    setPedida({ ...detalle, n: Date.now() }); setFallo(false)
    import('./CajaSorpresa').then(m => setCaja(() => m.default)).catch(() => setFallo(true))
  }), [])

  if (!pedida) return null
  const cerrar = () => setPedida(null)
  if (Caja) return <Caja key={pedida.n} {...pedida} onClose={cerrar} />
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-[#0a0d20]/95 text-center px-6">
      <div>
        <CajaDibujo className="caja-viva w-44 mx-auto" />
        {fallo && (
          <>
            <p role="alert" className="text-white font-bold mt-6">
              {tr({ es: 'No se ha podido abrir la caja. Recarga la página y prueba otra vez.', en: 'We couldn’t open the box. Reload the page and try again.', ca: 'No s’ha pogut obrir la caixa. Recarrega la pàgina i torna-ho a provar.' })}
            </p>
            <button type="button" autoFocus onClick={cerrar} className="mt-5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl px-6 py-3">{tr({ es: 'Cerrar', en: 'Close', ca: 'Tancar' })}</button>
          </>
        )}
      </div>
    </div>
  )
}
