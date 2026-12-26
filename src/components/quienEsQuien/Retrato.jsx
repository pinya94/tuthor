// Retrato dibujado de un personaje de ¿Quién es Quién?. La cara (forma, nariz,
// ojos, cejas, boca, edad) sale de src/data/caras.js y el pelo, el sombrero y la
// ropa, de src/data/rostros.js; sin datos se dibuja un busto neutro.
import { RASGOS } from '../../data/rostros'
import { CARAS } from '../../data/caras'

const PIEL = ['#F3D2B8', '#E6B48F', '#CF9A70', '#A36C47', '#6B4430']
const PELO = { negro: '#1C1917', castano: '#5B3A1E', rubio: '#D9A842', pelirrojo: '#B4532A', canoso: '#9CA3AF', blanco: '#E7E5E4' }
const ORO = '#FACC15'
const LINEA = '#1C1917'

// Cabeza: centro (50, 46), media anchura 16, de la frente (27) a la barbilla (65).
function PeloDetras({ pelo, c }) {
  switch (pelo) {
    case 'melena': return <path d="M31 40 Q30 24 50 23 Q70 24 69 40 L71 70 Q60 74 50 72 Q40 74 29 70 Z" fill={c} />
    case 'largo': return <path d="M31 40 Q30 24 50 23 Q70 24 69 40 L73 86 Q50 92 27 86 Z" fill={c} />
    case 'corto_m': return <path d="M31 40 Q30 24 50 23 Q70 24 69 40 L70 60 Q66 63 62 61 L38 61 Q34 63 30 60 Z" fill={c} />
    case 'largo_h': return <path d="M32 38 Q31 24 50 23 Q69 24 68 38 L70 66 Q64 69 60 66 L40 66 Q36 69 30 66 Z" fill={c} />
    case 'calvo_largo': return <path d="M33 44 L30 68 Q34 71 38 67 L36 46 Z M67 44 L70 68 Q66 71 62 67 L64 46 Z" fill={c} />
    case 'peluca': return <path d="M31.5 46Q28.5 21 50 20.5Q71.5 21 68.5 46L67.5 55H32.5Z" fill={c} />
    case 'peluca_larga': return <path d="M30 36 Q28 18 50 18 Q72 18 70 36 L76 80 Q72 86 66 82 L60 70 L40 70 L34 82 Q28 86 24 80 Z" fill={c} />
    case 'alborotado': return <path d="M30 44 Q20 38 26 30 Q22 20 34 20 Q38 12 48 16 Q56 10 64 17 Q76 16 74 28 Q82 34 72 44 Z" fill={c} />
    case 'ondas': return <path d="M31.5 42Q29 23 50 22.500Q71 23 68.5 42Q74.5 47 71.5 54Q76.500 60 72.5 66Q75.500 73 68.5 76.500Q62 74 61 66L39 66Q38 74 31.5 76.500Q24.500 73 27.5 66Q23.500 60 28.5 54Q25.500 47 31.5 42Z" fill={c} />
    case 'coleta': return <path d="M62 34Q73 36 73.500 50Q79 62 76 75Q74 85 67 89Q62.500 80 64.500 70Q66 58 62 48Z" fill={c} />
    case 'rizos': return (
      <g fill={c}>
        {[[50, 24], [41, 25.5], [59, 25.5], [34.5, 31], [65.5, 31], [31, 39], [69, 39], [31, 47.5], [69, 47.5], [33.5, 55], [66.5, 55]].map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r="6" />)}
      </g>
    )
    case 'empolvado': return (
      <g fill={c}>
        <path d="M32 42Q27 12 50 11Q73 12 68 42Z" />
        <path d="M63.500 52Q71 55 70 63Q73.500 69 69 76Q64 73 65 66Q61 60 63.500 52Z" />
      </g>
    )
    case 'bucles': return (
      <g fill={c}>
        <path d="M32.500 40Q31 24 50 23Q69 24 67.500 40Z" />
        {[[31.5, 46], [30.5, 53], [31.5, 60], [68.5, 46], [69.5, 53], [68.5, 60]].map(([x, y]) => <ellipse key={x + '-' + y} cx={x} cy={y} rx="4.2" ry="4.600" />)}
      </g>
    )
    case 'moño': return <circle cx="50" cy="20" r="8" fill={c} />
    default: return null
  }
}

