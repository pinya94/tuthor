// Misiones de El Tiempo 2.0 sobre el mapa real (ver lib/meteoMisiones.js).
// Cada una se resuelve con las manos: arrastrar la tormenta, poner símbolos,
// pintar provincias, girar la flecha del viento, tocar puntos o ciudades.
// Llama a onResponder(respuesta); con `revelado` enseña la solución.
import { useMemo, useState } from 'react'
import { useLang } from '../../context/LangContext'
import MapaMeteo, { Ciudad } from './MapaMeteo'
import { CieloEn, IconoCielo } from './Vistas'
import { cieloDe, explicacion as explicacionClasica } from '../../lib/elTiempo'
import { PREGUNTAS_MAPA } from '../../lib/elTiempoMapas'
import { CIUDADES, isobaras, celdasRadar, NIVELES_LLUVIA, viento as vientoEn, RUMBOS, VISTA } from '../../lib/meteo'
import {
  esCorrectaMeteo, enunciadoMeteo, explicacionMeteo, NOMBRE_CIELO, ALERTAS, NIVELES_AVISO, nivelAviso,
  FRANJAS, REGLAS_EXCURSION, NOMBRE_RUMBO,
} from '../../lib/meteoMisiones'

const T = (es, en, ca) => ({ es, en, ca })
const xyDe = id => CIUDADES.find(c => c.id === id)?.xy ?? [0, 0]
const nombre = id => CIUDADES.find(c => c.id === id)?.nombre ?? id
const COLOR_AVISO = { verde: '#22C55E', amarillo: '#FACC15', naranja: '#F97316', rojo: '#DC2626' }
const boton = 'w-full py-3 rounded-2xl bg-[#EDAE49] text-black font-black disabled:opacity-30'

function Comprobar({ listo, onClick, tr, texto }) {
  return <button type="button" className={`${boton} mt-3`} disabled={!listo} onClick={onClick}>{texto ?? tr(T('Comprobar', 'Check', 'Comprovar'))}</button>
}

function Celdas({ celdas, opacidad = 1, contorno = false }) {
  return (
    <g opacity={opacidad}>
      {celdas.map(([x, y, n], i) => <rect key={i} x={x} y={y} width="6" height="6" fill={NIVELES_LLUVIA[n - 1].color} stroke={contorno ? '#F8FAFC' : 'none'} strokeWidth={contorno ? 0.4 : 0} />)}
    </g>
  )
}

function Isobaras({ campo, solo = null, tenue = false }) {
  const iso = useMemo(() => isobaras(campo), [campo])
  return (
    <g pointerEvents="none">
      {iso.filter(i => solo == null || i.nivel === solo).map(i => {
        const m = i.d.match(/M([\d.-]+) ([\d.-]+)/)
        return (
          <g key={i.nivel}>
            <path d={i.d} stroke={solo != null ? '#FBBF24' : '#E2E8F0'} strokeOpacity={tenue ? 0.35 : solo != null ? 1 : 0.7} strokeWidth={solo != null ? 3 : 1.4} fill="none" />
            {m && !tenue && <text x={+m[1]} y={+m[2]} fontSize="11" fill="#CBD5E1" stroke="#0B1220" strokeWidth="3" paintOrder="stroke">{i.nivel}</text>}
          </g>
        )
      })}
      {campo.centros.map((c, k) => (
        <text key={k} x={c.x} y={c.y + 12} textAnchor="middle" fontSize="36" fontWeight="900" fill={c.tipo === 'B' ? '#F87171' : '#60A5FA'} stroke="#0B1220" strokeWidth="4" paintOrder="stroke">{c.tipo}</text>
      ))}
    </g>
  )
}

