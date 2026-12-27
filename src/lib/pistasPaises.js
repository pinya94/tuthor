// Lo que se cuenta de cada país (data/paises.js), en los tres idiomas: las pistas
// de GeoRush, de su examen y de la pregunta diaria, y la ficha del globo.
// Una pista dice algo cierto y sin discusión: si un dato no lo es, la ficha del
// país no lo lleva y esa pista no sale.
import { llano } from './llano'
import { nombrePais } from './nombresPaises'
import { miles } from './numeros'
import { barajar } from './bolsaMecanicas'

const T = (es, en, ca) => ({ es, en, ca })

// Un dato de la ficha: un texto suelto si se escribe igual en los tres idiomas
export const enIdioma = (dato, lang = 'es') => dato?.[lang] ?? dato ?? null

export const CONTINENTES = {
  'América': T('América', 'America', 'Amèrica'),
  'Asia': T('Asia', 'Asia', 'Àsia'),
  'Europa': T('Europa', 'Europe', 'Europa'),
  'Europa/Asia': T('Europa y Asia', 'Europe and Asia', 'Europa i Àsia'),
  'Oceanía': T('Oceanía', 'Oceania', 'Oceania'),
  'África': T('África', 'Africa', 'Àfrica'),
}
const ESTA_EN = {
  'América': T('en América', 'in the Americas', 'a Amèrica'),
  'Asia': T('en Asia', 'in Asia', 'a l’Àsia'),
  'Europa': T('en Europa', 'in Europe', 'a Europa'),
  'Europa/Asia': T('en Europa y en Asia', 'in both Europe and Asia', 'a Europa i a l’Àsia'),
  'Oceanía': T('en Oceanía', 'in Oceania', 'a Oceania'),
  'África': T('en África', 'in Africa', 'a l’Àfrica'),
}
// Tienen también tierra en otro continente: ahí valen como respuesta
const TAMBIEN_EN = { TUR: ['Europa'], KAZ: ['Europa'], EGY: ['Asia'], CYP: ['Asia'], IDN: ['Oceanía'] }
const continentesDe = p => [...p.continente.split('/'), ...(TAMBIEN_EN[p.iso] ?? [])]

export const IDIOMAS = {
  af: T('afrikáans', 'Afrikaans', 'afrikaans'), am: T('amhárico', 'Amharic', 'amhàric'), ar: T('árabe', 'Arabic', 'àrab'),
  ay: T('aimara', 'Aymara', 'aimara'), ber: T('bereber', 'Berber', 'amazic'), bg: T('búlgaro', 'Bulgarian', 'búlgar'),
  bn: T('bengalí', 'Bengali', 'bengalí'), ca: T('catalán', 'Catalan', 'català'), cs: T('checo', 'Czech', 'txec'),
  da: T('danés', 'Danish', 'danès'), de: T('alemán', 'German', 'alemany'), el: T('griego', 'Greek', 'grec'),
  en: T('inglés', 'English', 'anglès'), es: T('español', 'Spanish', 'espanyol'), eu: T('euskera', 'Basque', 'basc'),
  fa: T('persa (farsi)', 'Persian (Farsi)', 'persa (farsi)'), fi: T('finés', 'Finnish', 'finès'), fil: T('filipino', 'Filipino', 'filipí'),
  fr: T('francés', 'French', 'francès'), ga: T('irlandés', 'Irish', 'irlandès'), gl: T('gallego', 'Galician', 'gallec'),
  gn: T('guaraní', 'Guarani', 'guaraní'), he: T('hebreo', 'Hebrew', 'hebreu'), hi: T('hindi', 'Hindi', 'hindi'),
  ho: T('hiri motu', 'Hiri Motu', 'hiri motu'), hr: T('croata', 'Croatian', 'croat'), ht: T('criollo haitiano', 'Haitian Creole', 'crioll haitià'),
  hu: T('húngaro', 'Hungarian', 'hongarès'), id: T('indonesio', 'Indonesian', 'indonesi'), is: T('islandés', 'Icelandic', 'islandès'),
  it: T('italiano', 'Italian', 'italià'), ja: T('japonés', 'Japanese', 'japonès'), kk: T('kazajo', 'Kazakh', 'kazakh'),
  km: T('jemer', 'Khmer', 'khmer'), ko: T('coreano', 'Korean', 'coreà'), ku: T('kurdo', 'Kurdish', 'kurd'),
  lb: T('luxemburgués', 'Luxembourgish', 'luxemburguès'), lt: T('lituano', 'Lithuanian', 'lituà'), mg: T('malgache', 'Malagasy', 'malgaix'),
  mi: T('maorí', 'Māori', 'maori'), mn: T('mongol', 'Mongolian', 'mongol'), ms: T('malayo', 'Malay', 'malai'),
  mt: T('maltés', 'Maltese', 'maltès'), my: T('birmano', 'Burmese', 'birmà'), nd: T('ndebele', 'Ndebele', 'ndebele'),
  ne: T('nepalí', 'Nepali', 'nepalès'), nl: T('neerlandés', 'Dutch', 'neerlandès'), no: T('noruego', 'Norwegian', 'noruec'),
  pl: T('polaco', 'Polish', 'polonès'), prs: T('dari', 'Dari', 'dari'), ps: T('pastún', 'Pashto', 'paixtu'),
  pt: T('portugués', 'Portuguese', 'portuguès'), qu: T('quechua', 'Quechua', 'quítxua'), rm: T('romanche', 'Romansh', 'romanx'),
  ro: T('rumano', 'Romanian', 'romanès'), ru: T('ruso', 'Russian', 'rus'), rw: T('kiñaruanda', 'Kinyarwanda', 'kinyarwanda'),
  si: T('cingalés', 'Sinhala', 'singalès'), sk: T('eslovaco', 'Slovak', 'eslovac'), sl: T('esloveno', 'Slovene', 'eslovè'),
  sn: T('shona', 'Shona', 'xona'), sr: T('serbio', 'Serbian', 'serbi'), sv: T('sueco', 'Swedish', 'suec'),
  sw: T('suajili', 'Swahili', 'suahili'), ta: T('tamil', 'Tamil', 'tàmil'), th: T('tailandés', 'Thai', 'tailandès'),
  tpi: T('tok pisin', 'Tok Pisin', 'tok pisin'), tr: T('turco', 'Turkish', 'turc'), uk: T('ucraniano', 'Ukrainian', 'ucraïnès'),
  ur: T('urdu', 'Urdu', 'urdú'), uz: T('uzbeko', 'Uzbek', 'uzbek'), vi: T('vietnamita', 'Vietnamese', 'vietnamita'),
  xh: T('xhosa', 'Xhosa', 'xosa'), zh: T('chino mandarín', 'Mandarin Chinese', 'xinès mandarí'), zu: T('zulú', 'Zulu', 'zulu'),
}

