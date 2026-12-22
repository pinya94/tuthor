// Un icono por materia (chips de la portada y de «Jugar con la clase»), en el
// estilo de Iconos.jsx: 24×24, planos. El id es el de SUBJECT_DEFS; una materia
// nueva trae aquí el suyo (lo exige el test).
import { Racha } from './Iconos'

export const DIBUJOS_MATERIA = {
  // Templo
  historia: <><path d="M2 8.5L12 2.5l10 6v2H2Z" fill="#EDAE49" /><path d="M4 11h3v7.5H4ZM10.5 11h3v7.5h-3ZM17 11h3v7.5h-3Z" fill="#F3E3BD" /><path d="M2.5 18.5h19V22h-19Z" fill="#C98A2B" /><circle cx="12" cy="7" r="1.3" fill="#7A4B12" /></>,
  // Globo con su pie
  geografia: <><path d="M17.5 3.5a9 9 0 0 1-9.8 14.8" stroke="#B97A1C" strokeWidth="1.8" strokeLinecap="round" /><circle cx="11" cy="9.5" r="7" fill="#2F8FD0" /><path d="M6 5.5q3-2 5 0t-1 3.5-2 3.5-3.5-2.5ZM13 9.5q3-1 4.5.8-.6 3.7-3.5 5-1.8-2.3-1-5.8Z" fill="#4DB06A" /><path d="M10.5 19v2M6.5 21.8h8.5" stroke="#B97A1C" strokeWidth="2" strokeLinecap="round" /></>,
  // Escuadra y compás
  matematicas: <><path d="M3 21V6.5L17.5 21Z" fill="#8B7BF0" /><path d="M6.5 17.5v-3.8l3.8 3.8Z" fill="#141B2E" /><path d="M15.5 5L11 16M15.5 5L21 16" stroke="#EDAE49" strokeWidth="2.2" strokeLinecap="round" /><circle cx="15.5" cy="4.3" r="2.2" fill="#F6C659" /><path d="M13.5 11.5h5" stroke="#EDAE49" strokeWidth="1.6" /></>,
  // Matraz
  quimica: <><path d="M9.5 3h5v6l6 10a2 2 0 0 1-1.7 3H5.2a2 2 0 0 1-1.7-3l6-10Z" fill="#D5ECEC" /><path d="M7 14.5h10l2.6 4.7a1 1 0 0 1-.9 1.5H5.3a1 1 0 0 1-.9-1.5Z" fill="#22B07D" /><path d="M8.5 2.8h7" stroke="#8FB4B8" strokeWidth="2" strokeLinecap="round" /><circle cx="10" cy="17.8" r="1.2" fill="#B7F0D8" /><circle cx="14" cy="16.5" r=".9" fill="#B7F0D8" /></>,
  // Átomo
  fisica: <><g stroke="#4EA5F0" strokeWidth="1.7"><ellipse cx="12" cy="12" rx="10" ry="4" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" /></g><circle cx="12" cy="12" r="2.6" fill="#F25C4A" /><circle cx="21.5" cy="12" r="1.5" fill="#F6C659" /><circle cx="7.3" cy="3.7" r="1.5" fill="#F6C659" /></>,
  // Hoja con su nervio
  biologia: <><path d="M4 20C1.5 10 8 3 21 3c.5 12.5-6 19.5-15 17.5Z" fill="#4DB06A" /><path d="M21 3c.5 12.5-6 19.5-15 17.5Z" fill="#2F8A4E" /><path d="M3 22L15 9.5M9 15.5V11M12.5 12h4.5" stroke="#DDF5C8" strokeWidth="1.6" strokeLinecap="round" /></>,
  // Volcán
  geologia: <><path d="M1.5 21L9 9h6l7.5 12Z" fill="#8A5A3C" /><path d="M9 9h6l2.2 3.5-2 1.7-1.7-1.7-1.8 3-1.8-2.5-2.2 1.2-.9-1.7Z" fill="#F25C4A" /><path d="M12 6.5V3M8.5 6L7 3.5M15.5 6L17 3.5" stroke="#F6A04D" strokeWidth="2" strokeLinecap="round" /></>,
  // Pluma y tintero
  lengua: <><path d="M3.5 14h9v5.5a2.5 2.5 0 0 1-2.5 2.5H6a2.5 2.5 0 0 1-2.5-2.5Z" fill="#3E5BA9" /><path d="M5.5 11.5h5V14h-5Z" fill="#8CA5E0" /><path d="M8 13C8.5 7 13 2.5 21.5 2 21.5 8 17 11.5 11 12Z" fill="#F8F1DE" /><path d="M8 13.5Q12 7 19 3.8" stroke="#B9A77A" strokeWidth="1.3" strokeLinecap="round" /></>,
  // Bocadillo «Aa»
  ingles: <><path d="M4.5 3h15A2.5 2.5 0 0 1 22 5.5v9a2.5 2.5 0 0 1-2.5 2.5H11l-5 4.5V17H4.5A2.5 2.5 0 0 1 2 14.5v-9A2.5 2.5 0 0 1 4.5 3Z" fill="#D9413B" /><path d="M5.8 13.5L9 6l3.2 7.5M7 11h4" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /><circle cx="16" cy="11.5" r="2" stroke="#FFFFFF" strokeWidth="1.6" /><path d="M18 9.5v4" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" /></>,
  // Monedas y barras
  economia: <><path d="M3 15h4v6.5H3ZM9 11h4v10.5H9ZM15 7h4v14.5h-4Z" fill="#22B07D" /><circle cx="17.5" cy="7" r="5" fill="#EDAE49" /><circle cx="17.5" cy="7" r="3.5" fill="#F6C659" /><path d="M17.5 5v4" stroke="#8A5410" strokeWidth="1.6" strokeLinecap="round" /></>,
  // Corcheas
  musica: <><path d="M8.5 18V5.5L20 3v12.5" stroke="#F472B6" strokeWidth="2.2" strokeLinejoin="round" /><path d="M8.5 5.5L20 3v4L8.5 9.5Z" fill="#F472B6" /><ellipse cx="6" cy="18.5" rx="3.6" ry="2.9" fill="#F9A8D4" /><ellipse cx="17.5" cy="16" rx="3.6" ry="2.9" fill="#F9A8D4" /></>,
  // Paleta
  arte: <><path d="M12 3C6 3 2 7 2 12s4 9 9 9c2.2 0 2.4-1.6 1.8-2.9-.7-1.7.3-3.1 2.2-3.1h3c2.5 0 4-1.7 4-4 0-4.5-4.5-8-10-8Z" fill="#D9A06F" /><circle cx="7" cy="9.5" r="1.7" fill="#D9413B" /><circle cx="12" cy="7" r="1.7" fill="#F6C659" /><circle cx="17" cy="9.5" r="1.7" fill="#2F8FD0" /><circle cx="6.8" cy="14.5" r="1.7" fill="#2F8A4E" /></>,
  // Busto de mármol
  filosofia: <><path d="M4 22q0-4.5 5-5.5v-2h6v2q5 1 5 5.5Z" fill="#B9BED6" /><path d="M6.5 8Q6.5 2 12 2t5.5 6l-.5 4q-1 5-5 5t-5-5Z" fill="#E8EAF4" /><path d="M7 11q1 2 2.5 1.5T12 12t2.5.5T17 11q0 7-5 7t-5-7Z" fill="#9AA1C2" /><path d="M8.8 8.3h1.7M13.5 8.3h1.7" stroke="#6B7299" strokeWidth="1.3" strokeLinecap="round" /></>,
  // Botiquín
  'vida-practica': <><path d="M8.5 7V4.5h7V7" stroke="#991B1B" strokeWidth="2" strokeLinejoin="round" /><rect x="2" y="7" width="20" height="14" rx="2.5" fill="#D9413B" /><path d="M12 10v8M8 14h8" stroke="#FFFFFF" strokeWidth="3" /></>,
}

// `id` de materia, o 'todas' para «los más jugados»
export function IconoMateria({ id, className = 'w-[18px] h-[18px]' }) {
  if (id === 'todas') return <Racha className={`shrink-0 ${className}`} />
  const d = DIBUJOS_MATERIA[id]
  return d ? <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={`shrink-0 ${className}`}>{d}</svg> : null
}