function Flecha({ x, y, ang, color = '#FBBF24', largo = 46 }) {
  const x2 = x + Math.cos(ang) * largo, y2 = y + Math.sin(ang) * largo
  const a1 = ang + Math.PI - 0.5, a2 = ang + Math.PI + 0.5
  return (
    <g pointerEvents="none" stroke={color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={`M${x} ${y}L${x2} ${y2}`} />
      <path d={`M${x2 + Math.cos(a1) * 14} ${y2 + Math.sin(a1) * 14}L${x2} ${y2}L${x2 + Math.cos(a2) * 14} ${y2 + Math.sin(a2) * 14}`} />
    </g>
  )
}

// ── Persigue la tormenta ────────────────────────────────────────────────
function Tormenta({ r, revelado, elegida, onResponder, tr }) {
  const { tormenta, v, candidatas } = r.datos
  const [sel, setSel] = useState(null)
  const actual = revelado ? elegida : sel
  // El radar de hace 2 h, hace 1 h y ahora; al corregir, por dónde seguirá
  const frames = useMemo(() => [-2, -1, 0].map(k => celdasRadar(tormenta, v[0] * k, v[1] * k)), [tormenta, v])
  const futuro = useMemo(() => [1, 2].map(k => celdasRadar(tormenta, v[0] * k * 1.6, v[1] * k * 1.6)), [tormenta, v])
  const c = k => [tormenta.x + v[0] * k, tormenta.y + v[1] * k]
  return (
    <>
      <MapaMeteo>
        <Celdas celdas={frames[0]} opacidad={0.25} />
        <Celdas celdas={frames[1]} opacidad={0.5} />
        <Celdas celdas={frames[2]} opacidad={0.95} />
        {revelado && futuro.map((f, i) => <Celdas key={i} celdas={f} opacidad={0.3} />)}
        <g pointerEvents="none">
          <path d={`M${c(-2).join(' ')}L${c(0).join(' ')}`} stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="5 5" />
          {[-2, -1, 0].map(k => <circle key={k} cx={c(k)[0]} cy={c(k)[1]} r={k === 0 ? 6 : 4.5} fill={k === 0 ? '#F8FAFC' : '#94A3B8'} stroke="#0B1220" strokeWidth="2" />)}
          <text x={c(-2)[0]} y={c(-2)[1] - 14} textAnchor="middle" fontSize="16" fontWeight="800" fill="#F8FAFC" stroke="#0B1220" strokeWidth="3.5" paintOrder="stroke">{tr(T('hace 2 h', '2 h ago', 'fa 2 h'))}</text>
          <text x={c(0)[0]} y={c(0)[1] + 28} textAnchor="middle" fontSize="16" fontWeight="800" fill="#F8FAFC" stroke="#0B1220" strokeWidth="3.5" paintOrder="stroke">{tr(T('ahora', 'now', 'ara'))}</text>
          {revelado && <Flecha x={c(0)[0]} y={c(0)[1]} ang={Math.atan2(v[1], v[0])} color="#38BDF8" largo={90} />}
        </g>
        {CIUDADES.map(ci => {
          const opcion = candidatas.includes(ci.id)
          return <Ciudad key={ci.id} id={ci.id} rotulo={opcion} activa={actual === ci.id}
            marca={revelado ? (ci.id === r.bueno ? '#22C55E' : ci.id === actual ? '#F87171' : null) : null}
            onClick={!revelado && opcion ? () => setSel(ci.id) : undefined} />
        })}
      </MapaMeteo>
      <div className="flex items-center justify-end mt-2 text-xs text-white/60 gap-1">
        {NIVELES_LLUVIA.map((n, i) => <span key={i} className="w-4 h-3 rounded-sm" style={{ background: n.color }} />)}<span className="ml-1">{tr(T('débil → muy fuerte', 'light → very heavy', 'feble → molt forta'))}</span>
      </div>
      {!revelado && <Comprobar listo={!!sel} onClick={() => onResponder(sel)} tr={tr} />}
    </>
  )
}

// ── Presenta el tiempo ──────────────────────────────────────────────────
function Presenta({ r, revelado, elegida, onResponder, tr, l }) {
  const { parte } = r.datos
  const [puestos, setPuestos] = useState({})
  const [sel, setSel] = useState(null)
  const cielos = useMemo(() => [...parte.map(p => p.cielo)].sort(), [parte])
  const actual = revelado ? elegida ?? {} : puestos
  return (
    <>
      <div className="grid grid-cols-2 gap-1.5 mb-2">
        {parte.map(p => (
          <div key={p.id} className="rounded-xl bg-white/[0.06] border border-white/10 px-2.5 py-1.5 text-[13px] text-white">
            <b>{nombre(p.id)}</b>: {tr(NOMBRE_CIELO[p.cielo])}, {p.temp} °C
          </div>
        ))}
      </div>
      <MapaMeteo>
        {CIUDADES.map(c => {
          const p = parte.find(x => x.id === c.id)
          if (!p) return <Ciudad key={c.id} id={c.id} rotulo={false} />
          const puesto = actual[c.id]
          const bien = revelado && puesto === p.cielo
          return (
            <g key={c.id}>
              <Ciudad id={c.id} activa onClick={!revelado && sel ? () => setPuestos(x => ({ ...x, [c.id]: sel })) : undefined} />
              {puesto && <CieloEn cielo={puesto} x={c.xy[0]} y={c.xy[1] - 30} size={52} />}
              {revelado && !bien && <CieloEn cielo={p.cielo} x={c.xy[0] + 40} y={c.xy[1] - 30} size={40} />}
              {revelado && <circle cx={c.xy[0]} cy={c.xy[1] - 30} r="28" fill="none" stroke={bien ? '#22C55E' : '#F87171'} strokeWidth="3" />}
              <text x={c.xy[0]} y={c.xy[1] + 22} textAnchor="middle" fontSize="15" fontWeight="900" fill="#FDE68A" stroke="#0B1220" strokeWidth="3.5" paintOrder="stroke">{p.temp}°</text>
            </g>
          )
        })}
      </MapaMeteo>
      {!revelado && (
        <>
          <p className="text-white/50 text-xs text-center mt-2">{sel ? tr(T('Ahora toca la ciudad', 'Now tap the city', 'Ara toca la ciutat')) : tr(T('Elige un símbolo', 'Pick a symbol', 'Tria un símbol'))}</p>
          <div className="grid grid-cols-4 gap-1.5 mt-1">
            {cielos.map(c => (
              <button key={c} type="button" onClick={() => setSel(c)} aria-label={tr(NOMBRE_CIELO[c])}
                className={`rounded-xl border p-1 flex flex-col items-center ${sel === c ? 'bg-amber-400/20 border-amber-300 ring-2 ring-amber-300' : 'bg-white/[0.06] border-white/15'}`}>
                <IconoCielo cielo={c} className="w-10 h-10" />
                <span className="text-[10px] text-white/70 font-bold">{NOMBRE_CIELO[c][l] ?? NOMBRE_CIELO[c].es}</span>
              </button>
            ))}
          </div>
          <Comprobar listo={parte.every(p => puestos[p.id])} onClick={() => onResponder(puestos)} tr={tr} />
        </>
      )}
    </>
  )
}

// ── Alertas ─────────────────────────────────────────────────────────────
function Alertas({ r, revelado, elegida, onResponder, tr, l }) {
  const { fen, provincias } = r.datos
  const A = ALERTAS[fen]
  const [niv, setNiv] = useState(() => Object.fromEntries(provincias.map(p => [p.id, 0])))
  const actual = revelado ? elegida ?? {} : niv
  const colores = Object.fromEntries(provincias.map(p => [p.id, COLOR_AVISO[NIVELES_AVISO[actual[p.id] ?? 0]]]))
  const sube = id => { if (!revelado) setNiv(x => ({ ...x, [id]: ((x[id] ?? 0) + 1) % 4 })) }
  const nombres = { verde: T('sin aviso', 'no warning', 'sense avís'), amarillo: T('amarillo', 'yellow', 'groc'), naranja: T('naranja', 'orange', 'taronja'), rojo: T('rojo', 'red', 'vermell') }
  return (
    <>
      <div className="flex flex-wrap justify-center gap-1.5 mb-2 text-[11px] font-bold">
        {NIVELES_AVISO.map((n, i) => (
          <span key={n} className="rounded-lg px-2 py-1 text-black" style={{ background: COLOR_AVISO[n] }}>
            {nombres[n][l] ?? nombres[n].es}{i > 0 ? ` ≥ ${A.umbrales[i - 1]} ${A.unidad}` : ` < ${A.umbrales[0]}`}
          </span>
        ))}
      </div>
      <MapaMeteo provincias={colores} onProvincia={sube}>
        {provincias.map(p => {
          const [x, y0] = xyDe(p.ciudad)
          const y = y0 + 22 // debajo de la ciudad, para no tapar provincias pequeñas
          const bien = revelado && (actual[p.id] ?? 0) === nivelAviso(fen, p.valor)
          return (
            <g key={p.id} onClick={() => sube(p.id)} style={{ cursor: revelado ? 'default' : 'pointer' }}>
              <rect x={x - 34} y={y - 15} width="68" height="26" rx="8" fill="#0B1220" fillOpacity="0.85" stroke={revelado ? (bien ? '#22C55E' : '#F87171') : '#F8FAFC'} strokeWidth={revelado ? 3 : 1.2} />
              <text x={x} y={y + 4} textAnchor="middle" fontSize="15" fontWeight="900" fill="#F8FAFC">{p.valor} {A.unidad === 'km/h' ? '' : A.unidad}</text>
              {revelado && !bien && <circle cx={x + 40} cy={y - 2} r="9" fill={COLOR_AVISO[NIVELES_AVISO[nivelAviso(fen, p.valor)]]} stroke="#0B1220" strokeWidth="2" />}
            </g>
          )
        })}
      </MapaMeteo>
      {!revelado && (
        <>
          <p className="text-white/50 text-xs text-center mt-2">{tr(T(`${A.nombre.es} (${A.unidad}). Cada toque cambia el color.`, `${A.nombre.en} (${A.unidad}). Each tap changes the colour.`, `${A.nombre.ca} (${A.unidad}). Cada toc canvia el color.`))}</p>
          <Comprobar listo onClick={() => onResponder(niv)} tr={tr} texto={tr(T('Emitir los avisos', 'Issue the warnings', 'Emetre els avisos'))} />
        </>
      )}
    </>
  )
}

// ── Isobaras: dónde sopla más ───────────────────────────────────────────
function Viento({ r, revelado, elegida, onResponder, tr }) {
  const { campo, ciudades } = r.datos
  const [sel, setSel] = useState(null)
  const actual = revelado ? elegida : sel
  return (
    <>
      <MapaMeteo>
        <Isobaras campo={campo} />
        {ciudades.map(id => (
          <Ciudad key={id} id={id} activa={actual === id}
            marca={revelado ? (id === r.bueno ? '#22C55E' : id === actual ? '#F87171' : null) : null}
            onClick={revelado ? undefined : () => setSel(id)} />
        ))}
        {revelado && ciudades.map(id => { const w = vientoEn(campo, ...xyDe(id)); return <Flecha key={id} x={xyDe(id)[0]} y={xyDe(id)[1]} ang={w.ang} largo={18 + w.kmh * 0.6} color="#38BDF8" /> })}
      </MapaMeteo>
      {!revelado && <Comprobar listo={!!sel} onClick={() => onResponder(sel)} tr={tr} />}
    </>
  )
}

// ── Predice el viento ───────────────────────────────────────────────────
function Direccion({ r, revelado, elegida, onResponder, tr }) {
  const { campo, ciudad } = r.datos
  const [i, setI] = useState(6) // norte
  const [x, y] = xyDe(ciudad)
  const rumbo = revelado ? elegida : RUMBOS[i]
  const angDe = ru => RUMBOS.indexOf(ru) * (Math.PI / 4)
  // Al corregir, flechitas por todo el mapa: se ve el giro alrededor de B y A
  const campoFlechas = useMemo(() => {
    const out = []
    for (let yy = VISTA.y + 40; yy < VISTA.y + VISTA.h; yy += 75) for (let xx = VISTA.x + 40; xx < VISTA.x + VISTA.w; xx += 75) {
      const w = vientoEn(campo, xx, yy); if (w.kmh >= 8) out.push([xx, yy, w.ang, w.kmh])
    }
    return out
  }, [campo])
  return (
    <>
      <div className="grid grid-cols-2 gap-2 mb-2">
        {[['B', '#F87171', T('Borrasca: el viento gira al revés que las agujas del reloj', 'Low: the wind turns anticlockwise', 'Borrasca: el vent gira al revés de les agulles del rellotge'), 'M30 8a14 14 0 1 0 13 9'],
          ['A', '#60A5FA', T('Anticiclón: gira como las agujas del reloj', 'High: it turns clockwise', 'Anticicló: gira com les agulles del rellotge'), 'M14 8a14 14 0 1 1 -13 9']].map(([L, col, txt, d]) => (
          <div key={L} className="rounded-xl bg-white/[0.05] border border-white/10 px-2 py-1.5 flex items-center gap-2">
            <svg viewBox="-16 -4 64 40" className="w-12 h-9 shrink-0" aria-hidden="true">
              <path d={d} transform="translate(-6 0)" fill="none" stroke={col} strokeWidth="3" />
              <path d={L === 'B' ? 'M37 17l6 1-3 5' : 'M-7 17l-6 1 3 5'} transform="translate(-6 0)" fill="none" stroke={col} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <text x="8" y="24" textAnchor="middle" fontSize="18" fontWeight="900" fill={col}>{L}</text>
            </svg>
            <span className="text-white/75 text-[11.5px] leading-snug">{tr(txt)}</span>
          </div>
        ))}
      </div>
      <MapaMeteo>
        <Isobaras campo={campo} />
        {revelado && campoFlechas.map(([xx, yy, a, k], j) => <Flecha key={j} x={xx} y={yy} ang={a} color="#7DD3FC" largo={14 + k * 0.25} />)}
        <Ciudad id={ciudad} activa />
        {revelado && <Flecha x={x} y={y} ang={angDe(r.validos[0])} color="#22C55E" largo={60} />}
        <Flecha x={x} y={y} ang={angDe(rumbo)} color={revelado ? (r.validos.includes(rumbo) ? '#22C55E' : '#F87171') : '#FBBF24'} />
      </MapaMeteo>
      {!revelado && (
        <>
          <p className="text-white/55 text-xs text-center mt-2">{tr(T('El viento sopla casi paralelo a las isobaras', 'The wind blows almost parallel to the isobars', 'El vent bufa gairebé paral·lel a les isòbares'))}</p>
          <div className="grid grid-cols-2 gap-1.5 mt-1">
            <button type="button" onClick={() => setI(k => (k + 7) % 8)} className="h-12 rounded-xl bg-white/10 text-white font-black text-xl" aria-label={tr(T('Girar a la izquierda', 'Turn left', 'Girar a l’esquerra'))}>⟲</button>
            <button type="button" onClick={() => setI(k => (k + 1) % 8)} className="h-12 rounded-xl bg-white/10 text-white font-black text-xl" aria-label={tr(T('Girar a la derecha', 'Turn right', 'Girar a la dreta'))}>⟳</button>
          </div>
          <p className="text-white/60 text-xs text-center mt-1">{tr(T('Sopla hacia', 'Blowing towards', 'Bufa cap a'))} {tr(NOMBRE_RUMBO[RUMBOS[i]])}</p>
          <Comprobar listo onClick={() => onResponder(RUMBOS[i])} tr={tr} />
        </>
      )}
    </>
  )
}

// ── Dibuja la isobara ───────────────────────────────────────────────────
function Dibuja({ r, revelado, elegida, onResponder, tr }) {
  const { campo, nivel, puntos } = r.datos
  const [sel, setSel] = useState([])
  const actual = revelado ? elegida ?? [] : sel
  const toca = id => { if (!revelado) setSel(s => (s.includes(id) ? s.filter(x => x !== id) : [...s, id])) }
  return (
    <>
      <MapaMeteo>
        {revelado && <Isobaras campo={campo} tenue />}
        {revelado && <Isobaras campo={campo} solo={nivel} />}
        {puntos.map(p => {
          const marcado = actual.includes(p.id)
          const color = revelado ? (p.en ? '#22C55E' : marcado ? '#F87171' : '#94A3B8') : marcado ? '#FBBF24' : '#F8FAFC'
          return (
            <g key={p.id} onClick={() => toca(p.id)} style={{ cursor: revelado ? 'default' : 'pointer' }}>
              <circle cx={p.x} cy={p.y} r="22" fill="transparent" />
              <circle cx={p.x} cy={p.y} r={marcado ? 8 : 6} fill={color} stroke="#0B1220" strokeWidth="2" />
              <text x={p.x} y={p.y - 12} textAnchor="middle" fontSize="14" fontWeight="900" fill={color} stroke="#0B1220" strokeWidth="3.5" paintOrder="stroke">{p.p}</text>
            </g>
          )
        })}
      </MapaMeteo>
      {!revelado && <Comprobar listo={sel.length > 0} onClick={() => onResponder(sel)} tr={tr} texto={tr(T(`Trazar la de ${nivel} hPa`, `Draw the ${nivel} hPa line`, `Traçar la de ${nivel} hPa`))} />}
    </>
  )
}

// ── Excursión ───────────────────────────────────────────────────────────
function Excursion({ r, revelado, elegida, onResponder, tr }) {
  const { ciudades, tabla } = r.datos
  const [sel, setSel] = useState(null)
  const actual = revelado ? elegida : sel
  const R = REGLAS_EXCURSION
  return (
    <>
      <div className="rounded-xl bg-sky-500/10 border border-sky-400/30 px-3 py-2 mb-2 text-[12.5px] text-white/80">
        {tr(T(`Reglas: lluvia por debajo del ${R.lluviaMax} %, viento por debajo de ${R.vientoMax} km/h y entre ${R.tMin} y ${R.tMax} °C.`, `Rules: rain below ${R.lluviaMax}%, wind below ${R.vientoMax} km/h and between ${R.tMin} and ${R.tMax} °C.`, `Regles: pluja per sota del ${R.lluviaMax} %, vent per sota de ${R.vientoMax} km/h i entre ${R.tMin} i ${R.tMax} °C.`))}
      </div>
      <div className="rounded-2xl border border-white/10 overflow-hidden">
        <div className="grid grid-cols-[72px_repeat(4,1fr)] bg-white/[0.06] text-white/60 text-[11px] font-bold">
          <span />{FRANJAS.map(h => <span key={h} className="text-center py-1">{h}:00</span>)}
        </div>
        {ciudades.map((id, i) => (
          <div key={id} className="grid grid-cols-[72px_repeat(4,1fr)] border-t border-white/10">
            <span className="text-white text-[12px] font-bold px-1.5 self-center leading-tight">{nombre(id)}</span>
            {tabla[i].map((f, j) => {
              const clave = `${i}:${j}`
              const bueno = revelado && clave === r.bueno
              const mal = revelado && clave === actual && clave !== r.bueno
              return (
                <button key={j} type="button" disabled={revelado} onClick={() => setSel(clave)}
                  className={`flex flex-col items-center py-1 border-l border-white/10 ${bueno ? 'bg-green-500/25' : mal ? 'bg-red-500/25' : actual === clave ? 'bg-amber-400/25' : 'hover:bg-white/[0.06]'}`}>
                  <IconoCielo cielo={cieloDe(f.lluvia)} className="w-7 h-7" />
                  <span className="text-white text-[12px] font-black tabular-nums">{f.temp}°</span>
                  <span className="text-sky-300 text-[10px] tabular-nums">💧{f.lluvia}%</span>
                  <span className="text-white/60 text-[10px] tabular-nums">{f.viento} km/h</span>
                </button>
              )
            })}
          </div>
        ))}
      </div>
      {!revelado && <Comprobar listo={!!sel} onClick={() => onResponder(sel)} tr={tr} texto={tr(T('¡Nos vamos!', 'Let’s go!', 'Som-hi!'))} />}
    </>
  )
}

// ── Compara mapas ───────────────────────────────────────────────────────
function Compara({ r, revelado, elegida, onResponder, tr }) {
  const { ciudades, hoy, manana } = r.datos
  const [dia, setDia] = useState('hoy')
  const [sel, setSel] = useState(null)
  const actual = revelado ? elegida : sel
  const temps = dia === 'hoy' ? hoy : manana
  return (
    <>
      <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-white/[0.06] border border-white/10 mb-2">
        {[['hoy', T('Hoy', 'Today', 'Avui')], ['manana', T('Mañana', 'Tomorrow', 'Demà')]].map(([k, t]) => (
          <button key={k} type="button" onClick={() => setDia(k)} className={`py-2 rounded-lg text-sm font-black ${dia === k ? 'bg-white text-black' : 'text-white/60'}`}>{tr(t)}</button>
        ))}
      </div>
      <MapaMeteo>
        {ciudades.map((id, i) => {
          const [x, y] = xyDe(id)
          return (
            <g key={id}>
              <Ciudad id={id} activa={actual === id} marca={revelado ? (id === r.bueno ? '#22C55E' : id === actual ? '#F87171' : null) : null}
                onClick={revelado ? undefined : () => setSel(id)} />
              <text x={x} y={y - 12} textAnchor="middle" fontSize="20" fontWeight="900" fill={dia === 'hoy' ? '#FDE68A' : '#FCA5A5'} stroke="#0B1220" strokeWidth="4" paintOrder="stroke" pointerEvents="none">
                {revelado ? `${hoy[i]}→${manana[i]}°` : `${temps[i]}°`}
              </text>
            </g>
          )
        })}
      </MapaMeteo>
      {!revelado && <Comprobar listo={!!sel} onClick={() => onResponder(sel)} tr={tr} />}
    </>
  )
}

// ── Frente frío ─────────────────────────────────────────────────────────
function lineaFrente(p0, n, desplaza = 0) {
  const t = [-n[1], n[0]]
  const c = [p0[0] + n[0] * desplaza, p0[1] + n[1] * desplaza]
  const a = [c[0] - t[0] * 900, c[1] - t[1] * 900], b = [c[0] + t[0] * 900, c[1] + t[1] * 900]
  return { a, b, t, c }
}
function Frente({ p0, n, desplaza = 0, discontinuo = false }) {
  const { a, b, t } = lineaFrente(p0, n, desplaza)
  const tri = []
  for (let k = -900; k <= 900; k += 44) {
    const m = [p0[0] + n[0] * desplaza + t[0] * k, p0[1] + n[1] * desplaza + t[1] * k]
    tri.push(`M${m[0] - t[0] * 9} ${m[1] - t[1] * 9}L${m[0] + n[0] * 13} ${m[1] + n[1] * 13}L${m[0] + t[0] * 9} ${m[1] + t[1] * 9}Z`)
  }
  return (
    <g pointerEvents="none" opacity={discontinuo ? 0.85 : 1}>
      <path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#3B82F6" strokeWidth="4" strokeDasharray={discontinuo ? '10 8' : undefined} />
      {!discontinuo && <path d={tri.join('')} fill="#3B82F6" />}
    </g>
  )
}
function FrenteFrio({ r, revelado, elegida, onResponder, tr }) {
  const { p0, n, detras, temps } = r.datos
  const [sel, setSel] = useState([])
  const actual = revelado ? elegida ?? [] : sel
  const toca = id => { if (!revelado) setSel(s => (s.includes(id) ? s.filter(x => x !== id) : [...s, id])) }
  // Al corregir, el lado del aire frío sombreado (detrás del frente)
  const zonaFria = (() => { const L = lineaFrente(p0, n, 0), M = lineaFrente(p0, n, -900); return `M${L.a.join(' ')}L${L.b.join(' ')}L${M.b.join(' ')}L${M.a.join(' ')}Z` })()
  return (
    <>
      <MapaMeteo>
        {revelado && <path d={zonaFria} fill="#3B82F6" fillOpacity="0.16" pointerEvents="none" />}
        <Frente p0={p0} n={n} />
        {CIUDADES.map(c => {
          const m = actual.includes(c.id)
          return (
            <g key={c.id}>
              <Ciudad id={c.id} activa={m} onClick={revelado ? undefined : () => toca(c.id)}
                marca={revelado ? (detras.includes(c.id) ? (m ? '#22C55E' : '#FBBF24') : m ? '#F87171' : null) : m ? '#FBBF24' : null} />
              {revelado && <text x={c.xy[0]} y={c.xy[1] - 12} textAnchor="middle" fontSize="16" fontWeight="900" fill={detras.includes(c.id) ? '#93C5FD' : '#FDE68A'} stroke="#0B1220" strokeWidth="3.5" paintOrder="stroke" pointerEvents="none">{temps[c.id]}°</text>}
            </g>
          )
        })}
      </MapaMeteo>
      {!revelado && (
        <>
          <p className="text-white/55 text-xs text-center mt-2">{tr(T('Pista: los triángulos apuntan hacia donde avanza el frente', 'Hint: the triangles point the way the front is moving', 'Pista: els triangles apunten cap on avança el front'))}</p>
          <Comprobar listo={sel.length > 0} onClick={() => onResponder(sel)} tr={tr} />
        </>
      )}
    </>
  )
}

// ── Mapa del tiempo de siempre, sobre el mapa real ──────────────────────
function MapaClasico({ r, revelado, elegida, onResponder, tr }) {
  const { tiempo } = r.datos
  const [sel, setSel] = useState(null)
  const actual = revelado ? elegida : sel
  return (
    <>
      <MapaMeteo>
        {Object.entries(tiempo).map(([id, t]) => {
          const [x, y] = xyDe(id)
          const opcion = r.opciones.includes(id)
          return (
            <g key={id}>
              <CieloEn cielo={t.cielo} x={x} y={y - 32} size={62} />
              <text x={x + 30} y={y - 20} fontSize="21" fontWeight="900" fill="#FDE68A" stroke="#0B1220" strokeWidth="3.5" paintOrder="stroke" pointerEvents="none">{t.temp}°</text>
              <Ciudad id={id} rotulo={opcion} activa={actual === id}
                marca={revelado ? (id === r.bueno ? '#22C55E' : id === actual ? '#F87171' : null) : null}
                onClick={!revelado && opcion ? () => setSel(id) : undefined} />
            </g>
          )
        })}
      </MapaMeteo>
      {!revelado && <Comprobar listo={!!sel} onClick={() => onResponder(sel)} tr={tr} />}
    </>
  )
}

const VISTAS = { tormenta: Tormenta, presenta: Presenta, alertas: Alertas, viento: Viento, direccion: Direccion, dibuja: Dibuja, excursion: Excursion, compara: Compara, frente: FrenteFrio, mapa: MapaClasico }
export const esMisionMeteo = r => r.tipo in VISTAS

export default function PreguntaMeteo({ ronda: r, revelado, elegida, onResponder, enunciado = null }) {
  const { tr, lang } = useLang()
  const l = lang === 'en' ? 'en' : lang === 'ca' ? 'ca' : 'es'
  const V = VISTAS[r.tipo]
  const ok = revelado && esCorrectaMeteo(r, elegida)
  return (
    <div className="w-full">
      <p className="text-white font-bold text-center mb-2 leading-snug">{enunciado ?? (r.tipo === 'mapa' ? tr(PREGUNTAS_MAPA[r.datos.pregunta]) : enunciadoMeteo(r, l))}</p>
      <V r={r} revelado={revelado} elegida={elegida} onResponder={onResponder} tr={tr} l={l} />
      {revelado && (
        <p className={`mt-3 text-sm rounded-xl px-3 py-2.5 border ${ok ? 'bg-green-500/10 border-green-500/30 text-white/85' : 'bg-red-500/10 border-red-500/30 text-white/85'}`}>💡 {r.tipo === 'mapa' ? explicacionClasica(r, l) : explicacionMeteo(r, l)}</p>
      )}
    </div>
  )
}

export { VISTA }
