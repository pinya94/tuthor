// Las hojas para imprimir de /recursos/cientificas, con los mismos datos y
// retratos que el juego. Van a papel: fondo blanco y sin el color del campo,
// que gasta mucha tinta. Miden 255 mm de alto para caber en A4 y en carta.
//   Tablero   las 24 en una hoja, para jugar por parejas con un lápiz
//   Cartas    ocho por hoja, para recortar
//   Colorear  los retratos en línea (.para-colorear, en index.css)
//   Ficha     preguntas que se contestan leyendo las cartas y una carta en blanco
import Retrato from '../quienEsQuien/Retrato'
import { FondoCampo } from './Campo'
import { CIENTIFICAS, LUGARES, nombreDe } from '../../data/cientificas'
import { camposDe, cuandoDe } from '../../lib/cientificasJuego'

const PIE = 'tuthor.es/recursos/cientificas'
const trozos = (lista, n) => Array.from({ length: Math.ceil(lista.length / n) }, (_, i) => lista.slice(i * n, i * n + n))

function Hojas({ paginas }) {
  return (
    <div className="imprimir-solo-esto overflow-x-auto">
      {paginas.map((p, i) => (
        <section key={i} className="hoja-papel bg-white text-black flex flex-col">
          {p}
          <p className="mt-auto pt-[2mm] text-[7pt] text-black/45">{PIE}</p>
        </section>
      ))}
    </div>
  )
}

const Cara = ({ c, className }) => <span className={`recorta block ${className}`}><Retrato p={c} entero className="block w-full h-full" /></span>
const deDonde = (c, lang) => `${LUGARES[c.pais].nombre[lang]}, ${cuandoDe(c, lang)}`
const premio = (c, tr) => (c.nobel ? ` · ${tr({ es: 'Premio Nobel', en: 'Nobel Prize', ca: 'Premi Nobel' })}` : '')

export function HojaTablero({ lang, tr }) {
  return (
    <Hojas paginas={[
      <div key="t">
        <div className="flex items-start justify-between gap-[8mm] mb-[3mm]">
          <div>
            <h1 className="text-[17pt] font-black leading-tight">{tr({ es: '¿Quién es quién? de mujeres científicas', en: 'Who’s who? Women in science', ca: 'Qui és qui? de dones científiques' })}</h1>
            <p className="text-[8.5pt] leading-snug text-black/75 mt-[1mm]">{tr({
              es: 'Elige a una en secreto y apúntala donde no se vea. Por turnos, preguntad cosas de sí o no (a qué se dedicó, dónde y cuándo nació, si ganó un Nobel) y tachad a las que no encajan. Gana quien antes descubra a la otra.',
              en: 'Pick one in secret and write her name where nobody can see it. Take turns to ask yes-or-no questions (what she worked in, where and when she was born, whether she won a Nobel Prize) and cross out those who don’t fit. The first to find the other player’s scientist wins.',
              ca: 'Tria’n una en secret i apunta-la on no es vegi. Per torns, pregunteu coses de sí o no (a què es va dedicar, on i quan va néixer, si va guanyar un Nobel) i ratlleu les que no hi encaixen. Guanya qui descobreixi abans l’altra.',
            })}</p>
          </div>
          <p className="shrink-0 text-[8.5pt] pt-[2mm]">{tr({ es: 'Nombre', en: 'Name', ca: 'Nom' })}: ______________________</p>
        </div>
        <div className="grid grid-cols-4 gap-[2mm]">
          {CIENTIFICAS.map(c => (
            <div key={c.id} className="rounded-[1.5mm] border border-black/60 px-[1.5mm] pb-[1mm] h-[35mm] flex flex-col break-inside-avoid">
              <Cara c={c} className="h-[22.5mm] pt-[0.8mm]" />
              <p className="border-t border-black/25 pt-[0.7mm] text-[8.2pt] font-black leading-[1.15]">{nombreDe(c, lang)}</p>
              <p className="text-[7pt] leading-[1.25]">{deDonde(c, lang)}</p>
              <p className="text-[7pt] leading-[1.25] text-black/70">{camposDe(c, lang)}{c.nobel && <b className="text-black">{premio(c, tr)}</b>}</p>
            </div>
          ))}
        </div>
      </div>,
    ]} />
  )
}

export function HojaCartas({ lang, tr }) {
  return (
    <Hojas paginas={trozos(CIENTIFICAS, 8).map((ocho, i) => (
      <div key={i} className="grid grid-cols-2">
        {ocho.map(c => (
          <div key={c.id} className="border border-dashed border-black/50 p-[2.5mm] h-[61.5mm] flex flex-col break-inside-avoid">
            <div className="flex gap-[2.5mm]">
              <Cara c={c} className="w-[29mm] h-[29mm] shrink-0 rounded-[1.5mm] border border-black/30" />
              <div className="min-w-0">
                <p className="text-[11.5pt] font-black leading-[1.1]">{nombreDe(c, lang)}</p>
                <p className="text-[8pt] leading-snug mt-[0.6mm]">{deDonde(c, lang)}</p>
                <p className="text-[8pt] leading-snug text-black/70">{camposDe(c, lang)}<b className="text-black">{premio(c, tr)}</b></p>
                <p className="text-[9pt] font-bold leading-[1.22] mt-[1mm]">{c.pista[lang]}</p>
              </div>
            </div>
            <p className="text-[8.8pt] leading-[1.3] mt-[2mm]">{c.bio[lang]}</p>
          </div>
        ))}
      </div>
    ))} />
  )
}

