// Ranking del juego en la pantalla final: los cinco mejores y, si vas más
// abajo, tu fila con tu puesto. Quien juega sin cuenta ve dónde quedaría.
import { useEffect, useState } from 'react'
import { getLeaderboard, getUserRank } from '../lib/activity'
import { BANNER_BY_ID } from '../data/cosmetics'
import { enRanking } from '../lib/apodoAuto'
import { miles } from '../lib/numeros'
import { useLang } from '../context/LangContext'
import AvatarFrame from './AvatarFrame'
import BannerDibujo from './cosmeticos/BannerDibujo'
import { Medalla, Trofeo, Estrella } from './Iconos'

const _cache = {}
async function getCachedLeaderboard(game) {
  const now = Date.now()
  if (_cache[game] && now - _cache[game].ts < 60_000) return _cache[game].data
  const data = await getLeaderboard(game)
  _cache[game] = { data, ts: now }
  return data
}

function LeaderboardRow({ entry, puesto, esMia }) {
  const { lang, tr } = useLang()
  const nombre = enRanking(entry.uid ?? '', entry.name, lang).texto
  const banner = entry.bannerId ? BANNER_BY_ID[entry.bannerId] : null
  const hasBanner = !!banner?.border
  const borde = hasBanner ? banner.border : esMia ? 'rgba(139,92,246,0.5)' : 'transparent'
  return (
    <div
      className={`relative flex items-center gap-3 px-3 py-2 rounded-xl text-sm overflow-hidden ${entry.sinCuenta ? 'outline-1 -outline-offset-1 outline-dashed outline-violet-400/60' : esMia ? 'ring-1 ring-violet-500/40' : ''}`}
      style={{ background: esMia ? 'rgba(139,92,246,0.15)' : 'rgba(255,255,255,0.04)', borderLeft: `3px solid ${borde}` }}
    >
      {hasBanner && <BannerDibujo id={banner.id} />}
      <span className="relative min-w-5 flex justify-center shrink-0 leading-none">
        {puesto <= 3 ? <Medalla puesto={puesto} className="w-5 h-5" /> : <span className={`font-bold text-xs tabular-nums ${hasBanner ? 'text-white/80' : 'text-white/50'}`}>{puesto ? miles(puesto, lang) : '–'}</span>}
      </span>
      <AvatarFrame frameId={entry.frameId ?? 'default'} avatarEmoji={entry.avatarEmoji} size="xs" hidePhoto />
      <span className={`relative flex-1 min-w-0 truncate font-medium ${hasBanner ? 'text-white font-bold [text-shadow:0_1px_3px_#000]' : esMia ? 'text-violet-200' : 'text-white/70'}`}>
        {esMia ? `${nombre} (${tr({ es: 'Tú', en: 'You', ca: 'Tu' })})` : nombre}
      </span>
      <span className={`relative text-white font-black tabular-nums text-xs ${hasBanner ? 'rounded-md bg-black/55 px-1.5 py-0.5' : ''}`}>{miles(entry.score, lang)}</span>
    </div>
  )
}

