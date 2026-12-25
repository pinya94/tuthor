// Iconos del menú (barra lateral, menú del móvil y botón del aula). Mismo estilo
// que Iconos.jsx —24×24, planos, sin degradados—, cada uno con el dibujo de lo
// que hay al otro lado.
import { useLang } from '../context/LangContext'

const base = { viewBox: '0 0 24 24', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': true }

const DIBUJOS = {
  // Mando con su cruceta y sus botones
  juegos: (
    <>
      <path d="M12 6.5V4.5Q12 2.8 14 2.8" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M7 6.5h10a5.2 5.2 0 0 1 5.1 6.2l-.9 5a2.7 2.7 0 0 1-4.7 1.3L14.6 16.5H9.4l-1.9 2.5a2.7 2.7 0 0 1-4.7-1.3l-.9-5A5.2 5.2 0 0 1 7 6.5Z" fill="#EDAE49" />
      <path d="M7.6 9.2v4.4M5.4 11.4h4.4" stroke="#4A2F08" strokeWidth="2" strokeLinecap="round" />
      <circle cx="15.3" cy="12.6" r="1.35" fill="#EF4444" /><circle cx="18.2" cy="10.2" r="1.35" fill="#2563EB" />
    </>
  ),
  // Libro abierto con su marcapáginas y una bombilla encima
  estudiar: (
    <>
      <path d="M12 11.3C9.8 9.6 6.2 9.2 2 9.9v10c4.2-.6 7.7-.1 10 1.6 2.3-1.7 5.8-2.2 10-1.6v-10c-4.2-.7-7.8-.3-10 1.4Z" fill="#2563EB" />
      <path d="M12 11.3C9.9 9.3 7 8.5 3.5 8.7v9.8c3.5-.2 6.4.6 8.5 2.3 2.1-1.7 5-2.5 8.5-2.3V8.7c-3.5-.2-6.4.6-8.5 2.6Z" fill="#F8FAFC" />
      <path d="M12 11.3v9.5M5.7 12c1.5 0 2.8.3 4 .9M5.7 15c1.5 0 2.8.3 4 .9M18.3 12c-1.5 0-2.8.3-4 .9M18.3 15c-1.5 0-2.8.3-4 .9" stroke="#93A4BF" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M12 1.5l1 2.3 2.5.3-1.9 1.7.5 2.5L12 7l-2.1 1.3.5-2.5-1.9-1.7 2.5-.3Z" fill="#EDAE49" />
    </>
  ),
  // Podio con el 1 y la estrella
  ranking: (
    <>
      <path d="M2 14.5h6.5V21H2Z" fill="#94A3B8" /><path d="M15.5 16.5H22V21h-6.5Z" fill="#C2773B" /><path d="M8 10.5h8V21H8Z" fill="#EDAE49" />
      <path d="M11 13.7l1.5-1v5.3" stroke="#4A2F08" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 1.8l1.25 2.5 2.8.4-2 1.95.45 2.75L12 8.1 9.5 9.4l.45-2.75-2-1.95 2.8-.4Z" fill="#FDE68A" />
    </>
  ),
  // Bandeja con regla, lápiz y hoja: material para imprimir y usar
  recursos: (
    <>
      <path d="M7.5 3h7l3 3v10h-10Z" fill="#F8FAFC" /><path d="M14.5 3v3h3Z" fill="#CBD5E1" /><path d="M9.5 8h5.5M9.5 10.5h4" stroke="#94A3B8" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M3.5 4.5L5 2l1.5 2.5V15h-3Z" fill="#EF4444" /><path d="M3.5 4.5L5 2l1.5 2.5Z" fill="#FDE68A" />
      <path d="M18.5 2.5h3V15h-3Z" fill="#EDAE49" /><path d="M20 5h1.5M20 7.5h1.5M20 10h1.5" stroke="#4A2F08" strokeWidth="1" />
      <path d="M1.8 12h5l1.5 2h7.4l1.5-2h5v7a2 2 0 0 1-2 2H3.8a2 2 0 0 1-2-2Z" fill="#14B8A6" />
    </>
  ),
  // Pizarra con tres cabezas delante
  clases: (
    <>
      <rect x="2" y="2.5" width="20" height="12.5" rx="1.6" fill="#B45309" /><rect x="3.7" y="4.2" width="16.6" height="9.1" rx=".6" fill="#166534" />
      <path d="M6.2 7h6M6.2 9.5h3.8" stroke="#DCFCE7" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="5.5" cy="16" r="2.1" fill="#F1C7A5" /><circle cx="12" cy="16" r="2.1" fill="#8A5230" /><circle cx="18.5" cy="16" r="2.1" fill="#D9A06F" />
      <path d="M2 22.5a3.5 3.5 0 0 1 7 0Z" fill="#2563EB" /><path d="M8.5 22.5a3.5 3.5 0 0 1 7 0Z" fill="#EDAE49" /><path d="M15 22.5a3.5 3.5 0 0 1 7 0Z" fill="#EF4444" />
    </>
  ),
  // Pantalla de clase con el botón de empezar
  directo: (
    <>
      <path d="M12 16v3M7.5 21.5L12 18l4.5 3.5" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="1.8" y="3.5" width="20.4" height="13.5" rx="2" fill="#CBD5E1" /><rect x="3.5" y="5.2" width="17" height="10.1" rx=".8" fill="#1D4ED8" />
      <path d="M10 7.4v5.7l5-2.85Z" fill="#FFFFFF" /><circle cx="19.5" cy="4.5" r="3" fill="#EF4444" stroke="#0B1226" strokeWidth="1" />
    </>
  ),
  // Examen corregido: respuestas marcadas y la nota
  examenes: (
    <>
      <path d="M4 2.5h11l4 4V21.5H4Z" fill="#F8FAFC" /><path d="M15 2.5v4h4Z" fill="#CBD5E1" />
      <path d="M6.5 8.3l1.2 1.2 2-2.3M6.5 13.3l1.2 1.2 2-2.3" stroke="#16A34A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /><path d="M11.5 9h4.5M11.5 13.8h2.5M6.5 18h4" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="17.5" cy="17.3" r="5" fill="#EF4444" /><path d="M14.9 16l1-.7v4.2" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /><rect x="17.5" y="15.3" width="2.7" height="4.2" rx="1.35" stroke="#FFFFFF" strokeWidth="1.3" />
    </>
  ),
  // Teclado con el código que da el profe
  codigo: (
    <>
      <rect x="3" y="1.8" width="18" height="20.4" rx="3" fill="#EDAE49" /><rect x="5.3" y="4.2" width="13.4" height="5.4" rx="1.3" fill="#10203A" />
      <circle cx="8.3" cy="6.9" r="1.15" fill="#7CF5C4" /><circle cx="12" cy="6.9" r="1.15" fill="#7CF5C4" /><path d="M15.7 5.6v2.6" stroke="#7CF5C4" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M5.8 11.8h3.4v3H5.8ZM10.3 11.8h3.4v3h-3.4ZM14.8 11.8h3.4v3h-3.4ZM5.8 16.6h3.4v3H5.8ZM10.3 16.6h3.4v3h-3.4Z" fill="#FFF7E6" stroke="#FFF7E6" strokeWidth=".6" strokeLinejoin="round" /><path d="M14.8 16.6h3.4v3h-3.4Z" fill="#16A34A" stroke="#16A34A" strokeWidth=".6" strokeLinejoin="round" />
    </>
  ),
  // Mochila
  mochila: (
    <>
      <path d="M9 5V4a3 3 0 0 1 6 0v1" stroke="#991B1B" strokeWidth="1.8" />
      <rect x="2.8" y="12" width="4" height="7.5" rx="1.5" fill="#B91C1C" /><rect x="17.2" y="12" width="4" height="7.5" rx="1.5" fill="#B91C1C" />
      <path d="M5 11a7 7 0 0 1 14 0v9a1.8 1.8 0 0 1-1.8 1.8H6.8A1.8 1.8 0 0 1 5 20Z" fill="#EF4444" />
      <path d="M8.5 8.8h7" stroke="#FECACA" strokeWidth="1.6" strokeLinecap="round" /><rect x="7.3" y="12.8" width="9.4" height="6.5" rx="1.4" fill="#FCA5A5" /><path d="M7.3 15h9.4" stroke="#B91C1C" strokeWidth="1.2" /><rect x="11.2" y="14.2" width="1.6" height="2.8" rx=".6" fill="#EDAE49" />
    </>
  ),
  // Docente señalando la pizarra
  profe: (
    <>
      <rect x="8.5" y="2.5" width="14" height="11" rx="1.3" fill="#B45309" /><rect x="10" y="4" width="11" height="8" rx=".5" fill="#166534" /><path d="M16.5 6.5h2.8M16.5 9h2" stroke="#DCFCE7" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M9.5 15.5l5.3-7.3" stroke="#F8FAFC" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M1.5 22v-4a4.5 4.5 0 0 1 9 0v4Z" fill="#7C9CF5" /><path d="M8 16.5l2-1.3" stroke="#7C9CF5" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="6" cy="9.7" r="3.5" fill="#F1C7A5" /><path d="M2.4 9.7a3.6 3.6 0 0 1 7.2-.4C8 9.3 6.8 8.7 6 7.8 5.2 8.9 4 9.5 2.4 9.7Z" fill="#5B3417" />
    </>
  ),
  // Carné con foto
  perfil: (
    <>
      <rect x="1.8" y="4.5" width="20.4" height="15.5" rx="2.3" fill="#F8FAFC" /><path d="M1.8 6.8a2.3 2.3 0 0 1 2.3-2.3h15.8a2.3 2.3 0 0 1 2.3 2.3v1H1.8Z" fill="#2563EB" />
      <circle cx="7.8" cy="12.2" r="2.3" fill="#D9A06F" /><path d="M5.5 12a2.3 2.3 0 0 1 4.6 0c-1.5 0-1.9-.5-2.3-.9-.5.6-1.2.9-2.3.9Z" fill="#3B2314" /><path d="M4 18.3a3.8 3.8 0 0 1 7.6 0Z" fill="#EDAE49" />
      <path d="M13.8 11.5h5.7M13.8 14.2h4.2M13.8 16.9h5" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
    </>
  ),
  // Tienda con su toldo
  tienda: (
    <>
      <path d="M3.5 10h17v11h-17Z" fill="#F8FAFC" /><rect x="5.5" y="13" width="7" height="5" rx=".6" fill="#7DD3FC" /><path d="M14.8 13h3.9v8h-3.9Z" fill="#B45309" /><circle cx="17.6" cy="17.2" r=".6" fill="#FDE68A" />
      <path d="M4 3h16l2 6.5H2Z" fill="#EF4444" /><path d="M8 3h4v6.5H6.8ZM16 3h4l2 6.5h-4.8Z" fill="#FFFFFF" />
      <path d="M2 9.3h4.9v1a2.45 2.45 0 0 1-4.9 0ZM12 9.3h5.1v1a2.55 2.55 0 0 1-5.1 0Z" fill="#DC2626" /><path d="M6.9 9.3H12v1a2.55 2.55 0 0 1-5.1 0ZM17.1 9.3H22v1a2.45 2.45 0 0 1-4.9 0Z" fill="#E2E8F0" />
    </>
  ),
}

export function IconoMenu({ id, className = 'w-6 h-6' }) {
  return <svg {...base} className={`shrink-0 ${className}`}>{DIBUJOS[id]}</svg>
}

// Junto a «Tienda», para quien aún no tiene cuenta: le espera su caja sorpresa
export function PildoraRegalo() {
  const { tr } = useLang()
  return <span className="rounded-full bg-amber-400 text-black text-[10px] font-black leading-none px-2 py-1">{tr({ es: 'Regalo', en: 'Gift', ca: 'Regal' })}</span>
}
