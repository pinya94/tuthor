// El borde de placa dibujado como un bloque de tierra recortado, en 3D: delante
// el corte (agua, corteza, placa y manto) y encima la superficie (mar o campo).
//
// Antes de corregir las placas van planas y solo se mecen hacia donde dicen las
// flechas: el relieve (dorsal, rift, fosa, volcanes, cordillera) y la placa que
// se hunde darían la respuesta. Al corregir se ve el proceso entero, en
// movimiento: la geometría de cada escena depende de t (0 = plana, 1 = formada).
import { useEffect, useId, useState } from 'react'
import { ESCENARIOS } from '../../lib/placasMovimiento'

const X0 = 8, X1 = 288, XM = 148 // corte: borde izquierdo, derecho y centro
const DX = 24, DY = -34 // hacia el fondo
const MAR = 84, FONDO = 106, OC_COR = 114, OC_BOT = 132 // oceánica
const TIERRA = 78, CO_COR = 122, CO_BOT = 140 // continental
const BASE = 208
const DURACION = 2400

const C = {
  hierba: '#6BB35A', hierbaOsc: '#3F7F3B', arena: '#E7CF94',
  cont: '#C08A4E', contEstrato: '#8F5F2E', contLito: '#7A5230', contLado: '#7D5427', contLitoLado: '#4F351E',
  fondo: '#8C9AAE', fondoClaro: '#A9B5C6', fondoOsc: '#66748A',
  oc: '#64748B', ocFranja: '#8595AB', ocLito: '#414D61', ocLado: '#3F4B5F', ocLitoLado: '#2A3342',
  mar: '#38A9E0', marFrente: '#1E78BE', marLado: '#14578F', espuma: '#E0F4FF',
  roca: '#A39A90', rocaOsc: '#6C635B', nieve: '#F8FAFC',
  lava: '#FF7A1A', lavaViva: '#FFD166', flecha: '#FFFFFF', duda: '#FCD34D',
}

const lerp = (a, b, t) => a + (b - a) * t
const P = (x, y, d = 0) => [x + DX * d, y + DY * d]
const n1 = v => Math.round(v * 10) / 10
const pts = xs => xs.map(([x, y]) => `${n1(x)},${n1(y)}`).join(' ')
const linea = xs => `M${xs.map(([x, y]) => `${n1(x)} ${n1(y)}`).join(' L')}`
const Poli = ({ p, ...resto }) => <polygon points={pts(p)} {...resto} />

const CSS = `
.pl-izq-div{animation:pl-izq 1.8s ease-in-out infinite alternate}
.pl-der-div{animation:pl-der 1.8s ease-in-out infinite alternate}
.pl-izq-conv{animation:pl-izq 1.8s ease-in-out infinite alternate-reverse}
.pl-der-conv{animation:pl-der 1.8s ease-in-out infinite alternate-reverse}
.pl-izq-transf{animation:pl-atras 1.8s ease-in-out infinite alternate}
.pl-der-transf{animation:pl-delante 1.8s ease-in-out infinite alternate}
.pl-ola{animation:pl-ola 2.6s ease-in-out infinite alternate}
.pl-humo{animation:pl-humo 2.8s ease-out infinite;transform-box:fill-box;transform-origin:center}
.pl-magma{animation:pl-magma 1.1s linear infinite}
.pl-cinta{animation:pl-cinta 1.6s linear infinite}
.pl-onda{animation:pl-onda 1.6s ease-out infinite;transform-box:fill-box;transform-origin:center}
.pl-tiembla{animation:pl-tiembla .28s linear infinite}
@keyframes pl-izq{from{transform:translateX(0)}to{transform:translateX(-4px)}}
@keyframes pl-der{from{transform:translateX(0)}to{transform:translateX(4px)}}
@keyframes pl-atras{from{transform:translate(0,0)}to{transform:translate(4px,-5.6px)}}
@keyframes pl-delante{from{transform:translate(0,0)}to{transform:translate(-4px,5.6px)}}
@keyframes pl-ola{from{transform:translateX(-3px)}to{transform:translateX(3px)}}
@keyframes pl-humo{0%{transform:translate(0,0) scale(.5);opacity:.75}100%{transform:translate(9px,-17px) scale(1.7);opacity:0}}
@keyframes pl-magma{to{stroke-dashoffset:-11}}
@keyframes pl-cinta{to{stroke-dashoffset:-20}}
@keyframes pl-onda{0%{transform:scale(.3);opacity:.95}100%{transform:scale(1.5);opacity:0}}
@keyframes pl-tiembla{0%,100%{transform:translateX(0)}25%{transform:translateX(-.8px)}75%{transform:translateX(.8px)}}
@media (prefers-reduced-motion:reduce){[class^="pl-"]{animation:none}}
`

// De 0 a 1 cuando se corrige. El temporizador es la red por si la pestaña está
// en segundo plano y el navegador no pinta fotogramas.
function useProceso(activo) {
  const [t, setT] = useState(0)
  useEffect(() => {
    if (!activo) return
    const quieto = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    let raf, ini
    const paso = ahora => {
      ini ??= ahora
      const u = quieto ? 1 : Math.min(1, (ahora - ini) / DURACION)
      setT(u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u))
      if (u < 1) raf = requestAnimationFrame(paso)
    }
    raf = requestAnimationFrame(paso)
    const red = setTimeout(() => { cancelAnimationFrame(raf); setT(1) }, DURACION + 400)
    return () => { cancelAnimationFrame(raf); clearTimeout(red) }
  }, [activo])
  return activo ? t : 0
}

