// /recursos/cientificas — mujeres científicas para clase (11 de febrero y todo
// el año): las historias de las 24, cuatro materiales para imprimir y una clase
// de 50 minutos. El juego es /juegos/quien-es-quien/cientificas.
//
// Los textos de cada una viven en src/data/cientificas.js: los mismos en el
// juego, en las cartas de papel y aquí.
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useLang } from '../context/LangContext'
import { trackEvent } from '../lib/analytics'
import { CIENTIFICAS, CAMPOS, LUGARES, SIGUE, nombreDe } from '../data/cientificas'
import { camposDe, cuandoDe } from '../lib/cientificasJuego'
import Retrato from '../components/quienEsQuien/Retrato'
import { EtiquetasCampo, RetratoCampo } from '../components/cientificas/Carta'
import { MedallaNobel } from '../components/cientificas/Campo'
import { HojaCartas, HojaColorear, HojaFicha, HojaTablero } from '../components/cientificas/Hojas'
import { VisorHoja } from '../components/HojasImprimibles'
import EnviarClase from '../components/EnviarClase'
import BreadcrumbSchema from '../components/BreadcrumbSchema'
import SEOEstatico from '../components/SEOEstatico'

const RUTA = '/recursos/cientificas'
const JUEGO = '/juegos/quien-es-quien/cientificas'
const T = (es, en, ca) => ({ es, en, ca })
const porId = id => CIENTIFICAS.find(c => c.id === id)
const TARJETA = 'rounded-2xl border border-white/10 bg-[#141b2e]'

const TITULO = T('Mujeres científicas: fichas, cartas y juego para clase', 'Women in science: cards, printables and a game for class', 'Dones científiques: fitxes, cartes i joc per a classe')

// A quién se lo contaron de otra manera en su época: lo dice su historia
const SIN_MERITO = ['anning', 'noether', 'meitner', 'wu', 'rosalind_franklin']
const FILTROS = [
  { id: 'todas', label: T('Todas', 'All', 'Totes'), vale: () => true },
  { id: 'espanolas', label: T('Españolas', 'Spanish', 'Espanyoles'), vale: c => c.pais === 'espana' },
  { id: 'nobel', label: T('Con premio Nobel', 'Nobel Prize winners', 'Amb premi Nobel'), vale: c => c.nobel },
  { id: 'merito', label: T('El mérito se lo llevó otro', 'Someone else got the credit', 'El mèrit se’l va endur un altre'), vale: c => SIN_MERITO.includes(c.id) },
  ...Object.entries(CAMPOS).map(([id, k]) => ({ id, label: k.nombre, vale: c => c.campos.includes(id) })),
]

const HOJAS = [
  { id: 'tablero', titulo: T('Tablero para jugar en pareja', 'Board to play in pairs', 'Tauler per jugar en parella'), hojas: T('1 hoja por alumno', '1 sheet per pupil', '1 full per alumne'),
    texto: T('Las 24 en una hoja. Cada cual elige a una en secreto, y se pregunta y se tacha a lápiz.', 'All 24 on one sheet. Each player picks one in secret, then you ask and cross out in pencil.', 'Les 24 en un full. Cadascú en tria una en secret, i es pregunta i es ratlla amb llapis.') },
  { id: 'cartas', titulo: T('Cartas para recortar', 'Cards to cut out', 'Cartes per retallar'), hojas: T('3 hojas', '3 sheets', '3 fulls'),
    texto: T('Con la historia de cada una. Sirven para ordenarlas por fecha en el suelo de la clase o para montar un mural.', 'With each one’s story. Use them to line the scientists up by date on the classroom floor or to make a display.', 'Amb la història de cadascuna. Serveixen per ordenar-les per data al terra de la classe o per muntar un mural.') },
  { id: 'colorear', titulo: T('Dibujos para colorear', 'Colouring pages', 'Dibuixos per pintar'), hojas: T('6 hojas, o 24 grandes', '6 sheets, or 24 large ones', '6 fulls, o 24 de grans'),
    texto: T('Los retratos en línea, con su nombre en letras huecas y lo que descubrió cada una.', 'The portraits as line drawings, with the name in hollow letters and what each one discovered.', 'Els retrats en línia, amb el nom en lletres buides i el que va descobrir cadascuna.') },
  { id: 'ficha', titulo: T('Ficha de búsqueda', 'Search worksheet', 'Fitxa de cerca'), hojas: T('1 hoja y las soluciones', '1 sheet plus answers', '1 full i les solucions'),
    texto: T('Ocho preguntas que se contestan leyendo las cartas y una carta en blanco para añadir a la número 25.', 'Eight questions answered by reading the cards, and a blank card for adding number 25.', 'Vuit preguntes que es contesten llegint les cartes i una carta en blanc per afegir la número 25.') },
]