export function HojaColorear({ lang, tr, porHoja = 4 }) {
  const una = porHoja === 1
  return (
    <Hojas paginas={trozos(CIENTIFICAS, porHoja).map((grupo, i) => (
      <div key={i} className={una ? '' : 'grid grid-cols-2 gap-[4mm]'}>
        {grupo.map(c => (
          <div key={c.id} className={`para-colorear rounded-[2mm] border border-black/60 flex flex-col items-center text-center break-inside-avoid ${una ? 'h-[243mm] p-[6mm]' : 'h-[118mm] p-[3mm]'}`}>
            <span className={`relative block w-full ${una ? 'h-[178mm]' : 'h-[82mm]'}`}>
              <FondoCampo campo={c.campos[0]} className="motivo recorta absolute inset-0 w-full h-full" />
              <Cara c={c} className="absolute inset-0" />
            </span>
            <p className={`letra-hueca w-full border-t border-black/60 font-black leading-[1.05] tracking-wide ${una ? 'text-[36pt] pt-[4mm]' : 'text-[18.5pt] pt-[2.2mm]'}`}>{nombreDe(c, lang)}</p>
            <p className={una ? 'text-[13pt] leading-snug mt-[2.5mm]' : 'text-[8.6pt] leading-snug mt-[1.2mm]'}>{c.pista[lang]}</p>
            <p className={`text-black/65 ${una ? 'text-[11pt] mt-[1.5mm]' : 'text-[7.6pt] mt-[0.8mm]'}`}>{deDonde(c, lang)} · {camposDe(c, lang)}{premio(c, tr)}</p>
          </div>
        ))}
      </div>
    ))} />
  )
}

const T = (es, en, ca) => ({ es, en, ca })
export const PREGUNTAS_FICHA = [
  { p: T('¿Quién ganó dos premios Nobel, en dos ciencias distintas?', 'Who won two Nobel Prizes, in two different sciences?', 'Qui va guanyar dos premis Nobel, en dues ciències diferents?'),
    ids: ['marie_curie'], r: T('Marie Curie: el de Física y el de Química.', 'Marie Curie: Physics and Chemistry.', 'Marie Curie: el de Física i el de Química.') },
  { p: T('Dos de ellas son madre e hija. ¿Quiénes?', 'Two of them are mother and daughter. Who?', 'Dues són mare i filla. Quines?'),
    ids: ['marie_curie', 'curie_irene'], r: T('Marie Curie e Irène Joliot-Curie.', 'Marie Curie and Irène Joliot-Curie.', 'Marie Curie i Irène Joliot-Curie.') },
  { p: T('¿Cuáles nacieron en España?', 'Which of them were born in Spain?', 'Quines van néixer a Espanya?'), lineas: 2,
    ids: ['casamayor', 'aleu', 'ruiz_robles', 'margarita_salas'], r: T('María Andresa Casamayor, Dolors Aleu, Ángela Ruiz Robles y Margarita Salas.', 'María Andresa Casamayor, Dolors Aleu, Ángela Ruiz Robles and Margarita Salas.', 'María Andresa Casamayor, Dolors Aleu, Ángela Ruiz Robles i Margarita Salas.') },
  { p: T('¿Quién firmó su libro con un nombre de hombre hecho con las letras del suyo?', 'Who signed her book with a man’s name made from the letters of her own?', 'Qui va signar el seu llibre amb un nom d’home fet amb les lletres del seu?'),
    ids: ['casamayor'], r: T('María Andresa Casamayor.', 'María Andresa Casamayor.', 'María Andresa Casamayor.') },
  { p: T('¿Quién escribió el primer programa de ordenador? ¿Y quién creó uno de los primeros compiladores?', 'Who wrote the first computer program? And who created one of the first compilers?', 'Qui va escriure el primer programa d’ordinador? I qui va crear un dels primers compiladors?'),
    ids: ['lovelace', 'hopper'], r: T('Ada Lovelace. Grace Hopper.', 'Ada Lovelace. Grace Hopper.', 'Ada Lovelace. Grace Hopper.') },
  { p: T('Ordénalas de la más antigua a la más reciente: Jane Goodall, Hipatia, Ada Lovelace, Marie Curie.', 'Put them in order, from the earliest to the most recent: Jane Goodall, Hypatia, Ada Lovelace, Marie Curie.', 'Ordena-les de la més antiga a la més recent: Jane Goodall, Hipàtia, Ada Lovelace, Marie Curie.'), lineas: 2, enOrden: true,
    ids: ['hipatia', 'lovelace', 'marie_curie', 'goodall'], r: T('Hipatia (siglo IV), Ada Lovelace (1815), Marie Curie (1867) y Jane Goodall (1934).', 'Hypatia (4th century), Ada Lovelace (1815), Marie Curie (1867) and Jane Goodall (1934).', 'Hipàtia (segle IV), Ada Lovelace (1815), Marie Curie (1867) i Jane Goodall (1934).') },
  { p: T('¿Qué tienen en común Lise Meitner, Chien-Shiung Wu y Rosalind Franklin?', 'What do Lise Meitner, Chien-Shiung Wu and Rosalind Franklin have in common?', 'Què tenen en comú Lise Meitner, Chien-Shiung Wu i Rosalind Franklin?'), lineas: 2,
    ids: ['meitner', 'wu', 'rosalind_franklin'], r: T('Que el Nobel por un descubrimiento en el que ellas fueron decisivas se lo dieron a otros.', 'The Nobel Prize for a discovery in which they were decisive went to others.', 'Que el Nobel per un descobriment en què elles van ser decisives el van donar a altres.') },
  { p: T('Elige a una. Si pudieras hablar con ella, ¿qué le preguntarías?', 'Choose one. If you could talk to her, what would you ask?', 'Tria’n una. Si hi poguessis parlar, què li preguntaries?'), lineas: 2,
    ids: [], r: T('Respuesta libre.', 'Open answer.', 'Resposta lliure.') },
]