// ── Piezas ────────────────────────────────────────────────────────────────

// El suelo que va de un perfil del corte hasta el fondo del bloque. Las cuestas
// que dan la espalda (suben mucho hacia la derecha) no se ven.
function Suelo({ perfil, claro, medio, oscuro }) {
  return perfil.slice(1).map(([x2, y2], i) => {
    const [x1, y1] = perfil[i]
    const sube = (y1 - y2) / Math.max(0.01, x2 - x1)
    if (sube > 1.4) return null
    const c = sube > 0.05 ? claro : sube < -0.05 ? oscuro : medio
    return <Poli key={i} p={[[x1, y1], [x2, y2], P(x2, y2, 1), P(x1, y1, 1)]} fill={c} stroke={c} strokeWidth="0.5" />
  })
}

// La cara derecha de una capa.
const Lado = ({ x, y1, y2, fill }) => <Poli p={[[x, y1], P(x, y1, 1), P(x, y2, 1), [x, y2]]} fill={fill} />

const Arbol = ({ x, d, e = 1 }) => {
  const [a, b] = P(x, TIERRA, d)
  return (
    <g>
      <ellipse cx={a + 2} cy={b} rx={5 * e} ry={1.6 * e} fill="#000" opacity="0.2" />
      <rect x={a - 0.9} y={b - 4 * e} width="1.8" height={4 * e} fill="#6B4423" />
      <Poli p={[[a - 4.5 * e, b - 3 * e], [a, b - 13 * e], [a + 4.5 * e, b - 3 * e]]} fill="#2F7D43" />
      <Poli p={[[a, b - 13 * e], [a + 4.5 * e, b - 3 * e], [a, b - 3 * e]]} fill="#1F5F33" />
    </g>
  )
}

const Barco = ({ x, d }) => {
  const [a, b] = P(x, MAR, d)
  return (
    <g className="pl-ola">
      <Poli p={[[a - 8, b - 3], [a + 8, b - 3], [a + 5, b + 1], [a - 5, b + 1]]} fill="#B4532A" />
      <Poli p={[[a - 1, b - 4], [a - 1, b - 16], [a + 7, b - 4]]} fill="#F8FAFC" />
      <Poli p={[[a - 2, b - 4], [a - 2, b - 13], [a - 7, b - 4]]} fill="#CBD5E1" />
    </g>
  )
}

const Olas = ({ xs }) => xs.map(([x, d], i) => {
  const [a, b] = P(x, MAR, d)
  return <path key={i} className="pl-ola" d={`M${n1(a - 6)} ${n1(b)} q3 -2.4 6 0 q3 2.4 6 0`} stroke={C.espuma} strokeWidth="1.2" fill="none" opacity="0.6" strokeLinecap="round" />
})

const Humo = ({ x, y }) => [0, 0.9, 1.8].map(s => (
  <circle key={s} className="pl-humo" style={{ animationDelay: `-${s}s` }} cx={x} cy={y - 4} r="4.5" fill="#CBD5E1" />
))

// Volcán: crece desde su base. `cortado`: está en el borde del corte y se le ve
// la chimenea por dentro.
function Volcan({ x, y, h, w, t, nieve, cortado }) {
  if (t < 0.03) return null
  const H = h * t, W = w * (0.45 + 0.55 * t), cima = y - H
  const pie = cortado ? 0 : W * 0.16
  return (
    <g>
      {t > 0.85 && <Humo x={x} y={cima} />}
      <path d={`M${n1(x - W)} ${y} Q${n1(x - W * 0.35)} ${n1(y - H * 0.35)} ${x - 4} ${n1(cima)} L${x + 4} ${n1(cima)} Q${n1(x + W * 0.35)} ${n1(y - H * 0.35)} ${n1(x + W)} ${y} Q${x} ${n1(y + 2 * pie)} ${n1(x - W)} ${y} Z`} fill={C.roca} />
      <path d={`M${x + 1} ${n1(cima)} L${x + 4} ${n1(cima)} Q${n1(x + W * 0.35)} ${n1(y - H * 0.35)} ${n1(x + W)} ${y} Q${n1(x + W / 2)} ${n1(y + pie)} ${n1(x + W * 0.2)} ${n1(y + pie)} Z`} fill={C.rocaOsc} />
      {nieve && <path d={`M${x - 4} ${n1(cima)} L${x + 4} ${n1(cima)} L${n1(x + W * 0.26)} ${n1(cima + H * 0.34)} L${n1(x + W * 0.1)} ${n1(cima + H * 0.24)} L${x} ${n1(cima + H * 0.38)} L${n1(x - W * 0.12)} ${n1(cima + H * 0.24)} L${n1(x - W * 0.26)} ${n1(cima + H * 0.34)} Z`} fill={C.nieve} />}
      {cortado && <path d={`M${x} ${y + 1} L${x} ${n1(cima)}`} stroke={C.lava} strokeWidth="5" />}
      <ellipse cx={x} cy={cima} rx="4.6" ry="1.9" fill={C.lava} />
      <path d={`M${x - 1} ${n1(cima + 1)} q-4 ${n1(H * 0.2)} -3 ${n1(H * 0.42)}`} stroke={C.lava} strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </g>
  )
}