const CLASE = [
  [5, T('Los papeles', 'The slips of paper', 'Els papers'), T('Cada alumno escribe en un papel todas las científicas que conoce y, por detrás, todos los científicos. Se guarda para el final.', 'Each pupil writes down every woman scientist they know and, on the back, every man. Keep the slips for the end.', 'Cada alumne escriu en un paper totes les científiques que coneix i, al darrere, tots els científics. Es guarda per al final.')],
  [15, T('Entre todos, en la pizarra', 'All together, on the board', 'Entre tots, a la pissarra'), T('Proyecta el juego en nivel fácil. Cada mesa propone una pregunta y se vota la que más descarte. Cuando aparece la científica, alguien lee su historia en voz alta.', 'Project the game on easy. Each table suggests a question and the class votes for the one that rules out the most. When the scientist appears, someone reads her story aloud.', 'Projecta el joc en nivell fàcil. Cada taula proposa una pregunta i es vota la que més descarti. Quan apareix la científica, algú llegeix la seva història en veu alta.')],
  [15, T('Por parejas', 'In pairs', 'Per parelles'), T('Con el tablero de papel, o con un ordenador para cada dos y el enlace del juego. Quien termina pasa al nivel medio.', 'With the paper board, or with one computer between two and the link to the game. Those who finish move up to medium.', 'Amb el tauler de paper, o amb un ordinador per a cada dos i l’enllaç del joc. Qui acaba passa al nivell mitjà.')],
  [10, T('La número 25', 'Number 25', 'La número 25'), T('Cada pareja busca a una científica que no esté en el juego, mejor si trabaja hoy o es de cerca de aquí, y le hace su carta.', 'Each pair finds a woman scientist who isn’t in the game, ideally someone working today or from nearby, and makes her card.', 'Cada parella busca una científica que no sigui al joc, millor si treballa avui o és de prop d’aquí, i li fa la seva carta.')],
  [5, T('¿Por qué conocíamos a tan pocas?', 'Why did we know so few?', 'Per què en coneixíem tan poques?'), T('Se vuelve a los papeles del principio. Lise Meitner, Chien-Shiung Wu y Rosalind Franklin son un buen comienzo: en los tres casos el Nobel fue para otros.', 'Go back to the slips from the start. Lise Meitner, Chien-Shiung Wu and Rosalind Franklin are a good way in: in all three cases the Nobel Prize went to others.', 'Es torna als papers del principi. Lise Meitner, Chien-Shiung Wu i Rosalind Franklin són un bon començament: en els tres casos el Nobel va ser per a altres.')],
]

