import { useEffect, useState } from 'react'
import { getLeaderboard } from '../lib/activity'
import { BANNER_BY_ID } from '../data/cosmetics'
import { enRanking } from '../lib/apodoAuto'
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

function LeaderboardRow({ entry, i, currentUid, youLabel, lang }) {
  const isMe = entry.uid === currentUid
  const nombre = enRanking(entry.uid ?? '', entry.name, lang).texto
  const banner = entry.bannerId ? BANNER_BY_ID[entry.bannerId] : null
  const hasBanner = !!banner?.border
  return (
    <div
      className={`relative flex items-center gap-3 px-3 py-2 rounded-xl text-sm overflow-hidden ${isMe ? 'ring-1 ring-violet-500/40' : ''}`}
      style={{
        background: isMe ? 'rgba(139,92,246,0.15)' : 'rgba(255,255,255,0.04)',
        borderLeft: hasBanner ? `3px solid ${banner.border}` : isMe ? '3px solid rgba(139,92,246,0.5)' : '3px solid transparent',
      }}
    >
      {hasBanner && <BannerDibujo id={banner.id} />}
      <span className="relative w-5 flex justify-center shrink-0 leading-none">
        {i < 3 ? <Medalla puesto={i + 1} className="w-5 h-5" /> : <span className={`font-bold text-xs ${hasBanner ? 'text-white/80' : 'text-white/30'}`}>{i + 1}</span>}
      </span>
      <AvatarFrame frameId={entry.frameId ?? 'default'} avatarEmoji={entry.avatarEmoji} size="xs" hidePhoto />
      <span className={`relative flex-1 truncate font-medium ${hasBanner ? 'text-white font-bold [text-shadow:0_1px_3px_#000]' : isMe ? 'text-violet-200' : 'text-white/70'}`}>
        {isMe ? `${nombre} (${youLabel})` : nombre}
      </span>
      <span className={`relative text-white font-black tabular-nums text-xs ${hasBanner ? 'rounded-md bg-black/55 px-1.5 py-0.5' : ''}`}>{entry.score.toLocaleString()}</span>
    </div>
  )
}

export default function MiniLeaderboard({ game, currentScore, currentUid, currentName, currentBannerId, currentAvatarEmoji, currentFrameId, lang }) {
  const [top, setTop]       = useState([])
  const [loading, setLoading] = useState(true)
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    getCachedLeaderboard(game).then(data => { setTop(data); setLoading(false) })
  }, [game])

  const label    = lang === 'en' ? 'Ranking' : lang === 'ca' ? 'Rànquing' : 'Ranking'
  const youLabel = lang === 'en' ? 'You' : lang === 'ca' ? 'Tu' : 'Tú'
  const seeAll   = lang === 'en' ? 'See full ranking →' : lang === 'ca' ? 'Veure ranking complet →' : 'Ver ranking completo →'
  const close    = lang === 'en' ? 'Close' : lang === 'ca' ? 'Tancar' : 'Cerrar'

  // La puntuación de esta partida puede ser peor que tu mejor marca ya guardada
  // (que solo se sobreescribe en Firestore si mejora, ver saveActivity). Aquí
  // mostramos siempre la mayor de las dos para no dar la impresión de que un
  // resultado peor "pisa" tu récord real.
  const displayTop = (() => {
    if (!currentUid) return top
    const myOwnEntry = top.find(e => e.uid === currentUid)
    const effectiveScore = Math.max(currentScore || 0, myOwnEntry?.score || 0)
    if (effectiveScore <= 0) return top
    const withoutMe = top.filter(e => e.uid !== currentUid)
    const myEntry = { uid: currentUid, name: currentName, score: effectiveScore, bannerId: currentBannerId || null, avatarEmoji: currentAvatarEmoji || null, frameId: currentFrameId || null }
    return [...withoutMe, myEntry].sort((a, b) => b.score - a.score).slice(0, 10)
  })()

  const isNewRecord = currentScore > 0 && top.length > 0 && currentScore > (top[0]?.score ?? 0)

  if (loading) return null

  return (
    <>
      <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-4 mt-5 text-left">
        <p className="flex items-center gap-1.5 text-white/40 text-xs uppercase tracking-widest font-semibold mb-3">
          <Trofeo className="w-4 h-4" />{label}
        </p>

        {displayTop.length === 0 ? (
          <p className="text-white/40 text-sm text-center py-2">
            {lang === 'en' ? 'No scores yet.' : lang === 'ca' ? 'Sense puntuacions encara.' : 'Sin puntuaciones aún.'}
          </p>
        ) : (
          <>
            <div className="space-y-1.5">
              {displayTop.slice(0, 5).map((entry, i) => (
                <LeaderboardRow key={entry.uid} entry={entry} i={i} currentUid={currentUid} youLabel={youLabel} lang={lang} />
              ))}
            </div>
            {displayTop.length > 0 && (
              <button
                onClick={() => setShowAll(true)}
                className="w-full text-center text-white/30 hover:text-white/60 text-xs mt-3 py-1 transition-colors"
              >
                {seeAll}
              </button>
            )}
          </>
        )}

        {isNewRecord && (
          <p className="flex items-center justify-center gap-1.5 text-amber-400 text-xs mt-3 font-bold">
            <Estrella className="w-4 h-4" />
            {lang === 'en' ? 'New record!' : lang === 'ca' ? 'Nou rècord!' : '¡Nuevo récord!'}
          </p>
        )}
      </div>

      {showAll && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowAll(false)}>
          <div className="bg-gray-900 border border-white/10 rounded-2xl p-6 w-full max-w-sm max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <p className="flex items-center gap-2 text-white font-black text-lg"><Trofeo className="w-5 h-5" />{label}</p>
              <button onClick={() => setShowAll(false)} className="text-white/40 hover:text-white transition-colors text-sm">{close}</button>
            </div>
            <div className="space-y-1.5">
              {displayTop.map((entry, i) => (
                <LeaderboardRow key={entry.uid} entry={entry} i={i} currentUid={currentUid} youLabel={youLabel} lang={lang} />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