function PeloDelante({ pelo, c }) {
  switch (pelo) {
    case 'corto': return <path d="M33 40 Q32 25 50 24.5 Q68 25 67 40 Q66 33 60 31 Q50 29 40 31 Q34 33 33 40 Z" fill={c} />
    case 'raya': return <path d="M33 41 Q32 24 50 24 Q68 24 67 41 Q66 32 58 30 Q46 30 42 35 Q40 30 36 33 Q34 36 33 41 Z" fill={c} />
    case 'atras': return <path d="M33 38 Q33 23 50 23 Q67 23 67 38 Q64 29 50 28.5 Q36 29 33 38 Z" fill={c} />
    case 'entradas': return <path d="M33 39 Q33 25 50 24.5 Q67 25 67 39 Q65 32 60 32 Q56 28 50 30 Q44 28 40 32 Q35 32 33 39 Z" fill={c} />
    case 'flequillo': return <path d="M33 40 Q32 24 50 24 Q68 24 67 38 Q60 30 52 31 Q46 34 38 40 Q35 38 33 40 Z" fill={c} />
    case 'rizado': return (
      <g fill={c}>
        {[[35, 33], [40, 27.5], [47, 25], [54, 25], [60, 27.5], [65, 33], [33, 40], [67, 40]].map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r="5" />)}
      </g>
    )
    case 'calvo_lados': case 'calvo_largo': return <path d="M33 47 Q32 38 36 36 L37 46 Z M67 47 Q68 38 64 36 L63 46 Z" fill={c} />
    case 'tonsura': return <path d="M32 42 Q31 30 38 28 Q50 34 62 28 Q69 30 68 42 Q64 36 50 37 Q36 36 32 42 Z" fill={c} />
    case 'peluca': return (
      <g fill={c}>
        <path d="M33 40 Q32 23 50 23 Q68 23 67 40 Q63 30 50 29 Q37 30 33 40 Z" />
        <ellipse cx="31.5" cy="44" rx="4" ry="3.2" /><ellipse cx="31.5" cy="50" rx="4" ry="3.2" />
        <ellipse cx="68.5" cy="44" rx="4" ry="3.2" /><ellipse cx="68.5" cy="50" rx="4" ry="3.2" />
      </g>
    )
    case 'peluca_larga': return <path d="M33 42 Q33 26 50 25 Q67 26 67 42 Q63 31 50 30 Q37 31 33 42 Z" fill={c} />
    case 'alborotado': return <path d="M33 40 Q34 27 42 28 Q46 24 50 28 Q55 24 58 29 Q66 27 67 40 Q62 33 50 33 Q38 33 33 40 Z" fill={c} />
    case 'ondas': case 'bucles': return (
      <g>
        <path d="M32.500 45Q31 25 50 24.500Q69 25 67.500 45Q66.500 34 57.500 30.500Q52.500 29 50 26.500Q47.500 29 42.5 30.500Q33.500 34 32.500 45Z" fill={c} />
        {pelo === 'ondas' && <path d="M32.500 45Q30.500 52 33.5 57Q30.500 62 33 68M67.500 45Q69.500 52 66.500 57Q69.500 62 67 68" stroke={c} strokeWidth="4.500" fill="none" strokeLinecap="round" />}
      </g>
    )
    case 'coleta': return <path d="M33.500 41Q32 24.500 50 24.500Q68 24.500 66.500 41Q64.500 32 57 30Q49 28.500 42 31.500Q35.500 34 33.500 41Z" fill={c} />
    case 'rizos': return (
      <g fill={c}>
        {[[36, 33], [41.500, 28.500], [48, 27], [54.500, 27.500], [60.500, 30], [64.500, 35]].map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r="4.600" />)}
      </g>
    )
    case 'empolvado': return (
      <g>
        <path d="M33 41Q32 26 50 25.500Q68 26 67 41Q65 31.500 50 30.500Q35 31.500 33 41Z" fill={c} />
        <path d="M36 24Q43 17 50 17Q57 17 64 24M39.500 18Q50 11.500 60.500 18" stroke="rgba(0,0,0,0.16)" strokeWidth="1.300" fill="none" strokeLinecap="round" />
      </g>
    )
    case 'melena': case 'largo': case 'corto_m': case 'largo_h': return <path d="M33 42 Q32 25 50 25 Q68 25 67 42 Q62 31 52 30 Q49 34 40 33 Q35 35 33 42 Z" fill={c} />
    case 'moño': case 'recogido': return (
      <g>
        <path d="M33 40 Q32 24 50 24 Q68 24 67 40 Q64 30 51 29 L50 31 L49 29 Q36 30 33 40 Z" fill={c} />
        {pelo === 'recogido' && <circle cx="67" cy="38" r="5.5" fill={c} />}
      </g>
    )
    default: return null
  }
}

function Barba({ barba, bigote, c }) {
  const piezas = []
  if (barba === 'corta') piezas.push(<path key="b" d="M34 50 Q35 66 50 68 Q65 66 66 50 Q63 60 56 60 Q50 57 44 60 Q37 60 34 50 Z" fill={c} />)
  if (barba === 'larga') piezas.push(<path key="b" d="M34 50 Q33 64 40 74 Q50 86 60 74 Q67 64 66 50 Q63 60 56 60 Q50 57 44 60 Q37 60 34 50 Z" fill={c} />)
  if (barba === 'puntiaguda') piezas.push(<path key="b" d="M36 54 Q38 64 50 74 Q62 64 64 54 Q60 61 50 61 Q40 61 36 54 Z" fill={c} />)
  if (barba === 'perilla') piezas.push(<path key="b" d="M45 60 Q50 59 55 60 L53 68 Q50 70 47 68 Z" fill={c} />)
  if (barba === 'collar') piezas.push(<path key="b" d="M33 48 Q34 66 50 69 Q66 66 67 48 L64 50 Q62 62 50 64 Q38 62 36 50 Z" fill={c} />)
  if (barba === 'corta' || barba === 'larga' || barba === 'perilla' || barba === 'puntiaguda') bigote = bigote === undefined ? 'fino' : bigote
  if (bigote === 'fino') piezas.push(<path key="m" d="M43 55.5 Q50 53 57 55.5 Q50 55 43 55.5 Z" stroke={c} strokeWidth="1.8" fill={c} strokeLinejoin="round" />)
  if (bigote === 'cepillo') piezas.push(<rect key="m" x="46.5" y="53" width="7" height="3.6" rx="0.6" fill={c} />)
  if (bigote === 'grueso') piezas.push(<path key="m" d="M41 57 Q42 52 50 52.5 Q58 52 59 57 Q55 55.5 50 56 Q45 55.5 41 57 Z" fill={c} />)
  if (bigote === 'poblado') piezas.push(<path key="m" d="M40 58 Q40 51 50 51.5 Q60 51 60 58 Q56 55.5 50 56 Q44 55.5 40 58 Z" fill={c} />)
  return <>{piezas}</>
}

function Gafas({ gafas }) {
  if (gafas === 'redondas') return (
    <g fill="rgba(255,255,255,0.18)" stroke={LINEA} strokeWidth="1.4">
      <circle cx="43" cy="45.3" r="5.6" /><circle cx="57" cy="45.3" r="5.6" /><path d="M48.6 44.8Q50 43.6 51.4 44.8M37.4 44.5L34.5 43.8M62.6 44.5L65.5 43.8" fill="none" />
    </g>
  )
  if (gafas === 'gato') return (
    <g fill="rgba(255,255,255,0.15)" stroke={LINEA} strokeWidth="1.900" strokeLinejoin="round">
      <path d="M48 42.500L36 40Q36.500 50.500 42.500 50.500Q48 50.500 48 42.500ZM52 42.500L64 40Q63.500 50.500 57.500 50.500Q52 50.500 52 42.500Z" /><path d="M48 43.800Q50 42.800 52 43.800" fill="none" />
    </g>
  )
  if (gafas === 'pasta') return (
    <g fill="rgba(255,255,255,0.15)" stroke={LINEA} strokeWidth="2.4">
      <rect x="37" y="40.8" width="11.4" height="9" rx="2.4" /><rect x="51.6" y="40.8" width="11.4" height="9" rx="2.4" /><path d="M48.4 44L51.6 44" />
    </g>
  )
  return null
}