// «hindi e inglés»: la y se vuelve e delante de una i
const y = (sigue, lang) => ({ en: ' and ', ca: ' i ' })[lang] ?? (/^h?i(?!e)/i.test(sigue) ? ' e ' : ' y ')
export function idiomasDe(pais, lang) {
  const xs = pais.idiomas.map(id => enIdioma(IDIOMAS[id], lang)), ultimo = xs.pop()
  return xs.length ? xs.join(', ') + y(ultimo, lang) + ultimo : ultimo
}

// «Teide (3.715 m)», o null si no se sabe seguro cuál es. Los números no se
// separan de su unidad al partir la línea (\u00a0)
export function montanaDe({ montana }, lang) {
  if (!montana) return null
  const [nombre, metros] = montana
  return enIdioma(nombre, lang) + (metros ? ` (${miles(metros, lang)}\u00a0m)` : '')
}

const GUERRAS = {
  ambas: T('Participó en las dos guerras mundiales', 'It fought in both world wars', 'Va participar en les dues guerres mundials'),
  I: T('Participó en la Primera Guerra Mundial, pero no en la Segunda', 'It fought in the First World War, but not in the Second', 'Va participar en la Primera Guerra Mundial, però no en la Segona'),
  II: T('Participó en la Segunda Guerra Mundial, pero no en la Primera', 'It fought in the Second World War, but not in the First', 'Va participar en la Segona Guerra Mundial, però no en la Primera'),
  ninguna: T('No participó en ninguna de las dos guerras mundiales', 'It did not fight in either world war', 'No va participar en cap de les dues guerres mundials'),
}
const HEMISFERIOS = {
  norte: T('Está en el hemisferio norte', 'It is in the northern hemisphere', 'És a l’hemisferi nord'),
  sur: T('Está en el hemisferio sur', 'It is in the southern hemisphere', 'És a l’hemisferi sud'),
  ambos: T('Está en los dos hemisferios: lo cruza el ecuador', 'It is in both hemispheres: the equator crosses it', 'És als dos hemisferis: el travessa l’equador'),
}

// La cifra redonda con la que se compara: la mayor que supera, o la más pequeña
const cifra = (n, redondas) => redondas.find(r => n > r) ?? redondas.at(-1)

