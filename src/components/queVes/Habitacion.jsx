// La habitación de las rondas «Put the cat under the table» de ¿Qué Ves?: un
// mueble dibujado en su sitio y cuatro huecos (encima, debajo y a los lados).
// Todo en el mismo trazo que el parque; el objeto se pinta DENTRO del cuarto,
// apoyado en el mueble o en el suelo. Suelo del mueble: y = 244.
import { Cosa } from './Figuras'

const MADERA = '#C98F58', CLARA = '#E3B27C', OSCURA = '#9A6236'
const MUEBLES = {
  table: {
    dibujo: <><path d="M112 150V244M248 150V244" stroke={OSCURA} strokeWidth="11" strokeLinecap="round" /><path d="M112 158H248V168H112Z" fill={OSCURA} /><rect x="96" y="144" width="168" height="13" rx="4" fill={MADERA} /><path d="M100 146H260" stroke={CLARA} strokeWidth="3" strokeLinecap="round" /></>,
    on: [180, 145], under: [180, 246],
  },
  desk: {
    dibujo: <><path d="M106 150V244" stroke={OSCURA} strokeWidth="11" strokeLinecap="round" /><rect x="208" y="150" width="50" height="96" rx="4" fill={MADERA} /><path d="M213 161H253V186H213ZM213 191H253V216H213ZM213 221H253V241H213Z" fill={CLARA} /><path d="M228 173H238M228 203H238M228 231H238" stroke={OSCURA} strokeWidth="4" strokeLinecap="round" /><rect x="94" y="144" width="172" height="13" rx="4" fill={MADERA} /><path d="M98 146H262" stroke={CLARA} strokeWidth="3" strokeLinecap="round" /><path d="M236 144V122M236 122L222 108" stroke="#475569" strokeWidth="4" strokeLinecap="round" /><path d="M208 112L222 96L234 110Z" fill="#EDAE49" /><ellipse cx="236" cy="143" rx="13" ry="4" fill="#475569" /></>,
    on: [150, 145], under: [157, 246],
  },
  chair: {
    dibujo: <><path d="M136 176V84M224 176V84" stroke={OSCURA} strokeWidth="10" strokeLinecap="round" /><path d="M136 88H224V104H136ZM136 116H224V128H136Z" fill={MADERA} /><path d="M134 178V244M226 178V244" stroke={OSCURA} strokeWidth="10" strokeLinecap="round" /><rect x="124" y="166" width="112" height="14" rx="5" fill={MADERA} /><rect x="130" y="160" width="100" height="9" rx="4" fill="#D9485F" /></>,
    on: [180, 163], under: [180, 246], izq: [82, 250], der: [278, 250],
  },
  bed: {
    dibujo: <><path d="M88 244V104M272 244V140" stroke={OSCURA} strokeWidth="11" strokeLinecap="round" /><rect x="86" y="108" width="12" height="66" rx="4" fill={MADERA} /><path d="M88 176H272V190H88Z" fill={MADERA} /><rect x="94" y="152" width="176" height="25" rx="8" fill="#FDFBF5" /><path d="M140 150Q206 143 270 151V178H140Z" fill="#7C9CE8" /><path d="M140 150Q150 148 158 148V178H140Z" fill="#fff" fillOpacity=".55" /><rect x="97" y="136" width="42" height="20" rx="9" fill="#fff" /></>,
    on: [204, 151], under: [180, 246],
  },
}
const LADOS = { izq: [46, 252], der: [314, 252] }
const SITIO_DE = { arriba: 'on', abajo: 'under', izq: 'next to', der: 'next to' }

export default function Habitacion({ mueble, objeto, objetoEn, onElegir, estado, etiqueta }) {
  const M = MUEBLES[mueble]
  const punto = { arriba: M.on, abajo: M.under, izq: M.izq ?? LADOS.izq, der: M.der ?? LADOS.der }
  const k = 1.18
  const color = { buena: ['#16A34A', '#22C55E'], mala: ['#DC2626', '#EF4444'], libre: ['#0369A1', '#fff'] }
  return (
    <svg viewBox="0 0 360 280" className="w-full h-auto block select-none" role="group" aria-label={etiqueta}>
      <rect width="360" height="280" fill="#F6E3C5" />
      <path d="M0 0H36V206H0ZM72 0H108V206H72ZM144 0H180V206H144ZM216 0H252V206H216ZM288 0H324V206H288Z" fill="#F1D9B4" />
      <rect y="206" width="360" height="74" fill="#C58B5A" /><path d="M0 230H360M0 256H360M70 206V230M210 206V230M320 206V230M130 230V256M270 230V256M50 256V280M200 256V280" stroke="#AD7546" strokeWidth="2" /><rect y="199" width="360" height="9" fill="#fff" />
      <g><rect x="24" y="30" width="66" height="70" rx="4" fill="#fff" /><rect x="30" y="36" width="54" height="58" fill="#BDE6F8" /><path d="M30 80Q46 66 60 78T84 74V94H30Z" fill="#83C678" /><circle cx="72" cy="50" r="7" fill="#FFD04D" /><path d="M57 36V94M30 65H84" stroke="#fff" strokeWidth="4" /></g>
      <g><rect x="284" y="36" width="52" height="40" rx="3" fill="#EDAE49" /><rect x="289" y="41" width="42" height="30" fill="#FDF6E6" /><path d="M291 69L304 52L312 61L319 54L329 69Z" fill="#5BAF68" /><circle cx="321" cy="48" r="3.5" fill="#D9485F" /></g>
      <ellipse cx="180" cy="253" rx="140" ry="20" fill="#7FB7A6" /><ellipse cx="180" cy="253" rx="122" ry="15" fill="none" stroke="#DDF0E6" strokeWidth="3" />

      {objetoEn && objetoEn !== 'arriba' && <Puesto p={punto[objetoEn]} k={k} objeto={objeto} />}
      {M.dibujo}
      {objetoEn === 'arriba' && <Puesto p={punto.arriba} k={k} objeto={objeto} />}

      {onElegir && Object.entries(punto).map(([clave, [x, y]]) => {
        const e = estado(clave)
        if (!e) return null
        const [borde, fondo] = color[e]
        const elige = () => onElegir(clave)
        return (
          <g key={clave} role="button" tabIndex={e === 'libre' ? 0 : -1} aria-label={SITIO_DE[clave]} onClick={elige}
            onKeyDown={ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); elige() } }} style={{ cursor: e === 'libre' ? 'pointer' : 'default' }}>
            <rect x={x - 40} y={y - 62} width="80" height="66" rx="12" fill={fondo} fillOpacity={objetoEn === clave ? 0.12 : 0.34} stroke={borde} strokeWidth="3" strokeDasharray={e === 'libre' ? '7 6' : undefined} />
          </g>
        )
      })}
    </svg>
  )
}

function Puesto({ p, k, objeto }) {
  return <g transform={`translate(${p[0]} ${p[1]}) scale(${k})`} data-tipo="objeto"><ellipse cx="0" cy="0" rx="17" ry="3" fill="#3B2417" fillOpacity=".25" /><Cosa id={objeto} /></g>
}

export function Muestra({ objeto, className }) {
  return <svg viewBox="-30 -52 60 56" className={className} aria-hidden="true"><Cosa id={objeto} /></svg>
}