function Sombrero({ som, cinta }) {
  switch (som) {
    case 'gorra': return (
      <g>
        <path d="M30 31 Q31 16 50 15 Q69 16 70 31 Z" fill="#57534E" />
        <rect x="31" y="29" width="38" height="4" fill="#1C1917" />
        <path d="M34 33 Q50 40 66 33 L66 35 Q50 42 34 35 Z" fill="#1C1917" />
        <circle cx="50" cy="24" r="2.6" fill={ORO} />
      </g>
    )
    case 'kepi': return (
      <g>
        <path d="M34 32 L36 14 L64 14 L66 32 Z" fill="#1E3A8A" />
        <rect x="34" y="26" width="32" height="6" fill="#1C1917" />
        <path d="M37 18 L63 18 M37 22 L63 22" stroke={ORO} strokeWidth="1.2" />
        <path d="M34 32 Q50 38 66 32 L66 34 Q50 40 34 34 Z" fill="#1C1917" />
      </g>
    )
    case 'boina': return (
      <g>
        <path d="M30 33 Q26 20 46 18 Q66 16 70 28 L68 33 Z" fill="#111827" />
        <circle cx="38" cy="27" r="2.4" fill={ORO} /><circle cx="44" cy="25.5" r="2.4" fill="#E5E7EB" />
      </g>
    )
    case 'bicornio': return (
      <g>
        <path d="M18 34 Q30 6 50 14 Q70 6 82 34 Q66 26 50 28 Q34 26 18 34 Z" fill="#111827" />
        <circle cx="50" cy="21" r="3.4" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.1" /><circle cx="50" cy="21" r="1.2" fill="#DC2626" />
      </g>
    )
    case 'tricornio': return <path d="M24 32 Q30 16 50 17 Q70 16 76 32 Q62 25 50 28 Q38 25 24 32 Z" fill="#111827" />
    case 'chistera': return (
      <g>
        <rect x="36" y="2" width="28" height="26" rx="1" fill="#111827" />
        <rect x="36" y="22" width="28" height="3" fill="#374151" />
        <rect x="28" y="27" width="44" height="4" rx="2" fill="#111827" />
      </g>
    )
    case 'fedora': return (
      <g>
        <path d="M35 29 Q35 15 50 15 Q65 15 65 29 Z" fill="#292524" />
        <path d="M44 16 Q50 20 56 16" stroke="#1C1917" strokeWidth="1.4" fill="none" />
        <rect x="35" y="25" width="30" height="3.2" fill="#0C0A09" />
        <ellipse cx="50" cy="30" rx="22" ry="3.2" fill="#292524" />
      </g>
    )
    case 'corona': return (
      <g>
        <path d="M34 30 L34 16 L40 23 L45 13 L50 21 L55 13 L60 23 L66 16 L66 30 Z" fill={ORO} stroke="#A16207" strokeWidth="1" />
        <circle cx="50" cy="26" r="2" fill="#DC2626" /><circle cx="41" cy="27" r="1.5" fill="#2563EB" /><circle cx="59" cy="27" r="1.5" fill="#2563EB" />
      </g>
    )
    case 'laurel': return (
      <g fill="#65A30D">
        {[[-1, 33, 30], [-1, 37, 26.5], [-1, 42, 24.5], [1, 58, 24.5], [1, 63, 26.5], [1, 67, 30]].map(([s, x, y]) => (
          <ellipse key={x} cx={x} cy={y} rx="3.4" ry="1.8" transform={`rotate(${s * 35} ${x} ${y})`} />
        ))}
      </g>
    )
    case 'casco': return (
      <g>
        <path d="M31 40 Q30 15 50 13 Q70 15 69 40 L66 40 Q66 26 50 25 Q34 26 34 40 Z" fill="#94A3B8" stroke="#475569" strokeWidth="1" />
        <path d="M50 13 L50 25" stroke="#475569" strokeWidth="1.2" />
        <rect x="48.2" y="25" width="3.6" height="18" rx="1" fill="#94A3B8" stroke="#475569" strokeWidth="0.8" />
        <path d="M31 40 L31 56 Q34 60 36 55 L35 40 Z M69 40 L69 56 Q66 60 64 55 L65 40 Z" fill="#CBD5E1" />
      </g>
    )
    case 'tocado': return (
      <g>
        <path d="M32 40 Q31 22 50 22 Q69 22 68 40 L72 68 L65.5 68 L65.5 38 Q50 31 34.5 38 L34.5 68 L28 68 Z" fill="#111827" />
        <path d="M32 33 Q50 26 68 33 L68 36 Q50 29 32 36 Z" fill={ORO} />
        <path d="M50 24 Q47 20 50 16 Q53 20 50 24 Z" fill={ORO} />
      </g>
    )
    case 'toca': return (
      <g>
        <path d="M29 44 Q28 18 50 18 Q72 18 71 44 L74 74 L26 74 Z" fill="#F5F5F4" />
        <path d="M34 42 Q34 26 50 26 Q66 26 66 42 Q66 60 50 66 Q34 60 34 42 Z" fill="#D6D3D1" />
        <path d="M32 27Q50 19 68 27" stroke={ORO} strokeWidth="3" fill="none" /><path d="M30 46Q29 60 32 72M70 46Q71 60 68 72" stroke="#D6D3D1" strokeWidth="1.4" fill="none" />
      </g>
    )
    case 'toca_fr': return (
      <g>
        <path d="M30 46 Q28 20 50 19 Q72 20 70 46 L74 70 L64 70 L66 46 Q64 30 50 29 Q36 30 34 46 L36 70 L26 70 Z" fill="#111827" />
        <path d="M33 42 Q33 27 50 26 Q67 27 67 42" stroke={ORO} strokeWidth="1.8" fill="none" />
      </g>
    )
    case 'cofia': return (
      <g>
        <path d="M31 43Q27 15 50 14.500Q73 15 69 43Q66 30 50 28.500Q34 30 31 43Z" fill="#F5F5F4" />
        <path d="M31 43Q33.500 38 33.500 35.500Q37 34 38 31Q42 31.500 44 29Q47.500 30.500 50 28.200Q52.500 30.500 56 29Q58 31.500 62 31Q63 34 66.500 35.500Q66.500 38 69 43Q66 30 50 27Q34 30 31 43Z" fill="#fff" stroke="#D6D3D1" strokeWidth="0.800" strokeLinejoin="round" />
        <path d="M31.500 28.500Q50 19.500 68.500 28.500" stroke={cinta ?? '#93C5FD'} strokeWidth="2.600" fill="none" />
      </g>
    )
    case 'capota': return (
      <g>
        <path d="M27 50Q20 12 50 11Q80 12 73 50Q71.500 55 68 58Q70 34 50 28Q30 34 32 58Q28.500 55 27 50Z" fill="#E3C27A" />
        <path d="M32 58Q30 34 50 28Q70 34 68 58" stroke="#B98F3D" strokeWidth="1.400" fill="none" />
        <path d="M27.500 40Q31 17 50 16.500Q69 17 72.500 40" stroke={cinta ?? '#166534'} strokeWidth="3" fill="none" />
        <path d="M31 56Q36 66 47 72M69 56Q64 66 53 72" stroke={cinta ?? '#166534'} strokeWidth="2" fill="none" />
        <path d="M50 73L41.500 69.500V77.500ZM50 73L58.500 69.500V77.500Z" fill={cinta ?? '#166534'} />
      </g>
    )
    case 'marina': return (
      <g>
        <path d="M30 27Q31 13.500 50 12.500Q69 13.500 70 27Q60 23.500 50 23.500Q40 23.500 30 27Z" fill="#F8FAFC" />
        <path d="M31.500 26Q50 20.500 68.500 26V31.500Q50 26 31.500 31.500Z" fill="#111827" />
        <path d="M30 31Q50 23.500 70 31Q72 35.500 66 35.500Q50 29.500 34 35.500Q28 35.500 30 31Z" fill="#111827" />
        <path d="M32 31.500Q50 25 68 31.500" stroke={ORO} strokeWidth="1.200" fill="none" />
        <path d="M50 15.500L52 19.500H48ZM45.500 20.500Q50 24 54.500 20.500" fill={ORO} stroke={ORO} strokeWidth="1.300" strokeLinejoin="round" />
      </g>
    )
    case 'panuelo': return (
      <g>
        <path d="M31.500 37Q28 13 48 12Q71 11 68.500 37Q50 27.500 31.500 37Z" fill={cinta ?? '#C2410C'} />
        <path d="M60 17Q66 5 76 9.500Q80 17 68 22ZM64 21Q76 17 80 25Q77 32 67 27Z" fill={cinta ?? '#C2410C'} />
        <path d="M31.500 33Q47 21.500 68.700 32M33 25Q47 15 67.500 23M61 17.500Q68 11 74 12.500M66 23Q74 21 77 25.500" stroke="#FDE68A" strokeWidth="1.700" fill="none" strokeLinecap="round" />
      </g>
    )
    case 'monja': return (
      <g>
        <path d="M27 46Q25 13 50 12.500Q75 13 73 46L79 78H21Z" fill="#111827" />
        <path d="M31.500 45Q29.500 21 50 20.500Q70.500 21 68.500 45Q69.500 63 62 74H38Q30.500 63 31.500 45Z" fill="#F5F5F4" />
        <path d="M34.500 43Q34 27.500 50 27Q66 27.500 65.500 43Q65 60 50 67.500Q35 60 34.500 43Z" fill="#E7E5E4" />
      </g>
    )
    case 'gorro': return <path d="M33 34 Q30 18 50 17 Q70 18 67 34 Q50 29 33 34 Z" fill="#111827" />
    case 'pluma': return (
      <g>
        <path d="M26 31 Q32 19 50 19 Q68 19 74 31 Q50 26 26 31 Z" fill="#111827" />
        <path d="M58 22 Q70 6 80 10 Q72 14 62 24 Z" fill="#F5F5F4" />
      </g>
    )
    default: return null
  }
}