// Montaña plegada, con nieve y sin cráter.
function Pico({ x, d, h, w, t }) {
  if (t < 0.03) return null
  const [a, b] = P(x, TIERRA, d)
  const H = h * t
  return (
    <g>
      <Poli p={[[a - w, b], [a - w * 0.5, b - H * 0.5], [a - w * 0.32, b - H * 0.6], [a, b - H], [a + w * 0.36, b - H * 0.58], [a + w * 0.55, b - H * 0.44], [a + w, b]]} fill={C.roca} />
      <Poli p={[[a, b - H], [a + w * 0.36, b - H * 0.58], [a + w * 0.55, b - H * 0.44], [a + w, b], [a + w * 0.1, b], [a + w * 0.16, b - H * 0.45]]} fill={C.rocaOsc} />
      <Poli p={[[a, b - H], [a + w * 0.36, b - H * 0.58], [a + w * 0.16, b - H * 0.64], [a + w * 0.04, b - H * 0.5], [a - w * 0.12, b - H * 0.66], [a - w * 0.32, b - H * 0.6]]} fill={C.nieve} />
    </g>
  )
}

// Magma que sube: un camino encendido con burbujas en marcha.
const Magma = ({ d, t, ancho = 5 }) => (
  <g opacity={Math.max(0, (t - 0.45) / 0.55)}>
    <path d={d} stroke={C.lava} strokeWidth={ancho} fill="none" strokeLinecap="round" />
    <path className="pl-magma" d={d} stroke={C.lavaViva} strokeWidth={ancho * 0.5} strokeDasharray="1 10" fill="none" strokeLinecap="round" />
  </g>
)

const FlechaPlana = ({ x, y, dir }) => {
  const s = dir === 'r' ? 1 : -1
  return <Poli p={[[x - 26 * s, y - 4], [x + 8 * s, y - 4], [x + 8 * s, y - 11], [x + 26 * s, y], [x + 8 * s, y + 11], [x + 8 * s, y + 4], [x - 26 * s, y + 4]]} fill={C.flecha} stroke="#0b1226" strokeWidth="1.5" strokeLinejoin="round" />
}
// Flecha tumbada sobre la placa: hacia el fondo o hacia quien mira.
const FlechaSuelo = ({ x, y, atras }) => {
  const f = d => (atras ? d : 1 - d)
  const q = (dx, d) => P(x + dx, y, f(d))
  return <Poli p={[q(-5, 0.02), q(-5, 0.5), q(-14, 0.5), q(0, 1.02), q(14, 0.5), q(5, 0.5), q(5, 0.02)]} fill={C.flecha} stroke="#0b1226" strokeWidth="1.5" strokeLinejoin="round" />
}

const Nombre = ({ x, y, children }) => (
  <text x={x} y={y} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#FFFFFF" stroke="#0b1226" strokeWidth="3" strokeLinejoin="round" style={{ paintOrder: 'stroke' }}>{children}</text>
)
// Rótulo de lo que se ha formado, con una raya hasta su sitio.
function Rotulo({ x, y, a, children }) {
  const w = String(children).length * 5.9 + 14
  return (
    <g>
      {a && <><line x1={x} y1={y} x2={a[0]} y2={a[1]} stroke={C.duda} strokeWidth="1.3" /><circle cx={a[0]} cy={a[1]} r="2" fill={C.duda} /></>}
      <rect x={x - w / 2} y={y - 8} width={w} height="16" rx="8" fill="#0b1226" stroke={C.duda} strokeWidth="1" />
      <text x={x} y={y + 3.7} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#FDE68A">{children}</text>
    </g>
  )
}

const Manto = ({ id, nombres, mini }) => (
  <g>
    <Lado x={X1} y1={104} y2={BASE} fill="#6B230C" />
    <rect x={X0} y="104" width={X1 - X0} height={BASE - 104} fill={`url(#${id}m)`} />
    {/* Corrientes del manto, muy suaves */}
    {[[60, 172], [148, 184], [236, 172]].map(([x, y]) => (
      <path key={x} d={`M${x - 26} ${y} q13 -11 26 0 t26 0`} stroke="#FDBA74" strokeWidth="2" fill="none" opacity="0.22" strokeLinecap="round" />
    ))}
    {!mini && <text x="16" y="201" fontSize="10.5" fontWeight="800" fill="#FFEDD5">{nombres.manto}</text>}
  </g>
)