const PREGUNTAS = [
  [T('¿Por qué el 11 de febrero?', 'Why 11 February?', 'Per què l’11 de febrer?'),
    T('Porque lo eligió la Asamblea General de la ONU. El 22 de diciembre de 2015 aprobó la resolución 70/212, que proclama el 11 de febrero de cada año Día Internacional de las Mujeres y las Niñas en la Ciencia. Se celebra desde 2016.', 'Because the UN General Assembly chose it. On 22 December 2015 it adopted resolution 70/212, which proclaims 11 February of each year the International Day of Women and Girls in Science. It has been observed since 2016.', 'Perquè el va triar l’Assemblea General de l’ONU. El 22 de desembre de 2015 va aprovar la resolució 70/212, que proclama l’11 de febrer de cada any Dia Internacional de les Dones i les Nenes en la Ciència. Se celebra des del 2016.')],
  [T('¿Para qué cursos sirve?', 'Which years is it for?', 'Per a quins cursos serveix?'),
    T('Los dibujos para colorear, desde los primeros cursos de Primaria. El juego en fácil, desde 4.º o 5.º. El nivel medio, la ficha y las historias completas, para 6.º y la ESO. En difícil hay que acordarse de quién es quién: es un buen reto al terminar.', 'The colouring pages, from the first years of primary school. The game on easy, from about age 9. Medium level, the worksheet and the full stories, from age 11 up. On hard you have to remember who is who: a good challenge to finish with.', 'Els dibuixos per pintar, des dels primers cursos de Primària. El joc en fàcil, des de 4t o 5è. El nivell mitjà, la fitxa i les històries completes, per a 6è i l’ESO. En difícil cal recordar qui és qui: és un bon repte per acabar.')],
  [T('¿Por qué no hay ninguna científica de hoy?', 'Why are there no scientists working today?', 'Per què no hi ha cap científica d’avui?'),
    T('Las 24 ya han muerto, y así se puede contar su historia entera. Para las de ahora está la carta número 25, que se rellena en clase.', 'All 24 have died, so their whole story can be told. Card number 25, which the class fills in, is for the scientists of today.', 'Les 24 ja han mort, i així se’n pot explicar la història sencera. Per a les d’ara hi ha la carta número 25, que s’omple a classe.')],
  [T('¿Las caras son las suyas?', 'Is that what they really looked like?', 'Les cares són les seves?'),
    T('Son dibujos nuestros. De Hipatia no se conserva ningún retrato de su época, así que la suya es imaginada.', 'They are our own drawings. No portrait of Hypatia from her own time survives, so hers is imagined.', 'Són dibuixos nostres. D’Hipàtia no es conserva cap retrat de la seva època, així que la seva és imaginada.')],
]

