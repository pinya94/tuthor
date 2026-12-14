// /admin → resultado de la prueba A/B de la invitación a registrarse
// (lib/pruebaRegistro.js): qué mensaje consigue más clics y más cuentas.
import { useEffect, useState } from 'react'
import { collection, documentId, getDocs, query, where } from 'firebase/firestore'
import { db } from '../../lib/firebase'
import { INICIO_PRUEBA, ganadora } from '../../lib/pruebaRegistro'

const NOMBRE = { monedas: '💰 Guarda tus monedas', ranking: '🏆 Guarda tu puesto' }
const pct = (x, n) => (n ? `${((x / n) * 100).toFixed(1).replace('.', ',')} %` : '—')

export default function PruebaRegistro() {
  const [t, setT] = useState(null)
  const [error, setError] = useState(null)
  useEffect(() => {
    let vivo = true
    getDocs(query(collection(db, '_estadisticas'), where(documentId(), '>=', INICIO_PRUEBA))).then(s => {
      const tot = { monedas: { vistas: 0, clics: 0, altas: 0 }, ranking: { vistas: 0, clics: 0, altas: 0 } }
      s.forEach(d => { for (const v of Object.keys(tot)) for (const k of Object.keys(tot[v])) tot[v][k] += d.data().registro?.[v]?.[k] ?? 0 })
      if (vivo) setT(tot)
    }).catch(e => { if (vivo) setError(e.message) })
    return () => { vivo = false }
  }, [])
  const g = t && ganadora(t.monedas, t.ranking)
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
      <h2 className="text-white font-bold mb-1">🧪 Prueba: qué invitación trae más registros</h2>
      <p className="text-white/40 text-xs mb-4">Al acabar una partida sin cuenta, cada persona ve siempre uno de los dos mensajes. Contado una vez por visita.</p>
      {error ? <p className="text-red-300 text-sm">No se pudo leer: {error}</p> : !t ? <p className="text-white/30 text-sm">Cargando…</p> : (
        <>
          <div className="grid grid-cols-[1fr_auto_auto_auto] gap-x-5 gap-y-1.5 text-sm tabular-nums">
            <span className="text-white/35 text-[11px] font-bold uppercase">Mensaje</span>
            {['La ven', 'Pulsan', 'Se registran'].map(h => <span key={h} className="text-white/35 text-[11px] font-bold uppercase text-right">{h}</span>)}
            {Object.entries(t).map(([v, c]) => [
              <span key={v} className="text-white">{NOMBRE[v]}</span>,
              <span key={v + 'v'} className="text-right text-white/80">{c.vistas}</span>,
              <span key={v + 'c'} className="text-right text-white/80">{c.clics} · <b className="text-white">{pct(c.clics, c.vistas)}</b></span>,
              <span key={v + 'a'} className="text-right text-white/80">{c.altas} · <b className="text-white">{pct(c.altas, c.vistas)}</b></span>,
            ])}
          </div>
          <p className="text-white/60 text-xs mt-3">
            {g ? `En clics gana «${NOMBRE[g === 'a' ? 'monedas' : 'ranking']}»: la diferencia ya no parece casualidad.`
              : 'Aún no hay ganadora clara: la diferencia puede ser casualidad o faltan visitas (mínimo 100 por mensaje).'}
          </p>
        </>
      )}
    </div>
  )
}