// Placa plana, de x0 a x1.
function Placa({ tipo, x0, x1, carretera }) {
  const w = x1 - x0, izq = x0 < 100
  if (tipo === 'cont') {
    return (
      <g>
        <Lado x={x1} y1={TIERRA} y2={CO_COR} fill={C.contLado} />
        <Lado x={x1} y1={CO_COR} y2={CO_BOT} fill={C.contLitoLado} />
        <Suelo perfil={[[x0, TIERRA], [x1, TIERRA]]} medio={C.hierba} />
        {carretera && (
          <g>
            <Poli p={[P(x0, TIERRA, 0.3), P(x1, TIERRA, 0.3), P(x1, TIERRA, 0.62), P(x0, TIERRA, 0.62)]} fill="#374151" />
            <path d={linea([P(x0, TIERRA, 0.46), P(x1, TIERRA, 0.46)])} stroke="#FDE68A" strokeWidth="1.6" strokeDasharray="8 6" />
          </g>
        )}
        <rect x={x0} y={TIERRA} width={w} height={CO_COR - TIERRA} fill={C.cont} />
        <rect x={x0} y={CO_COR} width={w} height={CO_BOT - CO_COR} fill={C.contLito} />
        {[92, 107].map(y => <line key={y} x1={x0} x2={x1} y1={y} y2={y} stroke={C.contEstrato} strokeWidth="2.5" opacity="0.6" />)}
        <rect x={x0} y={TIERRA} width={w} height="3.5" fill={C.hierbaOsc} />
        {(izq ? [[22, 0.85], [38, 0.7], [112, 0.8], [128, 0.12]] : [[172, 0.8], [186, 0.12], [262, 0.75], [276, 0.9]]).map(([x, d]) => <Arbol key={x} x={x} d={d} />)}
      </g>
    )
  }
  return (
    <g>
      <Lado x={x1} y1={MAR} y2={FONDO} fill={C.marLado} />
      <Lado x={x1} y1={FONDO} y2={OC_COR} fill={C.ocLado} />
      <Lado x={x1} y1={OC_COR} y2={OC_BOT} fill={C.ocLitoLado} />
      <Suelo perfil={[[x0, MAR], [x1, MAR]]} medio={C.mar} />
      <rect x={x0} y={MAR} width={w} height={FONDO - MAR} fill={C.marFrente} />
      <rect x={x0} y={FONDO} width={w} height={OC_COR - FONDO} fill={C.oc} />
      <rect x={x0} y={OC_COR} width={w} height={OC_BOT - OC_COR} fill={C.ocLito} />
      <line x1={x0} x2={x1} y1={FONDO} y2={FONDO} stroke={C.fondoClaro} strokeWidth="2" />
      <line x1={x0} x2={x1} y1={MAR} y2={MAR} stroke={C.espuma} strokeWidth="1.5" opacity="0.8" />
      <Olas xs={izq ? [[34, 0.25], [70, 0.7], [118, 0.35]] : [[176, 0.6], [214, 0.25], [262, 0.7]]} />
      <Barco x={izq ? 88 : 236} d={0.5} />
    </g>
  )
}

// ── Lo que se forma ───────────────────────────────────────────────────────

// La placa que se hunde: va plana hasta x = 112 y luego se dobla cada vez más.
function curvaLosa(t) {
  const a = [112, FONDO], b = [lerp(124, 142, t), FONDO], c = [lerp(135, 162, t), lerp(FONDO, 130, t)], e = [lerp(146, 214, t), lerp(FONDO, 204, t)]
  const arriba = [[X0, FONDO]], normales = [[0, 1]]
  for (let i = 0; i <= 24; i++) {
    const u = i / 24, v = 1 - u
    arriba.push([0, 1].map(k => v * v * v * a[k] + 3 * v * v * u * b[k] + 3 * v * u * u * c[k] + u * u * u * e[k]))
    const g = [0, 1].map(k => 3 * v * v * (b[k] - a[k]) + 6 * v * u * (c[k] - b[k]) + 3 * u * u * (e[k] - c[k]))
    const m = Math.hypot(...g) || 1
    normales.push([-g[1] / m, g[0] / m])
  }
  const a_ = h => arriba.map(([x, y], i) => [x + normales[i][0] * h, y + normales[i][1] * h])
  return { arriba, medio: a_(4), corteza: a_(8), abajo: a_(26) }
}

function Losa({ t, id }) {
  const { arriba, medio, corteza, abajo } = curvaLosa(t)
  return (
    <g clipPath={`url(#${id}c)`}>
      <Poli p={[...corteza, ...[...abajo].reverse()]} fill={C.ocLito} />
      <Poli p={[...arriba, ...[...corteza].reverse()]} fill={C.oc} />
      {/* Franjas que avanzan: se ve cómo la placa entra y baja */}
      <path className="pl-cinta" d={linea(medio)} stroke={C.ocFranja} strokeWidth="7" strokeDasharray="9 11" fill="none" />
      <path d={linea(arriba)} stroke={C.fondoClaro} strokeWidth="1.5" fill="none" />
    </g>
  )
}

function OceanoContinente({ t, id }) {
  const costa = lerp(148, 160, t), orilla = lerp(148, 156, t), fosaX = lerp(148, 138, t), fosaY = lerp(FONDO, 114, t)
  return (
    <g>
      <Lado x={X1} y1={TIERRA} y2={CO_COR} fill={C.contLado} />
      <Lado x={X1} y1={CO_COR} y2={CO_BOT} fill={C.contLitoLado} />
      <Suelo perfil={[[X0, MAR], [orilla, MAR]]} medio={C.mar} />
      <Poli p={[[orilla, MAR], P(orilla, MAR, 1), P(costa, TIERRA, 1), [costa, TIERRA]]} fill={C.arena} />
      <Suelo perfil={[[costa, TIERRA], [X1, TIERRA]]} medio={C.hierba} />
      <Olas xs={[[34, 0.25], [70, 0.7], [118, 0.35]]} />
      <Volcan x={218} y={TIERRA - 29} h={29} w={20} t={t} nieve />
      <Volcan x={243} y={TIERRA - 18} h={27} w={20} t={t} nieve />
      <Arbol x={264} d={0.3} /><Arbol x={278} d={0.7} />
      <Poli p={[[X0, MAR], [orilla, MAR], [fosaX + 2, fosaY + 2], [120, FONDO + 2], [X0, FONDO + 1]]} fill={C.marFrente} />
      <Poli p={[[costa, TIERRA], [X1, TIERRA], [X1, CO_COR], [lerp(148, 144, t), CO_COR], [fosaX, lerp(100, 113, t)]]} fill={C.cont} />
      <Poli p={[[lerp(148, 144, t), CO_COR], [X1, CO_COR], [X1, CO_BOT], [150, CO_BOT]]} fill={C.contLito} />
      {[92, 107].map((y, i) => <line key={y} x1={lerp(148, [154, 146][i], t)} x2={X1} y1={y} y2={y} stroke={C.contEstrato} strokeWidth="2.5" opacity="0.6" />)}
      <rect x={costa} y={TIERRA} width={X1 - costa} height="3.5" fill={C.hierbaOsc} />
      <Losa t={t} id={id} />
      <Magma t={t} d="M190 155 C196 143 204 138 204 120 L204 78" />
      <Volcan x={204} y={TIERRA + 2} h={42} w={28} t={t} nieve cortado />
    </g>
  )
}

