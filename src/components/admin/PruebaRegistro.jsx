// /admin → qué invitación a registrarse trae más cuentas nuevas
// (lib/pruebaRegistro.js): monedas, ranking o la caja sorpresa. Aparte, las
// visitas sin cuenta a la tienda y lo que se midió antes de que hubiera caja.
// Debajo, el camino de todos los que llegan al botón de Google, por sitio.
import { useEffect, useState } from 'react'
import { collection, documentId, getDocs, query, where } from 'firebase/firestore'
import { db } from '../../lib/firebase'
import { INICIO_PRUEBA, REPARTO_CAJA, ganadoraDe, resumenPrueba, resumenSitios } from '../../lib/pruebaRegistro'

const NOMBRE = { caja: '🎁 Caja sorpresa', monedas: '💰 Guarda tus monedas', ranking: '🏆 Guarda tu puesto', tienda: '👕 Tienda sin cuenta' }
const PASOS = { vistas: 'La ven', clics: 'Pulsan', google: 'Van a Google', altas: 'Se registran' }
const NOMBRE_SITIO = {
  caja: '🎁 Caja sorpresa, al ver el premio', final: '🏁 Al acabar: monedas o puesto', ranking: '🏆 Ranking del juego, al acabar',
  menu: '👤 Menú: «Entrar»', tienda: '👕 Tienda', top: '📊 Página del ranking', diario: '📅 Reto del día', amigos: '🤝 Reto con amigos',
  reto: '🔑 «Tengo un código»', novedades: '✨ Aviso de novedades', familias: '👪 Para familias', profes: '🍎 Para profes', acceso: '🔒 Página con acceso',
}
const PASO_SITIO = { abre: 'Ven el botón', google: 'Pulsan Google', nueva: 'Cuenta nueva', vuelve: 'Ya tenían', cierra: 'Cierran', falla: 'Error' }
const pct = (x, n) => (n ? `${((x / n) * 100).toFixed(1).replace('.', ',')} %` : '—')
const dia = id => id.split('-').reverse().slice(0, 2).map(Number).join('/')

function Tabla({ filas, pasos = Object.keys(PASOS) }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-right tabular-nums whitespace-nowrap">
        <thead>
          <tr className="text-white/35 text-[11px] uppercase">
            <th className="text-left font-bold">Mensaje</th>
            {pasos.map(p => <th key={p} className="pl-5 font-bold">{PASOS[p]}</th>)}
          </tr>
        </thead>
        <tbody>
          {Object.entries(filas).map(([v, c]) => (
            <tr key={v} className="text-white/80">
              <td className="text-left text-white py-1">{NOMBRE[v]}</td>
              {pasos.map(p => <td key={p} className="pl-5">{c[p]}{v === 'caja' && p === 'clics' && ' la abren'}{p !== 'vistas' && <> · <b className="text-white">{pct(c[p], c.vistas)}</b></>}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Por dónde se registra la gente, desde cualquier botón
function Sitios({ r }) {
  return (
    <div className="mt-6 pt-5 border-t border-white/10">
      <h3 className="text-white font-bold mb-1">🚪 Por dónde se registran y dónde se quedan</h3>
      <p className="text-white/40 text-xs mb-3">
        Todos los botones de la web, una vez por visita{r.desde ? `, desde el ${dia(r.desde)}` : ''}. «Cierran»: vuelven de la ventana de Google sin entrar; ahí caen las cuentas de centro que Google no deja pasar.
        Quien abre la ventana, no entra y se va sin jugar no sale aquí.
      </p>
      {!r.filas.length ? <p className="text-white/60 text-sm">Aún no hay datos.</p> : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right tabular-nums whitespace-nowrap">
            <thead>
              <tr className="text-white/35 text-[11px] uppercase">
                <th className="text-left font-bold">Desde</th>
                {Object.values(PASO_SITIO).map(p => <th key={p} className="pl-5 font-bold">{p}</th>)}
              </tr>
            </thead>
            <tbody>
              {r.filas.map(([s, c]) => (
                <tr key={s} className="text-white/80">
                  <td className="text-left text-white py-1">{NOMBRE_SITIO[s] ?? s}</td>
                  {Object.keys(PASO_SITIO).map(p => <td key={p} className={`pl-5 ${p === 'nueva' ? 'text-white font-bold' : ''}`}>{c[p] || '·'}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {r.errores.length > 0 && <p className="text-white/50 text-xs mt-3">Errores de Google: {r.errores.map(([c, n]) => `${c} (${n})`).join(' · ')}</p>}
    </div>
  )
}

export default function PruebaRegistro() {
  const [t, setT] = useState(null)
  const [sitios, setSitios] = useState(null)
  const [error, setError] = useState(null)
  useEffect(() => {
    let vivo = true
    getDocs(query(collection(db, '_estadisticas'), where(documentId(), '>=', INICIO_PRUEBA)))
      .then(s => {
        if (!vivo) return
        const dias = s.docs.map(d => ({ id: d.id, registro: d.data().registro }))
        setT(resumenPrueba(dias)); setSitios(resumenSitios(dias))
      })
      .catch(e => { if (vivo) setError(e.message) })
    return () => { vivo = false }
  }, [])
  const g = t?.desde && ganadoraDe(t.tres)
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
      <h2 className="text-white font-bold mb-1">🧪 Prueba: qué invitación trae más registros</h2>
      <p className="text-white/40 text-xs mb-4">
        Al acabar una partida sin cuenta, cada persona ve siempre el mismo mensaje: {REPARTO_CAJA} de cada 100, la caja; el resto, monedas o ranking a medias. Contado una vez por visita.
        La caja la abre quien tiene curiosidad, sin que se le haya pedido nada todavía: no es querer registrarse. Para comparar, mira «Se registran».
      </p>
      {error ? <p className="text-red-300 text-sm">No se pudo leer: {error}</p> : !t ? <p className="text-white/30 text-sm">Cargando…</p> : (
        <>
          {t.desde ? (
            <>
              <Tabla filas={t.tres} />
              <p className="text-white/60 text-xs mt-2">
                {g ? `Gana «${NOMBRE[g]}» en cuentas nuevas: la diferencia ya no parece casualidad.`
                  : 'Aún no hay ganadora clara: la diferencia puede ser casualidad o faltan visitas (mínimo 100 por mensaje).'}
                {' '}Contado desde el {dia(t.desde)}, el primer día con caja.
              </p>
            </>
          ) : <p className="text-white/60 text-sm">La caja sorpresa aún no se ha enseñado a nadie.</p>}
          {t.tienda.vistas > 0 && <div className="mt-5"><Tabla filas={{ tienda: t.tienda }} /></div>}
          <details className="mt-4 text-white/50 text-xs">
            <summary className="cursor-pointer">{t.desde ? 'Antes de la caja: monedas o ranking' : 'Hasta ahora: monedas o ranking'}</summary>
            <div className="mt-2"><Tabla filas={t.antes} pasos={['vistas', 'clics', 'altas']} /></div>
          </details>
          {sitios && <Sitios r={sitios} />}
        </>
      )}
    </div>
  )
}