// Pistas de pensar. `vale` dice si otro país la cumple: true, false o 'dudoso'
// (guerras de quien era colonia o aún no existía), que se da por bueno.
export function pistasDePensar(pais, lang = 'es') {
  const di = (es, en, ca) => ({ es, en, ca })[lang]
  const km = cifra(pais.area, [500000, 100000, 50000]), grande = pais.area > km
  const gente = cifra(pais.poblacion, [100e6, 50e6, 20e6]), muchos = pais.poblacion > gente
  const area = `${miles(km, lang)}\u00a0km²`, millones = gente / 1e6
  const partes = pais.continente.split('/')
  return [
    { id: 'continente', texto: `${di('Está', 'It is', 'És')} ${enIdioma(ESTA_EN[pais.continente], lang)}`,
      vale: p => partes.every(c => continentesDe(p).includes(c)) },
    { id: 'hemisferio', texto: enIdioma(HEMISFERIOS[pais.hemisferio], lang),
      vale: p => p.hemisferio === pais.hemisferio || (p.hemisferio === 'ambos' && pais.hemisferio !== 'ambos') },
    { id: 'superficie', texto: grande ? di(`Tiene más de ${area}`, `It covers more than ${area}`, `Té més de ${area}`) : di(`Tiene menos de ${area}`, `It covers less than ${area}`, `Té menys de ${area}`),
      vale: p => p.area > km === grande },
    { id: 'poblacion', texto: muchos ? di(`Tiene más de ${millones} millones de habitantes`, `It has more than ${millones} million inhabitants`, `Té més de ${millones} milions d’habitants`)
        : di(`Tiene menos de ${millones} millones de habitantes`, `It has fewer than ${millones} million inhabitants`, `Té menys de ${millones} milions d’habitants`),
      vale: p => p.poblacion > gente === muchos },
    pais.guerras && { id: 'guerras', texto: enIdioma(GUERRAS[pais.guerras], lang),
      vale: p => (p.guerras ? p.guerras === pais.guerras : 'dudoso') },
  ].filter(Boolean)
}

// «Monte Kenia», «Senegal»: con el nombre del país dentro ya no es una pista
function loDice(dato, pais, lang) {
  const nombre = llano(nombrePais(pais, lang))
  return llano(enIdioma(dato, lang)).split(/[^a-z]+/).some(p => p.length > 4 && nombre.includes(p))
}

// Pistas de regalo, siempre en este orden: al menos tres por país
export function pistasDeRegalo(pais, lang = 'es') {
  const di = (es, en, ca) => ({ es, en, ca })[lang]
  const { montana, rio, famoso } = pais
  return [
    montana && !loDice(montana[0], pais, lang) && { id: 'montana', texto: `${di('Su punto más alto', 'Its highest point', 'El seu punt més alt')}: ${montanaDe(pais, lang)}` },
    rio === null ? { id: 'rio', texto: di('No tiene ríos permanentes', 'It has no permanent rivers', 'No té rius permanents') }
      : !loDice(rio, pais, lang) && { id: 'rio', texto: `${di('Un río de allí', 'A river there', 'Un riu d’allà')}: ${enIdioma(rio, lang)}` },
    { id: 'idiomas', texto: `${di('Allí se habla', 'People there speak', 'Allà es parla')} ${idiomasDe(pais, lang)}` },
    { id: 'famoso', texto: `${di('Alguien famoso de allí', 'Someone famous from there', 'Algú famós d’allà')}: ${enIdioma(famoso, lang)}` },
  ].filter(Boolean)
}

// Las de un país en una partida: tres de pensar, y una de ellas la primera, y dos
// de regalo (o tres). `sin`: la que ya se sabe (el continente, en el examen).
export function pistasDePartida(pais, lang, { regalos = 2, sin } = {}) {
  const mezcla = xs => barajar(Math.random, xs)
  const [primera, ...otras] = mezcla(pistasDePensar(pais, lang).filter(p => p.id !== sin)).slice(0, 3)
  return [primera, ...mezcla([...otras, ...mezcla(pistasDeRegalo(pais, lang)).slice(0, regalos).map(p => ({ ...p, regalo: true }))])]
}

// Las de la pregunta diaria: cinco, las mismas para todo el mundo y en este orden
export function pistasDelDia(pais, lang) {
  const [primera, ...otras] = pistasDeRegalo(pais, lang).map(p => ({ ...p, regalo: true }))
  const pensar = id => pistasDePensar(pais, lang).find(p => p.id === id)
  return [pensar('hemisferio'), primera, pensar('continente'), ...otras.filter(p => p.id !== 'rio')]
}