function OceanoOceano({ t, id }) {
  const fosaX = lerp(148, 138, t), fosaY = lerp(FONDO, 114, t), g = lerp(148, 154, t)
  const isla = (x, d, h, w) => {
    const [a, b] = P(x, MAR, d)
    return t > 0.4 && (
      <g key={x}>
        <ellipse cx={a} cy={b + 1} rx={w * 1.25} ry={w * 0.36} fill={C.espuma} opacity="0.55" />
        <ellipse cx={a} cy={b + 0.5} rx={w * 1.05} ry={w * 0.28} fill={C.hierba} />
        <Volcan x={n1(a)} y={n1(b)} h={h} w={w} t={(t - 0.4) / 0.6} />
      </g>
    )
  }
  return (
    <g>
      <Lado x={X1} y1={MAR} y2={FONDO} fill={C.marLado} />
      <Lado x={X1} y1={FONDO} y2={OC_COR} fill={C.ocLado} />
      <Lado x={X1} y1={OC_COR} y2={OC_BOT} fill={C.ocLitoLado} />
      <Suelo perfil={[[X0, MAR], [X1, MAR]]} medio={C.mar} />
      <Olas xs={[[34, 0.25], [70, 0.7], [118, 0.35], [276, 0.35]]} />
      {/* De atrás adelante, en arco */}
      {isla(244, 0.9, 16, 11)}
      {isla(227, 0.45, 22, 14)}
      <rect x={X0} y={MAR} width={X1 - X0} height={FONDO - MAR + 9} fill={C.marFrente} />
      <Poli p={[[fosaX, fosaY], [g, FONDO], [X1, FONDO], [X1, OC_COR], [146, OC_COR]]} fill={C.oc} />
      <Poli p={[[146, OC_COR], [X1, OC_COR], [X1, OC_BOT], [150, OC_BOT]]} fill={C.ocLito} />
      <path d={linea([[fosaX, fosaY], [g, FONDO], [X1, FONDO]])} stroke={C.fondoClaro} strokeWidth="2" fill="none" />
      <line x1={X0} x2={X1} y1={MAR} y2={MAR} stroke={C.espuma} strokeWidth="1.5" opacity="0.8" />
      <Losa t={t} id={id} />
      <Magma t={t} d="M190 155 C196 143 204 140 204 126 L204 106" />
      <Volcan x={204} y={FONDO + 1} h={56} w={31} t={t} cortado />
    </g>
  )
}

function Dorsal({ t }) {
  const izq = [[X0, FONDO], [84, FONDO - 1 * t], [112, FONDO - 6 * t], [134, FONDO - 15 * t], [143, FONDO - 16 * t], [XM, FONDO - 10 * t]]
  const esp = p => [2 * XM - p[0], p[1]]
  const der = izq.map(esp).reverse()
  const baja = (xs, h) => xs.map(([x, y]) => [x, y + h])
  const litoIzq = [[X0, OC_BOT], [70, OC_BOT - 2 * t], [120, OC_BOT - 14 * t], [XM, OC_BOT - 24 * t]]
  const litoDer = litoIzq.map(esp).reverse()
  const media = h => baja(izq, h)
  return (
    <g>
      <Lado x={X1} y1={FONDO} y2={OC_COR} fill={C.ocLado} />
      <Lado x={X1} y1={OC_COR} y2={OC_BOT} fill={C.ocLitoLado} />
      <Poli p={[P(X0, MAR, 1), P(X1, MAR, 1), P(X1, FONDO, 1), P(X0, FONDO, 1)]} fill={C.marFrente} />
      <Suelo perfil={[...izq, ...der.slice(1)]} claro={C.fondoClaro} medio={C.fondo} oscuro={C.fondoOsc} />
      <path d={linea([P(XM, FONDO - 10 * t), P(XM, FONDO - 10 * t, 1)])} stroke={C.lava} strokeWidth={6 * t} strokeLinecap="round" />
      <path d={linea([P(XM, FONDO - 10 * t), P(XM, FONDO - 10 * t, 1)])} stroke={C.lavaViva} strokeWidth={2.4 * t} strokeLinecap="round" />
      {/* El mar, transparente para que se vea la cordillera de debajo */}
      <Lado x={X1} y1={MAR} y2={FONDO} fill={C.marLado} />
      <g opacity={lerp(1, 0.6, t)}><Suelo perfil={[[X0, MAR], [X1, MAR]]} medio={C.mar} /></g>
      <Poli p={[[X0, MAR], [X1, MAR], ...[...izq, ...der.slice(1)].reverse()]} fill={C.marFrente} opacity={lerp(1, 0.72, t)} />
      <line x1={X0} x2={X1} y1={MAR} y2={MAR} stroke={C.espuma} strokeWidth="1.5" opacity="0.8" />
      <Olas xs={[[34, 0.25], [66, 0.7], [226, 0.3], [262, 0.7]]} />
      <Poli p={[...baja(izq, 8), ...[...litoIzq].reverse()]} fill={C.ocLito} />
      <Poli p={[...baja(der, 8), ...[...litoDer].reverse()]} fill={C.ocLito} />
      <Poli p={[...izq, ...media(8).reverse()]} fill={C.oc} />
      <Poli p={[...der, ...baja(der, 8).reverse()]} fill={C.oc} />
      {/* Corteza nueva que sale del centro y se aleja hacia los dos lados */}
      <path className="pl-cinta" d={linea([...media(4)].reverse())} stroke={C.ocFranja} strokeWidth="7" strokeDasharray="9 11" fill="none" />
      <path className="pl-cinta" d={linea(baja(der, 4))} stroke={C.ocFranja} strokeWidth="7" strokeDasharray="9 11" fill="none" />
      <ellipse cx={XM} cy="134" rx={30 * t} ry={14 * t} fill={C.lava} opacity="0.75" />
      <ellipse cx={XM} cy="131" rx={16 * t} ry={8 * t} fill={C.lavaViva} opacity="0.85" />
      <Magma t={t} ancho={7} d={`M${XM} 134 L${XM} ${FONDO - 9}`} />
    </g>
  )
}