// Ropa: los hombros, de y = 74 a 100.
function Ropa({ ropa, c, mujer }) {
  const hombros = 'M12 100 Q14 77 50 75 Q86 77 88 100 Z'
  switch (ropa) {
    case 'traje': case 'pajarita': return (
      <g>
        <path d={hombros} fill={c ?? '#1F2937'} />
        <path d="M42 75 L50 92 L58 75 Z" fill="#F8FAFC" />
        {ropa === 'traje'
          ? <path d="M48 78 L52 78 L53 92 L50 96 L47 92 Z" fill="#B91C1C" />
          : <path d="M43 76 L50 79 L57 76 L57 82 L50 79 L43 82 Z" fill="#111827" />}
        <path d="M42 75 L48 90 M58 75 L52 90" stroke="rgba(0,0,0,0.35)" strokeWidth="1.2" />
      </g>
    )
    case 'uniforme': return (
      <g>
        <path d={hombros} fill={c ?? '#57534E'} />
        <path d="M43 75 L50 84 L57 75 Z" fill="#E7E5E4" opacity="0.9" />
        <path d="M45 75 L50 81 L55 75" fill="#1C1917" />
        <rect x="16" y="80" width="14" height="4" rx="1" fill={ORO} transform="rotate(-14 23 82)" />
        <rect x="70" y="80" width="14" height="4" rx="1" fill={ORO} transform="rotate(14 77 82)" />
        <rect x="31" y="88" width="10" height="3" fill="#DC2626" /><rect x="31" y="91" width="10" height="3" fill="#2563EB" />
        <circle cx="50" cy="90" r="1.3" fill={ORO} /><circle cx="50" cy="96" r="1.3" fill={ORO} />
      </g>
    )
    case 'casaca': return (
      <g>
        <path d={hombros} fill={c ?? '#1E3A8A'} />
        <path d="M44 75 Q50 79 56 75 L58 82 Q54 92 50 90 Q46 92 42 82 Z" fill="#F8FAFC" />
        <path d="M44 84 Q47 89 50 87 Q53 89 56 84" stroke="#CBD5E1" strokeWidth="1" fill="none" />
        <circle cx="38" cy="90" r="1.3" fill={ORO} /><circle cx="62" cy="90" r="1.3" fill={ORO} />
      </g>
    )
    case 'gorguera': return (
      <g>
        <path d={hombros} fill={c ?? '#111827'} />
        <ellipse cx="50" cy="74" rx="15" ry="5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.9" />
        <path d="M37 74 Q40 77 43 74 Q46 77 50 74 Q54 77 57 74 Q60 77 63 74" stroke="#CBD5E1" strokeWidth="0.9" fill="none" />
        {mujer && [36, 43, 50, 57, 64].map(x => <circle key={x} cx={x} cy={88 - Math.abs(50 - x) * 0.25} r="1.4" fill="#F8FAFC" />)}
      </g>
    )
    case 'armadura': return (
      <g>
        <path d={hombros} fill="#94A3B8" stroke="#475569" strokeWidth="1" />
        <path d="M20 86 Q30 80 38 84 M62 84 Q70 80 80 86" stroke="#475569" strokeWidth="1.6" fill="none" />
        <path d="M44 75 L56 75 L58 82 L42 82 Z" fill="#64748B" />
        {c && <path d="M50 84 L50 100 M43 91 L57 91" stroke={c} strokeWidth="3.5" />}
      </g>
    )
    case 'toga': return (
      <g>
        <path d={hombros} fill={c ?? '#F5F5F4'} />
        <path d="M14 98 Q30 80 58 76 Q40 88 36 100 Z" fill="rgba(0,0,0,0.12)" />
        <path d="M60 76 Q74 82 80 96" stroke="rgba(0,0,0,0.18)" strokeWidth="1.4" fill="none" />
      </g>
    )
    case 'manto': return (
      <g>
        <path d={hombros} fill={c ?? '#991B1B'} />
        <path d="M22 84 Q36 76 50 76 Q64 76 78 84 L76 88 Q64 81 50 81 Q36 81 24 88 Z" fill="#F8FAFC" />
        {[30, 40, 50, 60, 70].map(x => <circle key={x} cx={x} cy={x === 50 ? 79 : x === 40 || x === 60 ? 80 : 83} r="0.9" fill="#111827" />)}
      </g>
    )
    case 'habito': return (
      <g>
        <path d={hombros} fill={c ?? '#44403C'} />
        <path d="M30 78 Q50 70 70 78 Q66 88 50 88 Q34 88 30 78 Z" fill="rgba(0,0,0,0.25)" />
      </g>
    )
    case 'bata': return (
      <g>
        <path d={hombros} fill="#F8FAFC" />
        <path d="M42 75 L50 90 L58 75 Z" fill={c ?? '#334155'} />
        <path d="M40 75 L47 96 M60 75 L53 96" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="64" y="88" width="9" height="6" rx="1" fill="none" stroke="#CBD5E1" strokeWidth="1" />
        <path d="M67 84 L67 89" stroke="#2563EB" strokeWidth="1.6" />
      </g>
    )
    case 'estampada': return (
      <g>
        <path d={hombros} fill={c ?? '#B45309'} />
        {[[26, 88], [38, 84], [62, 84], [74, 88], [32, 96], [50, 96], [68, 96]].map(([x, y]) => (
          <path key={x + '-' + y} d={`M${x - 3} ${y} L${x} ${y - 3} L${x + 3} ${y} L${x} ${y + 3} Z`} fill="#FDE68A" />
        ))}
        <path d="M44 75 L50 81 L56 75" stroke="#78350F" strokeWidth="1.5" fill="none" />
      </g>
    )
    case 'encaje': return (
      <g>
        <path d={hombros} fill={c ?? '#1F2937'} />
        <path d="M37 77.500Q50 73 63 77.500Q66 83 61.500 86.500Q58.500 84 56 87.500Q53 84.500 50 88Q47 84.500 44 87.500Q41.500 84 38.500 86.500Q34 83 37 77.500Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.800" />
        <circle cx="50" cy="82" r="1.900" fill={ORO} />
      </g>
    )
    case 'mao': return (
      <g>
        <path d={hombros} fill={c ?? '#B91C1C'} />
        <path d="M41.500 70.500Q50 76 58.500 70.500L59.500 79Q50 84 40.500 79Z" fill={c ?? '#B91C1C'} stroke="rgba(0,0,0,0.3)" strokeWidth="1" />
        <path d="M50 81.500Q55 90 68 90.500" stroke={ORO} strokeWidth="1.500" fill="none" />
        {[[50.500, 82.500], [57, 88], [66.500, 90.500]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.500" fill={ORO} />)}
      </g>
    )
    case 'solapas': return (
      <g>
        <path d={hombros} fill={c ?? '#57534E'} />
        <path d="M43 75L50 86L57 75Z" fill="var(--piel)" />
        <path d="M43 74L36 80L46.500 90L50 85ZM57 74L64 80L53.500 90L50 85Z" fill="rgba(255,255,255,0.3)" />
        <rect x="26" y="89" width="13" height="9" rx="1.200" fill="rgba(0,0,0,0.16)" /><rect x="61" y="89" width="13" height="9" rx="1.200" fill="rgba(0,0,0,0.16)" />
      </g>
    )
    case 'vestido': return (
      <g>
        <path d={hombros} fill={c ?? '#7C3AED'} />
        <path d="M42 75 Q50 84 58 75 Z" fill="var(--piel)" />
      </g>
    )
    case 'camisa': default: return (
      <g>
        <path d={hombros} fill={c ?? '#475569'} />
        <path d="M43 75 L50 82 L57 75 L54 74 L50 79 L46 74 Z" fill="rgba(255,255,255,0.35)" />
      </g>
    )
  }
}

// Sombra de cada tono de piel (nariz, mejilla, cuello, arrugas) y labios.
const SOMBRA = ['#D29F7C', '#BE8258', '#9F6B45', '#754628', '#452818']
const LABIO = ['#B5574F', '#A34A42', '#8C3F36', '#6E2F2A', '#4C201F']
const IRIS = { marron: '#6B3F1D', negro: '#2A1A12', azul: '#3B7FC4', verde: '#4E8A55', gris: '#6F8594' }

// El cráneo es igual para todos (así encajan pelo y sombreros); cambia de los
// pómulos a la barbilla. my = barbilla; k = anchura de la cabeza entera.
const FORMAS = {
  oval: { my: 66, k: 0.98, d: 'C66 55 60.5 66 50 66C39.5 66 34 55 34 44' },
  redonda: { my: 65.5, k: 1.08, d: 'C67.5 57 61.5 65.5 50 65.5C38.5 65.5 32.5 57 34 44' },
  larga: { my: 70, k: 0.95, d: 'C66.5 57 60.5 70 50 70C39.5 70 33.5 57 34 44' },
  cuadrada: { my: 68, k: 1.03, d: 'C66.5 52 66.5 58 63.5 61.5C59 66.5 55 68 50 68C45 68 41 66.5 36.5 61.5C33.5 58 33.5 52 34 44' },
  ancha: { my: 67, k: 1.1, d: 'C68 56 63.5 67 50 67C36.5 67 32 56 34 44' },
  corazon: { my: 67.5, k: 1.02, d: 'C65.5 54 56.5 67.5 50 67.5C43.5 67.5 34.5 54 34 44' },
  fina: { my: 69, k: 0.9, d: 'C65.5 56 57.5 69 50 69C42.5 69 34.5 56 34 44' },
}

function Ojos({ tipo, iris, mujer, kohl, som }) {
  const ry = { grandes: 3.3, entornados: 1.7, rasgados: 1.9, hundidos: 2.3 }[tipo] ?? 2.6
  const giro = { caidos: 11, rasgados: -9 }[tipo] ?? 0
  return [-1, 1].map(s => (
    <g key={s} transform={`translate(${50 + s * 7} 45) scale(${s} 1) rotate(${giro})`}>
      {tipo === 'hundidos' && <ellipse cx="0" cy="-0.5" rx="5" ry="4.3" fill={som} opacity="0.45" />}
      <ellipse rx="3.9" ry={ry} fill="#FFFDF8" />
      <circle cx={s * 0.2} cy={tipo === 'entornados' || tipo === 'rasgados' ? 0.1 : 0.2} r={Math.min(2.1, ry + 0.2)} fill={IRIS[iris] ?? IRIS.marron} />
      <circle cx={s * 0.2} cy="0.2" r="1" fill="#120C08" /><circle cx={s * 0.2 + s * 0.8} cy="-0.7" r="0.6" fill="#fff" />
      <path d={`M-4 ${ry * 0.15}Q0 ${-ry * 1.9} 4.2 ${ry * 0.1}`} fill="none" stroke={LINEA} strokeWidth={kohl ? 1.9 : mujer ? 1.5 : 1.1} strokeLinecap="round" />
      {mujer && !kohl && <path d="M3.8 -0.4L5.6 -2M2.8 -1.7L4 -3.4" stroke={LINEA} strokeWidth="0.9" strokeLinecap="round" />}
      {kohl && <path d="M3.8 0L8.5 -0.6M-3.5 1Q0 3.8 3.8 0.6" fill="none" stroke={LINEA} strokeWidth="1.3" strokeLinecap="round" />}
      {tipo === 'entornados' && <path d="M-3.7 -2.600Q0 -4 4 -2.3" fill="none" stroke={som} strokeWidth="1" strokeLinecap="round" />}
    </g>
  ))
}
const CEJAS = {
  fina: ['M-4 -5.2Q0.5 -7.2 4.5 -5', 1.1], recta: ['M-4.2 -5.300L4.6 -5.9', 1.8], poblada: ['M-4.8 -4.900Q0 -7.2 5.2 -5', 3],
  arqueada: ['M-4.2 -5.300Q1.5 -9.8 5 -5', 1.5], caida: ['M-3.8 -7Q1 -7.2 5 -3.6', 1.9], junta: ['M-5 -3.600Q-1 -6 4.8 -6.8', 2.4],
}
function Nariz({ tipo, som }) {
  const linea = { fill: 'none', stroke: som, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }
  switch (tipo) {
    case 'aguilena': return <><path d="M51 42.500Q45.5 46.5 45.8 53.500Q48 55 50.5 54Z" fill={som} opacity="0.55" /><path d="M50.5 43Q45.5 46.5 45.8 53Q48 55.3 53.2 53.3" {...linea} /></>
    case 'larga': return <><path d="M50.5 42L46.8 54.500Q49 56.5 51 55.500Z" fill={som} opacity="0.5" /><path d="M46.6 53.800Q47.5 57 50 56.200Q52.5 57 53.4 53.8" {...linea} /></>
    case 'ancha': return <><path d="M49 46Q46.5 49 45.5 52.500H50Z" fill={som} opacity="0.4" /><path d="M45.8 50.800Q43.8 54.2 47.3 54Q50 55.8 52.7 54Q56.2 54.2 54.2 50.8" {...linea} strokeWidth="1.7" /></>
    case 'bulbo': return <><circle cx="50" cy="51.5" r="4" fill={som} opacity="0.5" /><path d="M46 50.300Q44.5 54 47.5 54Q50 56.3 52.5 54Q55.5 54 54 50.3" {...linea} /></>
    case 'afilada': return <><path d="M50.5 42.500L46.8 54H50.800Z" fill={som} opacity="0.6" /><path d="M46.8 54L50.5 55L52.5 53.7" {...linea} strokeWidth="1.3" /></>
    case 'pequena': return <path d="M47.8 52Q50 54.2 52.2 52" {...linea} strokeWidth="1.6" />
    default: return <><path d="M50.5 44L47.2 53Q49 54.3 50.8 53.800Z" fill={som} opacity="0.45" /><path d="M47 52.500Q47.5 54.6 50 54.200Q52.5 54.6 53 52.5" {...linea} strokeWidth="1.4" /></>
  }
}
function Boca({ tipo, mujer, labio }) {
  const c = mujer ? (labio === LABIO[0] ? '#C4525A' : '#A63E45') : labio
  const l = { fill: 'none', stroke: c, strokeLinecap: 'round', strokeLinejoin: 'round' }
  switch (tipo) {
    case 'risa': return <><path d="M43.5 58.300Q50 60 56.5 58.300Q55 64 50 64T43.5 58.300Z" fill="#7A2530" /><path d="M44.5 58.700Q50 60.2 55.5 58.700Q55 61.2 50 61.300T44.5 58.700Z" fill="#fff" /><path d="M43.5 58.300Q50 60 56.5 58.3" {...l} strokeWidth={mujer ? 1.8 : 1.2} /></>
    case 'sonrisa': return <path d="M43.8 58.300Q50 62.8 56.2 58.3" {...l} strokeWidth={mujer ? 1.9 : 1.7} />
    case 'llena': return <><path d="M44.5 59.500Q47.5 57 50 58.300Q52.5 57 55.5 59.500Q50 60.5 44.5 59.500Z" fill={c} /><path d="M44.8 59.600Q50 64.5 55.2 59.600Q50 60.8 44.8 59.600Z" fill={c} opacity="0.75" /></>
    case 'labio': return <><path d="M45 59.200H55" {...l} strokeWidth="1.5" /><path d="M46 60.300Q50 65 54 60.300Z" fill={c} opacity="0.8" /></>
    case 'abajo': return <path d="M44.5 60.800Q50 57.5 55.5 60.8" {...l} strokeWidth={mujer ? 2.2 : 1.7} />
    default: return <path d="M45 59.400Q50 60.5 55 59.2" {...l} strokeWidth={mujer ? 1.9 : 1.6} />
  }
}
function Edad({ edad, extras, my, som }) {
  const l = { fill: 'none', stroke: som, strokeLinecap: 'round' }
  return (
    <>
      {edad >= 1 && <path d="M43.5 53.500Q41.3 56 41.5 59M56.5 53.500Q58.7 56 58.5 59" {...l} strokeWidth="1.1" />}
      {edad >= 2 && <path d="M42.5 34.500Q50 33.3 57.5 34.500M44 37Q50 36 56 37M36.2 44.500L34.8 43.300M36.2 46.300L34.8 47.300M63.8 44.500L65.2 43.300M63.8 46.300L65.2 47.3" {...l} strokeWidth="0.9" />}
      {(edad >= 2 || extras.includes('ojeras')) && <path d="M39.5 49Q43 51.3 46.5 49M53.5 49Q57 51.3 60.5 49" {...l} strokeWidth="1.1" />}
      {extras.includes('hoyuelo') && <path d={`M50 ${my - 3.8}V${my - 1.8}`} {...l} strokeWidth="1.5" />}
      {extras.includes('lunar') && <circle cx="58.5" cy="55.5" r="1.2" fill="#5A3420" />}
    </>
  )
}

// entero: la cara cabe siempre, aunque sobre fondo a los lados (cartas apaisadas);
// si no, llena el hueco y recorta por abajo
export default function Retrato({ p, className = '', entero = false }) {
  const r = RASGOS[p.id] ?? {}
  const cara = CARAS[p.id] ?? { forma: 'oval', nariz: 'recta', ojos: 'normal', iris: 'marron', cejas: 'recta', boca: 'fina', edad: 0, extras: [] }
  const mujer = p.atributos?.genero === 'mujer'
  const tono = r.piel ?? 0
  const piel = PIEL[tono], som = SOMBRA[tono]
  const pelo = r.pelo ?? (mujer ? 'melena' : 'corto')
  const cPelo = PELO[r.cpelo ?? 'castano']
  const cBarba = PELO[r.cbarba ?? r.cpelo ?? 'castano']
  const cCeja = { blanco: '#B8B4AE', canoso: '#7C8089', rubio: '#A97B2B', pelirrojo: '#8A3D1E', castano: '#3E2613' }[r.cpelo ?? 'castano'] ?? '#1C1917'
  const F = FORMAS[cara.forma] ?? FORMAS.oval
  const [dCeja, wCeja] = CEJAS[cara.cejas] ?? CEJAS.recta
  const orejas = cara.extras.includes('orejas') ? 1.450 : 1
  // El casco y los tocados tapan también los lados: debajo no asoma el pelo
  const tapaPelo = ['casco', 'tocado', 'toca', 'toca_fr', 'monja'].includes(r.som)
  const calvo = pelo.startsWith('calvo')
  const velo = r.som === 'toca' || r.som === 'monja' // va detrás de la cara
  // Con sombrero o pelo alto el encuadre se aleja para que quepa; si no, se acerca
  const alto = Boolean(r.som) || ['alborotado', 'moño', 'empolvado'].includes(pelo)
  return (
    <svg viewBox={alto ? '12 3 76 82' : '16 11.6 68 73.4'} preserveAspectRatio={entero ? 'xMidYMax meet' : 'xMidYMin slice'} className={className} style={{ '--piel': piel }} aria-hidden="true">
      <g transform="translate(0 -5)"><Ropa ropa={r.ropa ?? (mujer ? 'vestido' : 'camisa')} c={r.cropa} mujer={mujer} /></g>
      <g transform={`translate(50 0) scale(${F.k} 1) translate(-50 0)`}>
        {!velo && <PeloDetras pelo={pelo} c={cPelo} />}
        {velo && <Sombrero som={r.som} />}
        <path d="M43.5 56H56.500V74Q50 80 43.5 74Z" fill={piel} /><path d={`M43.5 ${F.my - 4}H56.500V${F.my + 2.5}Q50 ${F.my + 7} 43.5 ${F.my + 2.5}Z`} fill={som} opacity="0.75" />
        {cara.extras.includes('papada') && <path d={`M36.5 57Q38 ${F.my + 5.5} 50 ${F.my + 5.5}T63.5 57Z`} fill={piel} stroke={som} strokeWidth="1" />}
        {[-1, 1].map(s => <g key={s} transform={`translate(${50 + s * 16.3} 47) scale(${s * orejas} ${orejas})`}><ellipse rx="3" ry="4.5" fill={piel} /><path d="M0.8 -2.300Q2 0 0.3 2.2" fill="none" stroke={som} strokeWidth="1.1" strokeLinecap="round" /></g>)}
        <path d={`M34 44C34 32 40 26.5 50 26.500C60 26.5 66 32 66 44${F.d}Z`} fill={piel} />
        <path d={`M59 28.800C64 32 66 37 66 44${F.d.split('C').slice(0, 2).join('C')}C59 ${F.my - 3} 62.5 50 59 28.800Z`} fill={som} opacity="0.28" />
        {calvo && <path d="M41 31.500Q45 28.8 50 28.8" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.8" strokeLinecap="round" />}
        {mujer && cara.edad === 0 && <><circle cx="40" cy="52.5" r="3" fill="#E8645A" opacity="0.2" /><circle cx="60" cy="52.5" r="3" fill="#E8645A" opacity="0.2" /></>}
        <Edad edad={cara.edad} extras={cara.extras} my={F.my} som={som} />
        <Ojos tipo={cara.ojos} iris={cara.iris} mujer={mujer} kohl={cara.extras.includes('kohl')} som={som} />
        {[-1, 1].map(s => <path key={s} d={dCeja} transform={`translate(${50 + s * 7} 45) scale(${s} 1)`} fill="none" stroke={cCeja} strokeWidth={wCeja * (mujer ? 0.75 : 1)} strokeLinecap="round" />)}
        <Nariz tipo={cara.nariz} som={som} />
        <Boca tipo={cara.boca} mujer={mujer} labio={LABIO[tono]} />
        <g transform={`translate(0 ${(F.my - 66) * 0.8})`}><Barba barba={r.barba} bigote={null} c={cBarba} /></g>
        <g transform="translate(0 1.2)"><Barba bigote={r.bigote ?? (['corta', 'larga', 'puntiaguda', 'perilla'].includes(r.barba) ? 'fino' : undefined)} c={cBarba} /></g>
        {['corta', 'larga', 'puntiaguda'].includes(r.barba) && <path d="M46.5 60.300Q50 61.5 53.5 60.3" fill="none" stroke={LABIO[tono]} strokeWidth="1.8" strokeLinecap="round" />}
        {!tapaPelo && <PeloDelante pelo={pelo} c={cPelo} />}
        {!tapaPelo && !r.som && !calvo && !['rizado', 'rizos', 'tonsura'].includes(pelo) && <path d="M39 29.500Q43.5 26 50 25.8" fill="none" stroke="#fff" strokeOpacity="0.28" strokeWidth="1.6" strokeLinecap="round" />}
        <Gafas gafas={r.gafas} />
        {r.ext?.includes('cigarro') && <g><rect x="54" y="59" width="13" height="3" rx="1" fill="#78350F" transform="rotate(12 54 59)" /><circle cx="67" cy="62.5" r="1.3" fill="#F97316" /></g>}
        {(mujer && !r.ext?.includes('sin_pendientes')) && <><circle cx="33.5" cy="53" r="1.7" fill={ORO} /><circle cx="66.5" cy="53" r="1.7" fill={ORO} /></>}
        {!velo && <Sombrero som={r.som} cinta={r.cinta} />}
        {r.som === 'monja' && <path d={`M34.500 50Q38 ${F.my + 0.5} 50 ${F.my + 0.8}Q62 ${F.my + 0.5} 65.500 50Q67 66 64 80H36Q33 66 34.500 50Z`} fill="#F5F5F4" />}
        {r.ext?.includes('gafas_piloto') && <g><path d="M30.5 26Q50 20 69.5 26" fill="none" stroke="#44403C" strokeWidth="3" /><path d="M39 19.5H61Q63 24 60 27H53L50 25L47 27H40Q37 24 39 19.5Z" fill="#1F2937" stroke="#A8A29E" strokeWidth="1.4" strokeLinejoin="round" /><path d="M41 22L45 21M54 22L58 21" stroke="#fff" strokeOpacity="0.6" strokeWidth="1.2" strokeLinecap="round" /></g>}
      </g>
      {r.ext?.includes('lazo_cuello') && <g fill="#111827"><path d="M43.300 68.500Q50 73.500 56.700 68.500V71Q50 76 43.300 71Z" /><path d="M50 73.500L45 71V76.500ZM50 73.500L55 71V76.500Z" /></g>}
      {r.ext?.includes('lazo_pelo') && <path d="M33.200 36Q36.500 25.500 50 25.200Q63.500 25.500 66.800 36" fill="none" stroke="#F1D9A7" strokeWidth="2.800" strokeLinecap="round" />}
      {r.ext?.includes('perlas') && [38, 43, 50, 57, 62].map(x => <circle key={x} cx={x} cy={x === 50 ? 79 : x === 43 || x === 57 ? 78 : 75.5} r="1.6" fill="#F8FAFC" />)}
      {r.ext?.includes('collar_egipcio') && <path d="M34 73Q50 90 66 73L60 73Q50 82 40 73Z" fill={ORO} stroke="#0EA5E9" strokeWidth="1.2" />}
    </svg>
  )
}