// Cómo es cada hoja, en pequeño y sobre papel
function Muestra({ id }) {
  const papel = 'bg-white rounded-[3px] shadow-lg shadow-black/40'
  if (id === 'tablero') return (
    <span className={`${papel} w-[106px] p-1.5 grid grid-cols-4 gap-[3px] -rotate-3`}>
      {CIENTIFICAS.slice(0, 16).map((c, i) => (
        <span key={c.id} className="relative block h-[25px] border border-black/25 rounded-[2px] overflow-hidden"><Retrato p={c} className="w-full h-full block" />
          {[1, 4, 7, 10, 13].includes(i) && <svg viewBox="0 0 10 10" className="absolute inset-0 w-full h-full" aria-hidden="true"><path d="M1.500 1.500l7 7M8.500 1.500l-7 7" stroke="#1f2937" strokeWidth="0.900" strokeLinecap="round" /></svg>}
        </span>
      ))}
    </span>
  )
  if (id === 'cartas') return (
    <span className="relative block w-[132px] h-[112px]">
      {['curie_irene', 'merian', 'lovelace'].map((x, i) => (
        <span key={x} className={`${papel} absolute w-[74px] h-[96px] p-1.5 flex flex-col`} style={{ left: i * 29, top: 6 + Math.abs(i - 1) * 6, transform: `rotate(${(i - 1) * 8}deg)` }}>
          <span className="block h-[52px] rounded-[2px] overflow-hidden border border-black/20"><Retrato p={porId(x)} className="w-full h-full block" /></span>
          {[100, 70, 88, 60].map((w, k) => <span key={k} className="block h-[3px] rounded mt-[5px] bg-black/25" style={{ width: `${w}%`, opacity: k ? 0.6 : 1.6 }} />)}
        </span>
      ))}
    </span>
  )
  if (id === 'colorear') return (
    <span className="relative block w-[128px] h-[116px]">
      <span className={`${papel} para-colorear absolute left-2 top-0 w-[88px] h-[114px] p-1.5 -rotate-2`}><span className="block h-[84px]"><Retrato p={porId('johnson')} entero className="w-full h-full block" /></span><span className="block h-[4px] w-3/4 mx-auto rounded bg-black/25 mt-1.5" /></span>
      <svg viewBox="0 0 40 90" className="absolute right-0 bottom-1 h-[88px]" aria-hidden="true"><g transform="rotate(14 20 45)"><path d="M14 20h12v50H14z" fill="#EDAE49" /><path d="M14 20h4v50h-4z" fill="#F7CE86" /><path d="M14 70h12l-6 14z" fill="#F1D2A8" /><path d="M18.200 80h3.600L20 84z" fill="#1f2937" /><path d="M14 12h12v8H14z" fill="#E4574C" /></g></svg>
    </span>
  )
  return (
    <span className={`${papel} w-[92px] h-[114px] p-2 flex flex-col gap-[7px] rotate-2`}>
      {[82, 64, 90].map((w, i) => <span key={i} className="flex items-center gap-1"><span className="w-[7px] h-[7px] rounded-full bg-[#1f2937]" /><span className="block h-[4px] rounded bg-black/30" style={{ width: `${w}%` }} /></span>)}
      <span className="mt-auto flex gap-1.5 border border-dashed border-black/50 rounded-[2px] p-1"><span className="w-[24px] h-[32px] border border-black/40 grid place-items-center text-black/50 font-black text-[13px]">25</span><span className="flex-1 flex flex-col justify-around">{[1, 2, 3].map(k => <span key={k} className="block border-b border-black/40" />)}</span></span>
    </span>
  )
}

function Titulo({ children, sub }) {
  return (
    <div className="mb-5">
      <h2 className="text-white font-black text-2xl sm:text-[1.7rem] leading-tight">{children}</h2>
      {sub && <p className="text-white/65 text-[15px] leading-relaxed mt-1 max-w-3xl">{sub}</p>}
    </div>
  )
}