function Rift({ t }) {
  const izq = [[X0, TIERRA], [106, TIERRA], [113, TIERRA + 10 * t], [122, TIERRA + 10 * t], [129, TIERRA + 21 * t], [XM, TIERRA + 21 * t]]
  const esp = p => [2 * XM - p[0], p[1]]
  const perfil = [...izq, ...izq.map(esp).reverse().slice(1)]
  const abajo = (h, sube) => [[X1, h], [210, h], [172, h - sube * t], [124, h - sube * t], [86, h], [X0, h]]
  const suelo = TIERRA + 21 * t
  const [vx, vy] = P(161, suelo, 0.62)
  return (
    <g>
      <Lado x={X1} y1={TIERRA} y2={CO_COR} fill={C.contLado} />
      <Lado x={X1} y1={CO_COR} y2={CO_BOT} fill={C.contLitoLado} />
      <Suelo perfil={perfil} claro={C.cont} medio={C.hierba} oscuro="#A8743C" />
      {/* Lago alargado en el fondo del valle */}
      <Poli p={[P(134, suelo, 0.12), P(144, suelo, 0.06), P(147, suelo, 0.5), P(144, suelo, 0.95), P(136, suelo, 0.9), P(133, suelo, 0.5)]} fill={C.mar} opacity={t} />
      <Volcan x={n1(vx)} y={n1(vy)} h={26} w={13} t={t} />
      {[[22, 0.85], [40, 0.6], [92, 0.8], [212, 0.8], [262, 0.75], [276, 0.9]].map(([x, d]) => <Arbol key={x} x={x} d={d} />)}
      <Poli p={[...abajo(CO_COR, 8).reverse(), ...abajo(CO_BOT, 20)]} fill={C.contLito} />
      <Poli p={[...perfil, ...abajo(CO_COR, 8)]} fill={C.cont} />
      {[14, 28].map(h => (
        <g key={h} stroke={C.contEstrato} strokeWidth="2.5" opacity="0.6">
          {/* Los estratos bajan a saltos: cada bloque se ha hundido entero */}
          {[[X0, 109, 0], [109, 126, 10], [126, 170, 21], [170, 187, 10], [187, X1, 0]].map(([a, b, s]) => (TIERRA + h + s * t < CO_COR - 8 * t || !s) && <line key={a} x1={a} x2={b} y1={TIERRA + h + s * t} y2={TIERRA + h + s * t} />)}
        </g>
      ))}
      <path d={linea(perfil)} stroke={C.hierbaOsc} strokeWidth="3" fill="none" strokeLinejoin="round" />
      {[[106, 1], [122, 1], [190, -1], [174, -1]].map(([x, s]) => <line key={x} x1={x} y1={x === 106 || x === 190 ? TIERRA : TIERRA + 10 * t} x2={x + 12 * s} y2={CO_COR - 6 * t} stroke="#3B2410" strokeWidth="1.8" opacity={t} />)}
      <ellipse cx={XM} cy="140" rx={34 * t} ry={15 * t} fill={C.lava} opacity="0.75" />
      <ellipse cx={XM} cy="137" rx={18 * t} ry={8 * t} fill={C.lavaViva} opacity="0.85" />
      <Magma t={t} d={`M154 132 L158 ${n1(suelo + 3)}`} />
    </g>
  )
}