// yo: { uid, name, bannerId, avatarEmoji, frameId, sinCuenta?, conPremio? } o null.
// onRegistro: al pulsar «crea tu cuenta» (solo quien juega sin ella).
export default function MiniLeaderboard({ game, score, yo, onRegistro }) {
  const { tr } = useLang()
  const [top, setTop]       = useState([])
  const [loading, setLoading] = useState(true)
  const [showAll, setShowAll] = useState(false)
  const [miPuesto, setMiPuesto] = useState(null) // fuera de los diez primeros hay que preguntarlo

  useEffect(() => {
    let vivo = true
    getCachedLeaderboard(game).then(data => { if (vivo) { setTop(data); setLoading(false) } })
    return () => { vivo = false }
  }, [game])

  // La puntuación de esta partida puede ser peor que tu mejor marca ya guardada
  // (que solo se sobreescribe en Firestore si mejora, ver saveActivity). Aquí
  // mostramos siempre la mayor de las dos para no dar la impresión de que un
  // resultado peor "pisa" tu récord real.
  const guardada = yo && top.find(e => e.uid === yo.uid)
  const marca = Math.max(score || 0, guardada?.score || 0)
  const mia = yo && marca > 0 ? { ...yo, score: marca } : null
  const orden = mia ? [...top.filter(e => e.uid !== mia.uid), mia].sort((a, b) => b.score - a.score) : top
  const displayTop = orden.slice(0, 10)
  const puestoTop = mia ? displayTop.indexOf(mia) + 1 : 0
  const fuera = !loading && !!mia && !puestoTop

  useEffect(() => {
    if (!fuera) return
    let vivo = true
    getUserRank(game, marca).then(r => { if (vivo && r) setMiPuesto(r.rank) })
    return () => { vivo = false }
  }, [fuera, game, marca])

  if (loading) return null

  const label = tr({ es: 'Ranking', en: 'Leaderboard', ca: 'Rànquing' })
  const isNewRecord = score > 0 && top.length > 0 && score > (top[0]?.score ?? 0)
  // Los n primeros y, si no estoy entre ellos, mi fila debajo
  const lista = n => (
    <div className="space-y-1.5">
      {displayTop.slice(0, n).map((entry, i) => <LeaderboardRow key={entry.uid} entry={entry} puesto={i + 1} esMia={entry === mia} />)}
      {mia && (fuera || puestoTop > n) && (
        <>
          <p className="text-center text-white/30 leading-none text-xs" aria-hidden="true">···</p>
          <LeaderboardRow entry={mia} puesto={puestoTop || miPuesto} esMia />
        </>
      )}
    </div>
  )

  return (
    <>
      <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-4 text-left">
        <p className="flex items-center gap-1.5 text-white/50 text-xs uppercase tracking-widest font-semibold mb-3">
          <Trofeo className="w-4 h-4" />{label}
        </p>

        {displayTop.length === 0 ? (
          <p className="text-white/50 text-sm text-center py-2">
            {tr({ es: 'Sin puntuaciones aún.', en: 'No scores yet.', ca: 'Sense puntuacions encara.' })}
          </p>
        ) : (
          <>
            {lista(5)}
            {mia?.sinCuenta && onRegistro && (
              <p className="mt-3 text-center text-sm text-white/60">
                {mia.conPremio
                  ? tr({ es: 'Sin cuenta no se guardan tu fila ni tu premio.', en: 'Your row and your prize aren’t saved without an account.', ca: 'Sense compte no es desen la teva fila ni el teu premi.' })
                  : tr({ es: 'Sin cuenta no se guarda tu fila.', en: 'Your row isn’t saved without an account.', ca: 'Sense compte no es desa la teva fila.' })}{' '}
                <button type="button" onClick={onRegistro} className="font-bold text-violet-300 hover:text-violet-200 underline underline-offset-2">
                  {tr({ es: 'Crear cuenta gratis', en: 'Create a free account', ca: 'Crear compte gratis' })}
                </button>
              </p>
            )}
            <button type="button"
              onClick={() => setShowAll(true)}
              className="w-full text-center text-white/50 hover:text-white/80 text-xs mt-2 py-2 transition-colors"
            >
              {tr({ es: 'Ver ranking completo', en: 'See full leaderboard', ca: 'Veure el rànquing complet' })} →
            </button>
          </>
        )}

        {isNewRecord && (
          <p className="flex items-center justify-center gap-1.5 text-amber-400 text-xs mt-3 font-bold">
            <Estrella className="w-4 h-4" />
            {tr({ es: '¡Nuevo récord!', en: 'New record!', ca: 'Nou rècord!' })}
          </p>
        )}
      </div>

      {showAll && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowAll(false)}>
          <div className="bg-gray-900 border border-white/10 rounded-2xl p-6 w-full max-w-sm max-h-[calc(80vh/var(--zoom,1))] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <p className="flex items-center gap-2 text-white font-black text-lg"><Trofeo className="w-5 h-5" />{label}</p>
              <button type="button" onClick={() => setShowAll(false)} className="text-white/60 hover:text-white transition-colors text-sm p-2 -m-2">{tr({ es: 'Cerrar', en: 'Close', ca: 'Tancar' })}</button>
            </div>
            {lista(10)}
          </div>
        </div>
      )}
    </>
  )
}