export default function RecursoCientificas() {
  const { lang: idioma, tr, localPath } = useLang()
  const lang = idioma === 'en' || idioma === 'ca' ? idioma : 'es'
  const { hash } = useLocation()
  const [filtro, setFiltro] = useState('todas')
  const [hoja, setHoja] = useState(null)
  const [porHoja, setPorHoja] = useState(4)
  const ver = CIENTIFICAS.filter(FILTROS.find(f => f.id === filtro).vale)
  const marcada = decodeURIComponent(hash.slice(1))

  // Desde el juego se llega a una en concreto (#merian)
  useEffect(() => {
    const el = marcada && document.getElementById(marcada)
    if (!el) return
    const t = setTimeout(() => el.scrollIntoView({ block: 'start' }), 80)
    return () => clearTimeout(t)
  }, [marcada])

  const abre = id => { setHoja(id); trackEvent('imprimible_abrir', { item_id: `cientificas-${id}` }) }
  const lista = f => {
    const n = CIENTIFICAS.filter(f).map(c => nombreDe(c, lang))
    return `${n.slice(0, -1).join(', ')} ${tr({ es: 'y', en: 'and', ca: 'i' })} ${n[n.length - 1]}`
  }
  const enlace = 'text-[#EDAE49] font-bold hover:text-amber-300 underline underline-offset-2'

  return (
    <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <SEOEstatico path={RUTA} />
      <BreadcrumbSchema lang={lang} items={[{ name: tr({ es: 'Recursos', en: 'Resources', ca: 'Recursos' }), path: '/recursos' }, { name: TITULO[lang], path: RUTA }]} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org', '@type': 'LearningResource', name: TITULO[lang], inLanguage: lang, isAccessibleForFree: true,
          learningResourceType: ['Lesson plan', 'Worksheet', 'Educational game'], provider: { '@type': 'Organization', name: 'Tuthor', url: 'https://www.tuthor.es' },
          about: CIENTIFICAS.map(c => ({ '@type': 'Person', name: nombreDe(c, lang) })),
        })}</script>
      </Helmet>

      <p className="text-white/50 text-sm mb-3"><Link to={localPath('/recursos')} className="hover:text-white">{tr({ es: '← Recursos', en: '← Resources', ca: '← Recursos' })}</Link></p>

      <header className={`${TARJETA} overflow-hidden grid lg:grid-cols-[1.25fr_1fr]`}>
        <div className="p-6 sm:p-9">
          <p className="text-[#EDAE49] text-xs font-bold uppercase tracking-widest">{tr({ es: '11 de febrero · Día de la Mujer y la Niña en la Ciencia', en: '11 February · Women and Girls in Science Day', ca: '11 de febrer · Dia de la Dona i la Nena en la Ciència' })}</p>
          <h1 className="text-3xl sm:text-[2.6rem] font-black text-white leading-[1.1] mt-2">{TITULO[lang]}</h1>
          <p className="text-white/75 text-base sm:text-lg leading-relaxed mt-3">{tr({
            es: '24 científicas, de la Alejandría del siglo IV a los bosques de Kenia, y lo que hizo cada una contado en pocas líneas. Para jugar en la pizarra, imprimir, recortar o colorear.',
            en: '24 women scientists, from 4th-century Alexandria to the forests of Kenya, and what each one did told in a few lines. To play on the board, print, cut out or colour in.',
            ca: '24 científiques, de l’Alexandria del segle IV als boscos de Kenya, i el que va fer cadascuna explicat en poques línies. Per jugar a la pissarra, imprimir, retallar o pintar.',
          })}</p>
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <Link to={localPath(JUEGO)} className="max-sm:w-full text-center bg-[#EDAE49] hover:bg-amber-300 text-black font-black text-lg px-7 py-3.5 rounded-xl transition-colors">{tr({ es: 'Abrir el juego', en: 'Open the game', ca: 'Obrir el joc' })} →</Link>
            <a href="#imprimir" className="max-sm:w-full text-center border border-white/20 hover:border-white/45 text-white font-bold px-5 py-3.5 rounded-xl transition-colors">{tr({ es: 'Hojas para imprimir', en: 'Printable sheets', ca: 'Fulls per imprimir' })} ↓</a>
          </div>
          <EnviarClase ruta={localPath(JUEGO)} className="mt-3 sm:mt-4 sm:text-left max-sm:[&>button]:w-full" />
        </div>
        <div className="grid grid-cols-4 lg:grid-cols-3" aria-hidden="true">
          {['hipatia', 'maathai', 'hopper', 'merian', 'johnson', 'goodall', 'wu', 'casamayor', 'levi_montalcini'].map((id, i) => <RetratoCampo key={id} c={porId(id)} className={`min-h-[92px] lg:min-h-[128px] ${i === 8 ? 'hidden lg:block' : ''}`} />)}
        </div>
      </header>

      <section id="imprimir" className="mt-12 scroll-mt-20">
        <Titulo sub={tr({ es: 'Se abren listas para imprimir o guardar en PDF, en A4.', en: 'They open ready to print or save as PDF, on A4 or letter paper.', ca: 'S’obren a punt per imprimir o desar en PDF, en A4.' })}>{tr({ es: 'Para imprimir', en: 'To print', ca: 'Per imprimir' })}</Titulo>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {HOJAS.map(h => (
            <li key={h.id} className={`${TARJETA} overflow-hidden flex sm:flex-col`}>
              <span className="max-sm:w-[116px] shrink-0 sm:h-[150px] bg-[#1d2743] grid place-items-center overflow-hidden" aria-hidden="true"><span className="max-sm:scale-[.72]"><Muestra id={h.id} /></span></span>
              <div className="p-4 flex flex-col flex-1 min-w-0">
                <h3 className="text-white font-black text-[17px] leading-tight">{h.titulo[lang]}</h3>
                <p className="text-white/50 text-[13px] font-semibold mt-0.5">{h.hojas[lang]}</p>
                <p className="text-white/70 text-[14.5px] leading-relaxed mt-2 mb-4">{h.texto[lang]}</p>
                <button type="button" onClick={() => abre(h.id)} className="mt-auto w-full rounded-xl border border-white/20 hover:border-[#EDAE49] hover:text-[#EDAE49] text-white font-bold text-[14.5px] py-2.5 transition-colors">{tr({ es: 'Abrir', en: 'Open', ca: 'Obrir' })}<span className="sr-only">: {h.titulo[lang]}</span></button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <Titulo>{tr({ es: 'Una clase de 50 minutos', en: 'A 50-minute lesson', ca: 'Una classe de 50 minuts' })}</Titulo>
        <ol className={`${TARJETA} divide-y divide-white/[0.08]`}>
          {CLASE.map(([min, t, d]) => (
            <li key={t.es} className="flex gap-4 sm:gap-6 px-5 sm:px-7 py-4">
              <span className="w-14 shrink-0 text-right leading-none pt-0.5"><b className="block text-[#EDAE49] font-black text-2xl tabular-nums">{min}</b><span className="text-white/50 text-xs">min</span></span>
              <span><b className="block text-white text-[17px] leading-snug">{t[lang]}</b><span className="block text-white/70 text-[15px] leading-relaxed mt-0.5">{d[lang]}</span></span>
            </li>
          ))}
        </ol>
      </section>

      <section id="cientificas" className="mt-12 scroll-mt-20">
        <Titulo sub={tr({
          es: `Cuatro nacieron en España: ${lista(c => c.pais === 'espana')}. Y cuatro ganaron un premio Nobel: ${lista(c => c.nobel)}.`,
          en: `Four won a Nobel Prize: ${lista(c => c.nobel)}. And four were born in Spain: ${lista(c => c.pais === 'espana')}.`,
          ca: `Quatre van néixer a Espanya: ${lista(c => c.pais === 'espana')}. I quatre van guanyar un premi Nobel: ${lista(c => c.nobel)}.`,
        })}>{tr({ es: 'Las 24 científicas y qué hizo cada una', en: 'The 24 scientists and what each one did', ca: 'Les 24 científiques i què va fer cadascuna' })}</Titulo>
        <div className="flex flex-wrap gap-1.5 mb-5" role="group" aria-label={tr({ es: 'Ver solo', en: 'Show only', ca: 'Veure només' })}>
          {FILTROS.map(f => (
            <button key={f.id} type="button" aria-pressed={filtro === f.id} onClick={() => setFiltro(f.id)}
              className={`rounded-lg border px-3 py-1.5 text-[13.5px] font-bold transition-colors ${filtro === f.id ? 'border-[#EDAE49] bg-[#EDAE49]/10 text-white' : 'border-white/10 bg-[#141b2e] text-white/70 hover:text-white hover:border-white/30'}`}>
              {f.label[lang]} <span className="text-white/45 font-semibold">{CIENTIFICAS.filter(f.vale).length}</span>
            </button>
          ))}
        </div>
        <ul className="grid md:grid-cols-2 xl:grid-cols-3 gap-3.5">
          {ver.map(c => (
            <li key={c.id} id={c.id} className={`${TARJETA} overflow-hidden scroll-mt-20 flex flex-col ${marcada === c.id ? '!border-[#EDAE49]' : ''}`}>
              <div className="flex">
                <RetratoCampo c={c} className="w-[104px] h-[112px] sm:w-[120px] sm:h-[124px] shrink-0 rounded-br-2xl" />
                <div className="p-3.5 min-w-0">
                  <h3 className="text-white font-black text-lg leading-tight">{nombreDe(c, lang)}</h3>
                  <p className="text-white/65 text-[13.5px] leading-snug mt-1">{LUGARES[c.pais].nombre[lang]}, {cuandoDe(c, lang)}</p>
                  <p className="flex flex-wrap items-center gap-1.5 text-white/65 text-[13.5px] leading-snug mt-1.5"><EtiquetasCampo c={c} icono="w-3.5 h-3.5" />{camposDe(c, lang)}</p>
                  {c.nobel && <p className="flex items-center gap-1 text-[#EDAE49] text-[13.5px] font-bold mt-1"><MedallaNobel className="w-4 h-4" />{tr({ es: 'Premio Nobel', en: 'Nobel Prize', ca: 'Premi Nobel' })}</p>}
                </div>
              </div>
              <div className="px-4 pt-3 pb-4 flex flex-col flex-1">
                <p className="text-white font-semibold text-[15px] leading-snug">{c.pista[lang]}</p>
                <p className="text-white/70 text-[14.5px] leading-relaxed mt-2">{c.bio[lang]}</p>
                {c.sigue && <p className="text-[14px] mt-auto pt-3 text-white/55">{tr({ es: 'Para seguir', en: 'Next', ca: 'Per continuar' })}: <Link to={localPath(c.sigue)} className={enlace}>{SIGUE[c.sigue][lang]}</Link></p>}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <Titulo>{tr({ es: 'Preguntas de profes', en: 'Teachers’ questions', ca: 'Preguntes de profes' })}</Titulo>
        <dl className="grid md:grid-cols-2 gap-3.5">
          {PREGUNTAS.map(([p, r]) => (
            <div key={p.es} className={`${TARJETA} p-5`}>
              <dt className="text-white font-black text-[16.5px] leading-snug">{p[lang]}</dt>
              <dd className="text-white/70 text-[15px] leading-relaxed mt-1.5">{r[lang]}</dd>
            </div>
          ))}
        </dl>
        <p className="text-white/65 text-[15px] leading-relaxed mt-6">
          {tr({ es: 'Más sobre lo mismo', en: 'More on this', ca: 'Més sobre el mateix' })}: <Link to={localPath('/estudiar/historia/ciencia')} className={enlace}>{tr({ es: 'historia de la ciencia', en: 'history of science', ca: 'història de la ciència' })}</Link>{' · '}
          <Link to={localPath('/juegos/quien-es-quien')} className={enlace}>{tr({ es: '¿Quién es Quién? con personajes de toda la historia', en: 'Who is Who? with people from all of history', ca: 'Qui és qui? amb personatges de tota la història' })}</Link>
        </p>
      </section>

      {hoja && (
        <VisorHoja onClose={() => setHoja(null)} tr={tr} ancho="max-w-[820px]"
          controles={hoja === 'colorear' && (
            <span className="inline-flex rounded-lg border border-white/20 overflow-hidden text-[12.5px] font-bold">
              {[4, 1].map(n => <button key={n} type="button" aria-pressed={porHoja === n} onClick={() => setPorHoja(n)} className={`px-3 py-1.5 ${porHoja === n ? 'bg-white text-black' : 'text-white/75 hover:text-white'}`}>{n === 4 ? tr({ es: '4 por hoja', en: '4 per sheet', ca: '4 per full' }) : tr({ es: '1 por hoja', en: '1 per sheet', ca: '1 per full' })}</button>)}
            </span>
          )}>
          {hoja === 'tablero' && <HojaTablero lang={lang} tr={tr} />}
          {hoja === 'cartas' && <HojaCartas lang={lang} tr={tr} />}
          {hoja === 'colorear' && <HojaColorear lang={lang} tr={tr} porHoja={porHoja} />}
          {hoja === 'ficha' && <HojaFicha lang={lang} tr={tr} />}
        </VisorHoja>
      )}
    </div>
  )
}