const ALTURAS = [[X0, 0], [84, 0], [102, 11], [116, 24], [126, 18], [146, 42], [158, 27], [172, 33], [190, 11], [212, 0], [X1, 0]]
function Cordillera({ t }) {
  // Altura del corte en x, y raíz: el continente también se engrosa por debajo.
  const alto = x => {
    const i = Math.max(1, ALTURAS.findIndex(([a]) => a >= x))
    const [a, ha] = ALTURAS[i - 1], [b, hb] = ALTURAS[i]
    return lerp(ha, hb, (x - a) / (b - a)) * t
  }
  const bulto = x => (Math.abs(x - XM) > 72 ? 0 : (1 + Math.cos(((x - XM) / 72) * Math.PI)) / 2) * t
  const xs = Array.from({ length: 71 }, (_, i) => X0 + i * 4)
  const cima = ALTURAS.map(([x, h]) => [x, TIERRA - h * t])
  const cor = xs.map(x => [x, CO_COR + 30 * bulto(x)]), lito = xs.map(x => [x, CO_BOT + 36 * bulto(x)])
  const estrato = f => xs.map(x => {
    const a = TIERRA - alto(x) * (1 - f), b = CO_COR + 30 * bulto(x)
    return [x, lerp(a, b, f) + 7 * bulto(x) * Math.sin((x - XM) / 7)]
  })
  return (
    <g>
      <Lado x={X1} y1={TIERRA} y2={CO_COR} fill={C.contLado} />
      <Lado x={X1} y1={CO_COR} y2={CO_BOT} fill={C.contLitoLado} />
      <Suelo perfil={[[X0, TIERRA], [X1, TIERRA]]} medio={C.hierba} />
      {[[22, 0.85], [40, 0.6], [262, 0.75], [276, 0.9]].map(([x, d]) => <Arbol key={x} x={x} d={d} />)}
      {[[112, 0.9, 24, 22], [184, 0.9, 26, 24], [146, 0.88, 36, 28], [104, 0.5, 24, 20], [194, 0.5, 26, 22], [128, 0.45, 40, 26], [168, 0.4, 42, 28], [106, 0.15, 18, 17], [194, 0.12, 20, 18]].map(([x, d, h, w], i) => <Pico key={i} x={x} d={d} h={h} w={w} t={t} />)}
      <Poli p={[...cor, ...[...lito].reverse()]} fill={C.contLito} />
      <Poli p={[...cima, ...[...cor].reverse()]} fill={C.cont} />
      {[0.32, 0.55, 0.78].map(f => <path key={f} d={linea(estrato(f))} stroke={C.contEstrato} strokeWidth="2.8" fill="none" opacity="0.75" />)}
      <path d={linea(cima)} stroke={C.hierbaOsc} strokeWidth="3" fill="none" strokeLinejoin="round" />
      {/* Nieve en las cumbres del corte */}
      <path d={linea([[137, TIERRA - 30 * t], [146, TIERRA - 42 * t], [153, TIERRA - 33 * t]])} stroke={C.nieve} strokeWidth="4.5" fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={t} />
    </g>
  )
}

function Transformante({ t, placas, carretera, idle }) {
  const k = lerp(0, 0.24, t)
  const y = tipo => (tipo === 'oc' ? MAR : TIERRA)
  const mueve = s => `translate(${n1(DX * k * s)} ${n1(DY * k * s)})`
  const tiembla = t > 0 && t < 1 ? 'pl-tiembla' : undefined
  return (
    <g>
      <g transform={mueve(1)}><g className={idle ? 'pl-izq-transf' : tiembla}>
        <Placa tipo={placas[0]} x0={X0} x1={XM} carretera={carretera} />
        <FlechaSuelo x={74} y={y(placas[0])} atras />
      </g></g>
      <g transform={mueve(-1)}><g className={idle ? 'pl-der-transf' : tiembla}>
        <Placa tipo={placas[1]} x0={XM} x1={X1} carretera={carretera} />
        <FlechaSuelo x={222} y={y(placas[1])} />
      </g></g>
      {t > 0 && [0, 0.8].map(s => <circle key={s} className="pl-onda" style={{ animationDelay: `-${s}s` }} cx={XM} cy="112" r="20" fill="none" stroke={C.duda} strokeWidth="2.5" />)}
      {t > 0 && <Poli p={Array.from({ length: 16 }, (_, i) => { const r = i % 2 ? 4 : 10, a = (i * Math.PI) / 8; return [XM + r * Math.sin(a), 112 - r * Math.cos(a)] })} fill={C.duda} stroke="#B45309" strokeWidth="1" />}
    </g>
  )
}

const ESCENAS = { divOc: Dorsal, divCont: Rift, ocCont: OceanoContinente, ocOc: OceanoOceano, contCont: Cordillera }
// [clave del nombre, dónde va el rótulo, a qué apunta]
const ROTULOS = {
  divOc: [['dorsal', 160, 34, [152, 88]], ['magma', 206, 158, [158, 136]]],
  divCont: [['rift', 160, 22, [154, 78]], ['magma', 212, 164, [162, 141]]],
  ocCont: [['fosa', 96, 60, [139, 111]], ['volcanes', 278, 64, [249, 46]], ['subduccion', 116, 176, [170, 158]]],
  ocOc: [['fosa', 96, 60, [139, 111]], ['arco', 268, 96, [242, 68]], ['subduccion', 116, 176, [170, 158]]],
  contCont: [['cordillera', 160, 196, [152, 128]]],
  transf: [['falla', 160, 26, [160, 60]]],
}

