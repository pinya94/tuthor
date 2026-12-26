// Tarjeta de cada forma de practicar un tema (examen, juego…) en las páginas
// de estudio: fondo plano y el dibujo del juego, como el resto de Tuthor. Hasta
// dic-2026 eran bloques de degradado con un emoji, copiados en 20 páginas.
import { createElement } from 'react'
import { Link } from 'react-router-dom'
import { ARTE_JUEGOS } from './arte'

// Un tipo test no tiene juego propio: una hoja de respuestas
function HojaExamen(p) {
  return (
    <svg viewBox="0 0 240 135" aria-hidden="true" {...p}>
      <rect width="240" height="135" fill="#1B2748" />
      <path d="M0 135V96Q60 78 120 96T240 92V135Z" fill="#22315A" />
      <g transform="rotate(-5 120 70)">
        <rect x="70" y="14" width="104" height="116" rx="7" fill="#0D1530" opacity=".45" transform="translate(5 5)" />
        <rect x="70" y="14" width="104" height="116" rx="7" fill="#F4F1E8" />
        <path d="M84 30H138" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
        {[0, 1, 2].map(f => [0, 1, 2, 3].map(c => {
          const si = c === [1, 3, 0][f]
          return <circle key={`${f}${c}`} cx={98 + c * 18} cy={53 + f * 23} r="6.5" fill={si ? '#EDAE49' : 'none'} stroke={si ? '#C98A27' : '#94A3B8'} strokeWidth="2" />
        }))}
        {[0, 1, 2].map(f => <path key={f} d={`M80 ${53 + f * 23}H85`} stroke="#64748B" strokeWidth="4" strokeLinecap="round" />)}
      </g>
      <g transform="translate(182 34) rotate(28)">
        <path d="M-6 0H6V58L0 71L-6 58Z" fill="#EDAE49" />
        <path d="M-6 58H6L0 71Z" fill="#F1DDBB" /><path d="M-2 66.5H2L0 71Z" fill="#1E293B" />
        <path d="M-6 0V-8Q-6-12 0-12T6-8V0Z" fill="#E76F6F" /><path d="M-6-1H6" stroke="#CBD5E1" strokeWidth="4" />
      </g>
    </svg>
  )
}

// Teoría y herramientas paso a paso: un cuaderno, no un examen
function Cuaderno(p) {
  return (
    <svg viewBox="0 0 240 135" aria-hidden="true" {...p}>
      <rect width="240" height="135" fill="#17324A" />
      <path d="M0 135V100Q60 82 120 100T240 96V135Z" fill="#1E4260" />
      <path d="M46 34Q84 22 120 36Q156 22 194 34V112Q156 100 120 114Q84 100 46 112Z" fill="#0D1530" opacity=".45" transform="translate(4 5)" />
      <path d="M46 34Q84 22 120 36V114Q84 100 46 112Z" fill="#F4F1E8" />
      <path d="M194 34Q156 22 120 36V114Q156 100 194 112Z" fill="#E6E0CF" />
      <path d="M58 48Q84 41 108 49M58 62Q84 55 108 63M58 76Q84 69 100 75" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d="M134 84V52M134 84Q156 78 180 82" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M138 77Q152 74 158 62T178 50" stroke="#D98324" strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  )
}

// Exámenes hechos con un juego cuyo nombre no es «<juego>-test»
const DE_JUEGO = [[/^estadistico-/, 'estadistico-expres'], [/^frases-/, 'analiza-frases'], [/^ingles-piezas-/, 'pieza-que-falta'], [/^geomapa/, 'geomapa']]

function arteDe(to) {
  const ruta = typeof to === 'string' ? to : to?.pathname ?? ''
  const id = ruta.match(/\/(?:juegos|examen)\/([^/?#]+)/)?.[1]
    // Las cuatro operaciones tienen su examen y su juego en rutas propias
    ?? { examen: 'operaciones', jugar: 'acercate' }[ruta.match(/\/estudiar\/matematicas\/[^/]+\/(examen|jugar)(?=\?|$)/)?.[1]] ?? ''
  const slug = [id, id.replace(/-test$/, ''), DE_JUEGO.find(([re]) => re.test(id))?.[1]].find(s => s && ARTE_JUEGOS[s])
  return ARTE_JUEGOS[slug] ?? (id ? HojaExamen : Cuaderno)
}

export default function TarjetaPractica({ to, state, titulo, desc, detalles }) {
  return (
    <Link to={to} state={state}
      className="group flex items-center gap-3.5 sm:gap-5 rounded-2xl bg-[#141b2e] border border-white/[0.08] hover:border-amber-400/50 p-3 sm:p-4 transition-colors">
      <div style={{ '--r-escena': 0 }} className="w-24 sm:w-40 aspect-video shrink-0 self-start rounded-xl overflow-hidden bg-[#0f1628]">
        {createElement(arteDe(to), { className: 'w-full h-full' })}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-black text-white text-base sm:text-lg leading-tight group-hover:text-amber-300 transition-colors">{titulo}</h3>
        {desc && <p className="text-white/70 text-sm leading-relaxed mt-1">{desc}</p>}
        {detalles?.length > 0 && <p className="text-white/50 text-xs leading-relaxed mt-1.5">{detalles.join(' · ')}</p>}
      </div>
      <span aria-hidden="true" className="hidden sm:block text-amber-400 font-black text-xl shrink-0 transition-transform group-hover:translate-x-0.5">→</span>
    </Link>
  )
}