const Raya = () => <span className="block border-b border-black/50 h-[7mm]" />

export function HojaFicha({ lang, tr }) {
  return (
    <Hojas paginas={[
      <div key="f">
        <div className="flex items-start justify-between gap-[8mm] mb-[4mm]">
          <div>
            <h1 className="text-[18pt] font-black leading-tight">{tr({ es: 'Búscalas en las cartas', en: 'Find them on the cards', ca: 'Busca-les a les cartes' })}</h1>
            <p className="text-[9.5pt] text-black/75 mt-[0.5mm]">{tr({ es: 'Todas las respuestas están en las cartas de las 24 científicas.', en: 'All the answers are on the cards of the 24 scientists.', ca: 'Totes les respostes són a les cartes de les 24 científiques.' })}</p>
          </div>
          <p className="shrink-0 text-[9pt] pt-[2mm]">{tr({ es: 'Nombre', en: 'Name', ca: 'Nom' })}: ______________________</p>
        </div>
        <ol className="space-y-[2mm]">
          {PREGUNTAS_FICHA.map((q, i) => (
            <li key={i} className="break-inside-avoid">
              <p className="text-[10.5pt] font-bold leading-snug">{i + 1}. {q.p[lang]}</p>
              {Array.from({ length: q.lineas ?? 1 }, (_, k) => <Raya key={k} />)}
            </li>
          ))}
        </ol>
        <div className="mt-[5mm] rounded-[2mm] border-2 border-dashed border-black/60 p-[3.5mm]">
          <p className="text-[12pt] font-black leading-tight">{tr({ es: 'La carta número 25', en: 'Card number 25', ca: 'La carta número 25' })}</p>
          <p className="text-[9pt] text-black/75 leading-snug mb-[2mm]">{tr({ es: 'Busca a una científica que no esté en el juego: que trabaje hoy, o que sea de cerca de donde vives. Dibújala y rellena su carta.', en: 'Find a woman scientist who isn’t in the game: someone working today, or from near where you live. Draw her and fill in her card.', ca: 'Busca una científica que no sigui al joc: que treballi avui, o que sigui de prop d’on vius. Dibuixa-la i omple la seva carta.' })}</p>
          <div className="flex gap-[4mm]">
            <span className="w-[38mm] h-[42mm] shrink-0 rounded-[1.5mm] border border-black/60" />
            <div className="flex-1 text-[9.5pt] font-bold">
              {[T('Nombre', 'Name', 'Nom'), T('Dónde y cuándo nació', 'Where and when she was born', 'On i quan va néixer'), T('A qué se dedica o se dedicó', 'What she works or worked in', 'A què es dedica o es va dedicar'), T('Qué ha descubierto o inventado', 'What she has discovered or invented', 'Què ha descobert o inventat')].map(x => (
                <p key={x.es} className="flex items-end gap-[2mm] h-[8.4mm]"><span className="shrink-0">{x[lang]}</span><span className="flex-1 border-b border-black/50" /></p>
              ))}
              <Raya />
            </div>
          </div>
        </div>
      </div>,
      <div key="s">
        <h2 className="text-[16pt] font-black leading-tight">{tr({ es: 'Soluciones', en: 'Answers', ca: 'Solucions' })}</h2>
        <p className="text-[9.5pt] text-black/75 mb-[4mm]">{tr({ es: 'Para quien da la clase.', en: 'For the teacher.', ca: 'Per a qui fa la classe.' })}</p>
        <ol className="space-y-[2.5mm] text-[10.5pt] leading-snug">
          {PREGUNTAS_FICHA.map((q, i) => <li key={i} className="flex gap-[2mm]"><b className="w-[5mm] shrink-0">{i + 1}.</b><span>{q.r[lang]}</span></li>)}
        </ol>
      </div>,
    ]} />
  )
}