function Planas({ placas, mov, nombres, mini }) {
  const dosMares = placas[0] === 'oc' && placas[1] === 'oc'
  const clase = (lado, m) => (m ? `pl-${lado}-${m}` : undefined)
  return (
    <g>
      {/* Lo que asoma por la grieta mientras las placas se mecen */}
      <Poli p={[[XM - 5, MAR], P(XM - 5, MAR, 1), P(XM + 5, MAR, 1), [XM + 5, MAR]]} fill={dosMares ? C.mar : '#2A1710'} />
      <rect x={XM - 5} y={MAR} width="10" height="22" fill={dosMares ? C.marFrente : '#2A1710'} />
      <g className={clase('izq', mov)}><Placa tipo={placas[0]} x0={X0} x1={XM} /></g>
      <g className={clase('der', mov)}><Placa tipo={placas[1]} x0={XM} x1={X1} /></g>
      {!mini && <Nombre x={78} y={placas[0] === 'oc' ? 124 : 118}>{nombres[placas[0]]}</Nombre>}
      {!mini && <Nombre x={218} y={placas[1] === 'oc' ? 124 : 118}>{nombres[placas[1]]}</Nombre>}
    </g>
  )
}

const Flechas = ({ mov, idle }) => (mov === 'div' || mov === 'conv') && (
  <g>
    <g className={idle ? `pl-izq-${mov}` : undefined}><FlechaPlana x={62} y={18} dir={mov === 'conv' ? 'r' : 'l'} /></g>
    <g className={idle ? `pl-der-${mov}` : undefined}><FlechaPlana x={258} y={18} dir={mov === 'conv' ? 'l' : 'r'} /></g>
  </g>
)

const Grieta = () => (
  <g>
    <path d={linea([[XM, CO_BOT], [XM, TIERRA], P(XM, TIERRA, 1)])} stroke={C.duda} strokeWidth="2" strokeDasharray="4 4" fill="none" />
    <text x="160" y="31" textAnchor="middle" fontSize="26" fontWeight="900" fill={C.duda} stroke="#0b1226" strokeWidth="3" style={{ paintOrder: 'stroke' }}>?</text>
  </g>
)

// Zonas que se tocan: cada placa entera (y, montando el borde, las flechas).
function Zonas({ placas, nombres, onPlaca, onMov }) {
  const boton = (accion, nombre) => ({
    role: 'button', tabIndex: 0, 'aria-label': nombre, onClick: accion,
    onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); accion() } },
    className: 'cursor-pointer fill-transparent hover:fill-white/10 focus-visible:fill-white/20 outline-none',
  })
  return (
    <g>
      {onPlaca && [[X0, XM], [XM, X1]].map(([a, b], i) => (
        <polygon key={i} points={pts([P(a, TIERRA, 1), P(b, TIERRA, 1), [b, TIERRA], [b, CO_BOT], [a, CO_BOT], [a, TIERRA]])} {...boton(() => onPlaca(i), nombres[placas[i]])} />
      ))}
      {onMov && <rect x="8" y="0" width="304" height="40" {...boton(onMov, nombres.movimiento)} />}
    </g>
  )
}

// config {placas: [a, b], mov}: un borde montado por el alumno (en vez de un
// escenario), siempre plano. mov null: todavía sin movimiento. onPlaca(i) /
// onMov: se pueden tocar. mini: sin texto, para las miniaturas de las cajas.
export default function PlacasSVG({ escenario, revelado = false, nombres, config, onPlaca, onMov, mini = false, className = 'w-full h-auto' }) {
  const id = `pl${useId().replace(/[^\w]/g, '')}`
  const formado = !config && revelado
  const t = useProceso(formado)
  const e = config ?? ESCENARIOS[escenario]
  const transf = e.mov === 'transf'
  // La falla se dibuja en tierra firme, con una carretera que la cruza: como en
  // San Andrés, es lo que deja ver el desplazamiento.
  const placas = !config && transf ? ['cont', 'cont'] : e.placas
  const Escena = formado && !transf ? ESCENAS[escenario] : null
  return (
    <svg viewBox="0 0 320 212" className={className} role={onPlaca || onMov ? 'group' : 'img'} aria-label={nombres.aria}>
      <style>{CSS}</style>
      <defs>
        <linearGradient id={`${id}m`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8F2D0E" /><stop offset="1" stopColor="#E8590C" />
        </linearGradient>
        <clipPath id={`${id}c`}><rect x={X0} y="0" width={X1 - X0} height={BASE} /></clipPath>
      </defs>
      <Manto id={id} nombres={nombres} mini={mini} />
      {transf ? <Transformante t={t} placas={placas} carretera={!config} idle={!formado} />
        : Escena ? <Escena t={t} id={id} />
          : <Planas placas={placas} mov={e.mov} nombres={nombres} mini={mini} />}
      {transf && config && !mini && placas.map((p, i) => <Nombre key={i} x={i ? 218 : 78} y="118">{nombres[p]}</Nombre>)}
      <Flechas mov={e.mov} idle={!formado} />
      {!formado && <Grieta />}
      {formado && !mini && (
        <g opacity={Math.max(0, (t - 0.8) / 0.2)}>
          {ROTULOS[escenario].map(([k, x, y, a]) => <Rotulo key={k} x={x} y={y} a={a}>{nombres[k]}</Rotulo>)}
        </g>
      )}
      {!formado && (onPlaca || onMov) && <Zonas placas={placas} nombres={nombres} onPlaca={onPlaca} onMov={onMov} />}
    </svg>
  )
}
