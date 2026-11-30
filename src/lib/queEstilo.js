// ¿Qué estilo es? (Historia del Arte · arquitectura, primaria alta, ESO y
// Bachillerato): un edificio dibujado y la pregunta de a qué estilo
// pertenece, más preguntas sobre sus elementos (arcos y órdenes de columna)
// y sobre la época.
//
// Los edificios se DIBUJAN (components/queEstilo/Edificio.jsx) a partir de
// los rasgos de libro de cada estilo, con variantes (templo dórico o jónico,
// arco de triunfo, acueducto o anfiteatro…): no son fotos de obras
// concretas, así que no hay derechos de imagen y cada dibujo enseña justo
// los rasgos que lo identifican. Para que no haya dos respuestas posibles,
// cada estilo lleva un rasgo que lo separa de su vecino más parecido:
//   griego ↔ neoclásico   templo exento sobre gradas, sin ventanas ↔ pórtico
//                         como entrada de un edificio con filas de ventanas
//   románico ↔ gótico     medio punto, muros gruesos y ventanas pequeñas ↔
//                         arco apuntado, rosetón, agujas y arbotantes
//   renacimiento ↔ barroco  líneas rectas, frontón triangular, simetría
//                         tranquila ↔ columnas salomónicas, frontón partido y
//                         curvas
//   romano ↔ islámico     arco de medio punto ↔ arco de herradura y alfiz
//
// Tipos de pregunta:
//   estilo   ¿de qué estilo es este edificio?
//   arco     ¿qué tipo de arco es? (medio punto, apuntado, herradura, lobulado)
//   columna  ¿de qué orden es la columna? (dórico, jónico, corintio, salomónica)
//   epoca    ¿en qué época se construía así?

export const ESTILOS = ['griego', 'romano', 'islamico', 'romanico', 'gotico', 'renacimiento', 'barroco', 'neoclasico']
export const ARCOS = ['medio-punto', 'apuntado', 'herradura', 'lobulado']
export const COLUMNAS = ['dorica', 'jonica', 'corintia', 'salomonica']
// Variantes de dibujo de cada estilo (las pinta Edificio.jsx).
export const VARIANTES = {
  griego: ['dorico', 'jonico'],
  romano: ['triunfo', 'acueducto', 'anfiteatro'],
  islamico: ['arqueria', 'portada'],
  romanico: ['torre', 'sin-torre'],
  gotico: ['fachada', 'arbotantes'],
  renacimiento: ['palacio', 'iglesia'],
  barroco: ['torres', 'calle'],
  neoclasico: ['museo'],
}
// El vecino con el que más se confunde cada estilo.
const PARECIDO = {
  griego: ['neoclasico', 'romano'],
  romano: ['griego', 'islamico', 'romanico'],
  islamico: ['romano', 'romanico'],
  romanico: ['gotico', 'romano'],
  gotico: ['romanico', 'barroco'],
  renacimiento: ['barroco', 'neoclasico'],
  barroco: ['renacimiento', 'gotico'],
  neoclasico: ['griego', 'renacimiento'],
}
export const NIVELES = {
  facil:   { tipos: ['estilo', 'estilo', 'arco', 'columna'] },
  medio:   { tipos: ['estilo', 'estilo', 'arco', 'columna', 'epoca'] },
  dificil: { tipos: ['estilo', 'estilo', 'estilo', 'epoca', 'columna', 'arco'] },
}
// Orden cronológico (para la época).
export const EPOCA = {
  griego: 0, romano: 1, islamico: 2, romanico: 3, gotico: 4, renacimiento: 5, barroco: 6, neoclasico: 7,
}

const elige = (rand, xs) => xs[Math.floor(rand() * xs.length)]
const baraja = (rand, xs) => [...xs].sort(() => rand() - 0.5)

function opcionesEstilo(estilo, nivel, rand) {
  const vecinos = PARECIDO[estilo]
  const lejanos = ESTILOS.filter(e => e !== estilo && !vecinos.includes(e))
  // Fácil: ningún vecino parecido. Medio: uno. Difícil: todos los vecinos.
  const nVecinos = nivel === 'facil' ? 0 : nivel === 'medio' ? 1 : vecinos.length
  const otros = [...baraja(rand, vecinos).slice(0, nVecinos), ...baraja(rand, lejanos)].slice(0, 3)
  return baraja(rand, [estilo, ...otros])
}

let seq = 0

export function genVieja(nivel = 'facil', { rand = Math.random, evitar } = {}) {
  const cfg = NIVELES[nivel] ?? NIVELES.facil
  for (;;) {
    const pregunta = elige(rand, cfg.tipos)
    const base = { id: ++seq, nivel, pregunta, semilla: Math.floor(rand() * 1e6) }
    if (pregunta === 'arco' || pregunta === 'columna') {
      const lista = pregunta === 'arco' ? ARCOS : COLUMNAS
      // La salomónica y el lobulado, desde el nivel medio.
      const posibles = nivel === 'facil' ? lista.slice(0, 3) : lista
      const bueno = elige(rand, posibles)
      if (bueno === evitar) continue
      return { ...base, clave: bueno, bueno, opciones: baraja(rand, nivel === 'facil' ? lista.slice(0, 3) : lista) }
    }
    const estilo = elige(rand, ESTILOS)
    if (estilo === evitar) continue
    const variante = elige(rand, VARIANTES[estilo])
    if (pregunta === 'estilo') {
      return { ...base, clave: estilo, estilo, variante, bueno: estilo, opciones: opcionesEstilo(estilo, nivel, rand) }
    }
    // epoca: la buena y tres de otros estilos, en orden cronológico.
    const otros = baraja(rand, ESTILOS.filter(e => e !== estilo)).slice(0, 3)
    return { ...base, clave: estilo, estilo, variante, bueno: estilo, opciones: [estilo, ...otros].sort((a, b) => EPOCA[a] - EPOCA[b]) }
  }
}


// ── Textos ───────────────────────────────────────────────────────────────
const T = (es, en, ca) => ({ es, en, ca })
const tx = (o, l) => o[l] ?? o.es

export const NOMBRE_ESTILO = {
  griego: T('Griego', 'Greek', 'Grec'),
  romano: T('Romano', 'Roman', 'Romà'),
  islamico: T('Hispanomusulmán', 'Islamic (al-Andalus)', 'Hispanomusulmà'),
  romanico: T('Románico', 'Romanesque', 'Romànic'),
  gotico: T('Gótico', 'Gothic', 'Gòtic'),
  renacimiento: T('Renacimiento', 'Renaissance', 'Renaixement'),
  barroco: T('Barroco', 'Baroque', 'Barroc'),
  neoclasico: T('Neoclásico', 'Neoclassical', 'Neoclàssic'),
}
// Para «un edificio gótico / renacentista» (el nombre del estilo no siempre es adjetivo)
const ADJ_ESTILO = {
  griego: T('griego', 'Greek', 'grec'), romano: T('romano', 'Roman', 'romà'),
  islamico: T('hispanomusulmán', 'Islamic (al-Andalus)', 'hispanomusulmà'), romanico: T('románico', 'Romanesque', 'romànic'),
  gotico: T('gótico', 'Gothic', 'gòtic'), renacimiento: T('renacentista', 'Renaissance', 'renaixentista'),
  barroco: T('barroco', 'Baroque', 'barroc'), neoclasico: T('neoclásico', 'Neoclassical', 'neoclàssic'),
}
export const NOMBRE_EPOCA = {
  griego: T('Siglos VI-IV a. C.', '6th-4th centuries BC', 'Segles VI-IV aC'),
  romano: T('Siglo I a. C. - siglo IV', '1st century BC - 4th century AD', 'Segle I aC - segle IV'),
  islamico: T('Siglos VIII-XV', '8th-15th centuries', 'Segles VIII-XV'),
  romanico: T('Siglos XI-XII', '11th-12th centuries', 'Segles XI-XII'),
  gotico: T('Siglos XIII-XV', '13th-15th centuries', 'Segles XIII-XV'),
  renacimiento: T('Siglos XV-XVI', '15th-16th centuries', 'Segles XV-XVI'),
  barroco: T('Siglos XVII-XVIII', '17th-18th centuries', 'Segles XVII-XVIII'),
  neoclasico: T('Finales del XVIII y XIX', 'Late 18th and 19th centuries', 'Finals del XVIII i XIX'),
}
export const NOMBRE_ARCO = {
  'medio-punto': T('De medio punto', 'Round (semicircular)', 'De mig punt'),
  apuntado: T('Apuntado (ojival)', 'Pointed', 'Apuntat (ogival)'),
  herradura: T('De herradura', 'Horseshoe', 'De ferradura'),
  lobulado: T('Lobulado', 'Lobed (cusped)', 'Lobulat'),
}
export const NOMBRE_COLUMNA = {
  dorica: T('Dórica', 'Doric', 'Dòrica'),
  jonica: T('Jónica', 'Ionic', 'Jònica'),
  corintia: T('Corintia', 'Corinthian', 'Coríntia'),
  salomonica: T('Salomónica', 'Solomonic (twisted)', 'Salomònica'),
}

const RASGOS = {
  griego: T('un templo exento sobre gradas, rodeado de columnas, con arquitrabe y frontón triangular y sin ventanas ni arcos. Como el Partenón.', 'a free-standing temple on steps, surrounded by columns, with an architrave and a triangular pediment and no windows or arches. Like the Parthenon.', 'un temple exempt sobre graderies, envoltat de columnes, amb arquitrau i frontó triangular i sense finestres ni arcs. Com el Partenó.'),
  romano: T('el arco de medio punto usado a lo grande, en arcos de triunfo, acueductos y anfiteatros, muchas veces con columnas adosadas de adorno. Como el acueducto de Segovia o el Coliseo.', 'the round arch used on a grand scale, in triumphal arches, aqueducts and amphitheatres, often with decorative engaged columns. Like the Segovia aqueduct or the Colosseum.', 'l’arc de mig punt fet servir a gran escala, en arcs de triomf, aqüeductes i amfiteatres, sovint amb columnes adossades d’ornament. Com l’aqüeducte de Segòvia o el Colosseu.'),
  islamico: T('el arco de herradura (y el lobulado), las dovelas de dos colores, el alfiz que enmarca el arco y la decoración geométrica; las mezquitas tienen alminar. Como la Mezquita de Córdoba o la Alhambra.', 'the horseshoe arch (and the lobed arch), two-coloured voussoirs, the alfiz framing the arch and geometric decoration; mosques have a minaret. Like the Mosque of Córdoba or the Alhambra.', 'l’arc de ferradura (i el lobulat), les dovelles de dos colors, l’alfís que emmarca l’arc i la decoració geomètrica; les mesquites tenen minaret. Com la Mesquita de Còrdova o l’Alhambra.'),
  romanico: T('muros gruesos, ventanas pequeñas, arcos de medio punto y una portada con arquivoltas que se van estrechando; torres macizas. Es un edificio pesado y oscuro, como San Martín de Frómista.', 'thick walls, small windows, round arches and a doorway with archivolts that step inwards; solid towers. It is a heavy, dark building, like San Martín de Frómista.', 'murs gruixuts, finestres petites, arcs de mig punt i una portada amb arquivoltes que es van estrenyent; torres massisses. És un edifici pesant i fosc, com Sant Climent de Taüll.'),
  gotico: T('el arco apuntado, el rosetón, las agujas y pináculos y, por fuera, los arbotantes que permiten muros altos llenos de vidrieras. Como las catedrales de León o Burgos.', 'the pointed arch, the rose window, spires and pinnacles and, outside, flying buttresses that allow tall walls full of stained glass. Like the cathedrals of León or Burgos.', 'l’arc apuntat, la rosassa, les agulles i els pinacles i, per fora, els arcbotants que permeten murs alts plens de vitralls. Com les catedrals de Lleó o Burgos.'),
  renacimiento: T('vuelve a lo clásico con orden y simetría: líneas rectas, pilastras, frontón triangular, almohadillado en los palacios y cúpulas sobre tambor. Como el Palacio Medici o la cúpula de Florencia.', 'a return to the classical with order and symmetry: straight lines, pilasters, triangular pediments, rustication on palaces and domes on drums. Like the Palazzo Medici or Florence’s dome.', 'torna al clàssic amb ordre i simetria: línies rectes, pilastres, frontó triangular, encoixinat als palaus i cúpules sobre tambor. Com el Palau Mèdici o la cúpula de Florència.'),
  barroco: T('el movimiento: columnas salomónicas, frontones partidos y curvos, muros que se ondulan y mucha decoración. Como la fachada del Obradoiro en Santiago.', 'movement: Solomonic (twisted) columns, broken and curved pediments, walls that undulate and plenty of decoration. Like the Obradoiro façade in Santiago.', 'el moviment: columnes salomòniques, frontons partits i corbs, murs que s’ondulen i molta decoració. Com la façana de l’Obradoiro a Santiago.'),
  neoclasico: T('imita el templo griego, pero el pórtico con columnas y frontón es solo la entrada de un gran edificio con filas de ventanas, sobrio y sin curvas. Como el Museo del Prado.', 'it copies the Greek temple, but the portico with columns and pediment is only the entrance to a large building with rows of windows, plain and without curves. Like the Prado Museum.', 'imita el temple grec, però el pòrtic amb columnes i frontó és només l’entrada d’un gran edifici amb fileres de finestres, sobri i sense corbes. Com el Museu del Prado.'),
}
const SOBRE_ARCO = {
  'medio-punto': T('Es media circunferencia: la altura es la mitad de la anchura. Lo usan romanos, románicos y renacentistas.', 'It is half a circle: its height is half its width. Used by the Romans, in Romanesque and in the Renaissance.', 'És mitja circumferència: l’alçada és la meitat de l’amplada. El fan servir romans, romànics i renaixentistes.'),
  apuntado: T('Dos arcos de circunferencia que se cortan en punta. Empuja menos hacia los lados que el de medio punto y es el arco del gótico.', 'Two arcs of a circle meeting in a point. It pushes outwards less than a round arch and is the Gothic arch.', 'Dos arcs de circumferència que es tallen en punta. Empeny menys cap als costats que el de mig punt i és l’arc del gòtic.'),
  herradura: T('Es más de media circunferencia: se cierra por abajo como una herradura. Lo usaron los visigodos y, sobre todo, el arte hispanomusulmán.', 'It is more than half a circle: it closes in at the bottom like a horseshoe. Used by the Visigoths and, above all, in Islamic Spain.', 'És més de mitja circumferència: es tanca per baix com una ferradura. El van fer servir els visigots i, sobretot, l’art hispanomusulmà.'),
  lobulado: T('Su borde interior está hecho de pequeños arcos (lóbulos). Es típico del arte hispanomusulmán, como en la Aljafería o la Mezquita de Córdoba.', 'Its inner edge is made of small arcs (lobes). It is typical of Islamic Spain, as in the Aljafería or the Mosque of Córdoba.', 'La seva vora interior està feta de petits arcs (lòbuls). És típic de l’art hispanomusulmà, com a l’Aljaferia o la Mesquita de Còrdova.'),
}
const SOBRE_COLUMNA = {
  dorica: T('Sin basa, con fuste estriado y un capitel liso: un cojín y una losa. Es el orden más sencillo y robusto, el del Partenón.', 'No base, a fluted shaft and a plain capital: a cushion and a slab. It is the simplest, sturdiest order, the Parthenon’s.', 'Sense basa, amb fust estriat i un capitell llis: un coixí i una llosa. És l’ordre més senzill i robust, el del Partenó.'),
  jonica: T('Tiene basa y un capitel con dos volutas, espirales a los lados. Es más esbelta que la dórica.', 'It has a base and a capital with two volutes, spirals on either side. It is slimmer than the Doric.', 'Té basa i un capitell amb dues volutes, espirals als costats. És més esvelta que la dòrica.'),
  corintia: T('Su capitel tiene forma de cesta cubierta de hojas de acanto, con pequeñas volutas en las esquinas. Es la más decorada de los órdenes clásicos.', 'Its capital is shaped like a basket covered in acanthus leaves, with small volutes at the corners. It is the most decorated classical order.', 'El seu capitell té forma de cistella coberta de fulles d’acant, amb petites volutes a les cantonades. És la més decorada dels ordres clàssics.'),
  salomonica: T('El fuste se retuerce en espiral, como un tirabuzón. Es la columna del Barroco, sobre todo en los retablos.', 'The shaft twists in a spiral, like a corkscrew. It is the Baroque column, especially in altarpieces.', 'El fust es retorça en espiral, com un tirabuixó. És la columna del Barroc, sobretot als retaules.'),
}

export function textoOpcion(o, ronda, l) {
  switch (ronda.pregunta) {
    case 'arco': return tx(NOMBRE_ARCO[o], l)
    case 'columna': return tx(NOMBRE_COLUMNA[o], l)
    case 'epoca': return tx(NOMBRE_EPOCA[o], l)
    default: return tx(NOMBRE_ESTILO[o], l)
  }
}

function enunciadoViejo(ronda, l) {
  return tx({
    estilo: T('¿De qué estilo es este edificio?', 'What style is this building?', 'De quin estil és aquest edifici?'),
    arco: T('¿Qué tipo de arco es?', 'What type of arch is this?', 'Quin tipus d’arc és?'),
    columna: T('¿De qué orden es esta columna?', 'What order is this column?', 'De quin ordre és aquesta columna?'),
    epoca: T('¿En qué época se construía con este estilo?', 'In which period was this style built?', 'En quina època es construïa amb aquest estil?'),
  }[ronda.pregunta], l)
}

function explicacionVieja(ronda, l) {
  const r = ronda
  if (r.pregunta === 'arco') return tx(SOBRE_ARCO[r.bueno], l)
  if (r.pregunta === 'columna') return tx(SOBRE_COLUMNA[r.bueno], l)
  const nombre = tx(NOMBRE_ESTILO[r.estilo], l)
  const rasgos = tx(RASGOS[r.estilo], l)
  if (r.pregunta === 'epoca') {
    return tx(T(`Es ${nombre.toLowerCase()}: ${tx(NOMBRE_EPOCA[r.estilo], 'es').toLowerCase()}. Se reconoce por ${rasgos}`, `It is ${nombre}: ${tx(NOMBRE_EPOCA[r.estilo], 'en')}. You can tell by ${rasgos}`, `És ${nombre.toLowerCase()}: ${tx(NOMBRE_EPOCA[r.estilo], 'ca').toLowerCase()}. Es reconeix per ${rasgos}`), l)
  }
  return tx(T(`${nombre}: ${rasgos}`, `${nombre}: ${rasgos}`, `${nombre}: ${rasgos}`), l)
}

// Sin el dibujo no hay pregunta: describir el arco o la columna ya daría su
// nombre (herradura, lóbulos, espiral…).
export function schemaQuestion() {
  return null
}

// ── Mecánicas ─────────────────────────────────────────────────────────────
// Sin opciones:
//   empareja (estilo)   tres edificios dibujados, cada uno con el nombre de su
//                       estilo (en difícil, estilos que se parecen entre sí)
//   empareja (arco)     tres arcos dibujados, cada uno con su nombre
//   ordena   (columna)  las columnas de la más antigua a la más moderna
//   ordena   (epoca)    cuatro edificios del más antiguo al más moderno
// El arte islámico de la Península (711-1492) convive con el románico y el
// gótico: en una ronda de ordenar no coincide con ellos, para que el orden no
// se pueda discutir.
export const MECANICA_DE_TIPO = { estilo: 'empareja', arco: 'empareja', columna: 'ordena', epoca: 'ordena' }
// Orden en que aparecen los órdenes: dórico y jónico (s. VII-VI a. C.),
// corintio (s. V-IV a. C.) y la salomónica, barroca.
export const ORDEN_COLUMNA = { dorica: 0, jonica: 1, corintia: 2, salomonica: 3 }
const SOLAPADOS = ['romanico', 'gotico']

const vecinos = (a, b) => PARECIDO[a].includes(b) || PARECIDO[b].includes(a)

function estilosEmpareja(rand, nivel) {
  for (;;) {
    const tres = baraja(rand, ESTILOS).slice(0, 3)
    const parecidos = [[0, 1], [0, 2], [1, 2]].filter(([i, j]) => vecinos(tres[i], tres[j])).length
    // Fácil: ninguno se parece; medio: una pareja parecida; difícil: al menos una
    if (nivel === 'facil' ? parecidos === 0 : nivel === 'medio' ? parecidos === 1 : parecidos >= 1) return tres
  }
}

const recientesM = []
export function genRonda(nivel = 'facil', { rand = Math.random, evitar } = {}) {
  for (let intento = 0; ; intento++) {
    const r = { ...genVieja(nivel, { rand, evitar }) }
    r.mecanica = MECANICA_DE_TIPO[r.pregunta]
    if (r.pregunta === 'estilo') {
      const tres = estilosEmpareja(rand, nivel)
      r.items = tres.map(e => `${e}:${elige(rand, VARIANTES[e])}`)
      r.nombres = baraja(rand, tres)
    }
    if (r.pregunta === 'arco') {
      const posibles = nivel === 'facil' ? ARCOS.slice(0, 3) : ARCOS
      r.items = baraja(rand, posibles).slice(0, 3)
      r.nombres = baraja(rand, r.items)
    }
    if (r.pregunta === 'columna') {
      r.items = baraja(rand, nivel === 'facil' ? COLUMNAS.slice(0, 3) : COLUMNAS)
      r.orden = [...r.items].sort((a, b) => ORDEN_COLUMNA[a] - ORDEN_COLUMNA[b])
    }
    if (r.pregunta === 'epoca') {
      const cuatro = baraja(rand, ESTILOS).slice(0, 4)
      if (cuatro.includes('islamico') && cuatro.some(e => SOLAPADOS.includes(e))) continue
      r.items = cuatro.map(e => `${e}:${elige(rand, VARIANTES[e])}`)
      r.orden = [...r.items].sort((a, b) => EPOCA[a.split(':')[0]] - EPOCA[b.split(':')[0]])
    }
    const t = `${r.pregunta}:${[...r.items].sort().join()}`
    if (intento < 20 && recientesM.includes(t)) continue
    recientesM.push(t)
    if (recientesM.length > 6) recientesM.shift()
    return r
  }
}
export const genRound = difficulty => genRonda(difficulty)

// El JUEGO (21-nov-2026, a petición del usuario): una foto y tres opciones,
// rápido. Emparejar tres fotos por ronda gastaba las ilustraciones en pocas
// preguntas y la partida se repetía enseguida. El examen sigue con genRonda.
// Edificios con segunda vista (public/que-estilo/<id>-2.webp)
export const CON_SEGUNDA_VISTA = new Set([
  'griego-dorico', 'romano-acueducto', 'islamico-arqueria', 'romanico-torre',
  'gotico-arbotantes', 'renacimiento-palacio', 'barroco-calle', 'neoclasico-museo',
])
// Fichero de la ilustración de un elemento (edificio «estilo:variante», arco o columna)
export function fotoDe(r, it, semilla = r.semilla) {
  const d = dibujoDe(r, it)
  const id = d.pregunta === 'arco' || d.pregunta === 'columna' ? `${d.pregunta}-${d.bueno}` : `${d.estilo}-${d.variante}`
  return `${id}${CON_SEGUNDA_VISTA.has(id) && semilla % 2 === 1 ? '-2' : ''}`
}
const recientesF = []
export function genFoto(nivel = 'facil', { rand = Math.random, evitar } = {}) {
  for (let intento = 0; ; intento++) {
    const v = genVieja(nivel, { rand, evitar })
    const it = v.pregunta === 'arco' || v.pregunta === 'columna' ? v.bueno : `${v.estilo}:${v.variante}`
    const foto = fotoDe(v, it)
    // Sin repetir foto en las últimas 10 rondas (ni la misma pregunta sobre ella)
    if (intento < 40 && recientesF.includes(foto)) continue
    recientesF.push(foto)
    if (recientesF.length > 10) recientesF.shift()
    const otras = v.opciones.filter(o => o !== v.bueno).slice(0, 2)
    const tres = v.pregunta === 'epoca' ? v.opciones.filter(o => o === v.bueno || otras.includes(o)) : baraja(rand, [v.bueno, ...otras])
    return { ...v, mecanica: 'elige', foto: it, opciones: tres }
  }
}

// El estilo de un elemento (edificio «estilo:variante» o arco/columna suelto)
export const estiloDe = it => it.split(':')[0]
// Lo que dibuja Edificio para un elemento suelto
export function dibujoDe(r, it) {
  if (r.pregunta === 'arco') return { pregunta: 'arco', bueno: it }
  if (r.pregunta === 'columna') return { pregunta: 'columna', bueno: it }
  const [estilo, variante] = it.split(':')
  return { pregunta: 'estilo', estilo, variante }
}
export function nombreDe(r, k, l) {
  if (r.pregunta === 'arco') return tx(NOMBRE_ARCO[k], l)
  if (r.pregunta === 'columna') return tx(NOMBRE_COLUMNA[k], l)
  return tx(NOMBRE_ESTILO[estiloDe(k)], l)
}

export function respuestaBuena(r) {
  if (r.mecanica === 'construye') return r.buenas.join('+')
  if (r.mecanica === 'empareja') return 'empareja:0'
  if (r.mecanica === 'ordena') return r.orden.join('>')
  return r.bueno // 'elige' (juego) y las rondas viejas
}
export function esCorrecta(r, o) {
  if (o == null) return false
  if (!r.mecanica) return o === r.bueno
  return o === respuestaBuena(r)
}
export const isCorrect = esCorrecta

export function enunciado(r, l) {
  if (r.mecanica === 'elige') return enunciadoViejo(r, l)
  if (r.mecanica === 'construye') { const e = tx(ADJ_ESTILO[r.estilo], l); return tx(T(`Construye un edificio ${e}: elige sus ${N_BUENAS} piezas`, `Build a building in the ${e} style: pick its ${N_BUENAS} pieces`, `Construeix un edifici ${e}: tria les seves ${N_BUENAS} peces`), l) }
  switch (r.pregunta) {
    case 'estilo': return tx(T('Toca un edificio y después el nombre de su estilo', 'Tap a building and then the name of its style', 'Toca un edifici i després el nom del seu estil'), l)
    case 'arco': return tx(T('Toca un arco y después su nombre', 'Tap an arch and then its name', 'Toca un arc i després el seu nom'), l)
    case 'columna': return tx(T('Toca las columnas de la más antigua a la más moderna', 'Tap the columns from oldest to newest', 'Toca les columnes de la més antiga a la més moderna'), l)
    case 'epoca': return tx(T('Toca los edificios del estilo más antiguo al más moderno', 'Tap the buildings from the oldest style to the newest', 'Toca els edificis de l’estil més antic al més modern'), l)
    default: return enunciadoViejo(r, l)
  }
}

const ejemploDe = (e, l) => { const m = tx(RASGOS[e], l).match(/(?:^|[.,]\s)((?:como|like|com)\s[^.]*)\.?$/i); return m[1].charAt(0).toLowerCase() + m[1].slice(1) }

export function explicacion(r, l) {
  if (r.mecanica === 'elige') return explicacionVieja(r, l)
  if (r.mecanica === 'construye') return `${tx(NOMBRE_ESTILO[r.estilo], l)}: ${tx(RASGOS[r.estilo], l)}`
  if (r.pregunta === 'estilo') {
    // Corto: cada estilo con su obra de ejemplo («Griego, como el Partenón»)
    return r.items.map(it => { const e = estiloDe(it); return `${tx(NOMBRE_ESTILO[e], l)}, ${ejemploDe(e, l)}` }).join(' · ')
  }
  if (r.pregunta === 'arco') return r.items.map(a => `${tx(NOMBRE_ARCO[a], l)}: ${tx(SOBRE_ARCO[a], l)}`).join(' ')
  if (r.pregunta === 'columna') return r.orden.map(c => tx(NOMBRE_COLUMNA[c], l)).join(' → ') + '. ' + tx(T('Los tres órdenes clásicos nacen en Grecia en ese orden (el dórico, el más sencillo; el corintio, el más decorado); la salomónica es del Barroco.', 'The three classical orders appear in Greece in that order (Doric, the plainest; Corinthian, the most decorated); the Solomonic column is Baroque.', 'Els tres ordres clàssics neixen a Grècia en aquest ordre (el dòric, el més senzill; el corinti, el més decorat); la salomònica és del Barroc.'), l)
  if (r.pregunta === 'epoca') return r.orden.map(it => `${tx(NOMBRE_ESTILO[estiloDe(it)], l)} (${tx(NOMBRE_EPOCA[estiloDe(it)], l).toLowerCase()})`).join(' → ')
  return explicacionVieja(r, l)
}

// ── «Construye el edificio» (29-nov-2026, idea del usuario) ─────────────────
// «Con una foto y tres opciones la partida se acaba súper rápido: que haya
// que montar algo con fichas». Sale un estilo y seis piezas: hay que elegir
// las tres que lleva. Al acertar se ve el edificio montado.
//
// Cada pieza tiene `de` (estilos de los que es RASGO típico: de ahí salen las
// buenas) y `vale` (estilos en los que también aparece). Una pieza solo puede
// ser trampa de un estilo que no esté en su `vale`: nunca se marca mal algo
// que un libro daría por bueno (el frontón triangular no es trampa del
// Renacimiento; el arco de medio punto solo es trampa del griego).
export const PIEZAS = {
  'medio-punto': { foto: 'arco-medio-punto', de: ['romano', 'romanico'], vale: ['romano', 'romanico', 'islamico', 'gotico', 'renacimiento', 'barroco', 'neoclasico'], t: T('Arco de medio punto', 'Round arch', 'Arc de mig punt') },
  apuntado: { foto: 'arco-apuntado', de: ['gotico'], vale: ['gotico', 'islamico', 'romanico'], t: T('Arco apuntado', 'Pointed arch', 'Arc apuntat') },
  herradura: { foto: 'arco-herradura', de: ['islamico'], vale: ['islamico', 'romanico'], t: T('Arco de herradura', 'Horseshoe arch', 'Arc de ferradura') },
  lobulado: { foto: 'arco-lobulado', de: ['islamico'], vale: ['islamico', 'gotico'], t: T('Arco lobulado', 'Lobed arch', 'Arc lobulat') },
  dorica: { foto: 'columna-dorica', de: ['griego'], vale: ['griego', 'romano', 'renacimiento', 'neoclasico'], t: T('Columna dórica', 'Doric column', 'Columna dòrica') },
  jonica: { foto: 'columna-jonica', de: ['griego'], vale: ['griego', 'romano', 'renacimiento', 'barroco', 'neoclasico'], t: T('Columna jónica', 'Ionic column', 'Columna jònica') },
  corintia: { foto: 'columna-corintia', de: ['romano'], vale: ['griego', 'romano', 'renacimiento', 'barroco', 'neoclasico'], t: T('Columna corintia', 'Corinthian column', 'Columna coríntia') },
  salomonica: { foto: 'columna-salomonica', de: ['barroco'], vale: ['barroco'], t: T('Columna salomónica', 'Solomonic column', 'Columna salomònica') },
  gradas: { foto: 'pieza-gradas', de: ['griego'], vale: ['griego', 'romano', 'neoclasico'], t: T('Templo sobre gradas, sin arcos', 'Temple on steps, no arches', 'Temple sobre graderies, sense arcs') },
  fronton: { foto: 'pieza-fronton', de: ['griego', 'neoclasico'], vale: ['griego', 'romano', 'renacimiento', 'barroco', 'neoclasico'], t: T('Frontón triangular', 'Triangular pediment', 'Frontó triangular') },
  pisos: { foto: 'pieza-pisos', de: ['romano'], vale: ['romano'], t: T('Arcos en varios pisos, como el Coliseo', 'Tiers of arches, like the Colosseum', 'Arcs en diversos pisos, com el Colosseu') },
  adosadas: { foto: 'pieza-adosadas', de: ['romano'], vale: ['romano', 'renacimiento', 'barroco', 'neoclasico'], t: T('Columnas adosadas de adorno', 'Decorative engaged columns', 'Columnes adossades d’ornament') },
  alminar: { foto: 'pieza-alminar', de: ['islamico'], vale: ['islamico'], t: T('Alminar', 'Minaret', 'Minaret') },
  bicolor: { foto: 'pieza-bicolor', de: ['islamico'], vale: ['islamico', 'romanico'], t: T('Dovelas de dos colores', 'Two-coloured voussoirs', 'Dovelles de dos colors') },
  alfiz: { foto: 'pieza-alfiz', de: ['islamico'], vale: ['islamico'], t: T('Alfiz que enmarca el arco', 'Alfiz framing the arch', 'Alfís que emmarca l’arc') },
  gruesos: { foto: 'pieza-gruesos', de: ['romanico'], vale: ['romanico', 'romano'], t: T('Muros gruesos y ventanas pequeñas', 'Thick walls and small windows', 'Murs gruixuts i finestres petites') },
  arquivoltas: { foto: 'pieza-arquivoltas', de: ['romanico', 'gotico'], vale: ['romanico', 'gotico'], t: T('Portada con arquivoltas', 'Doorway with archivolts', 'Portada amb arquivoltes') },
  maciza: { foto: 'pieza-maciza', de: ['romanico'], vale: ['romanico'], t: T('Torre maciza y oscura', 'Solid, dark tower', 'Torre massissa i fosca') },
  roseton: { foto: 'pieza-roseton', de: ['gotico'], vale: ['gotico', 'romanico', 'renacimiento'], t: T('Rosetón', 'Rose window', 'Rosassa') },
  arbotantes: { foto: 'pieza-arbotantes', de: ['gotico'], vale: ['gotico'], t: T('Arbotantes por fuera', 'Flying buttresses outside', 'Arcbotants per fora') },
  vidrieras: { foto: 'pieza-vidrieras', de: ['gotico'], vale: ['gotico'], t: T('Muros altos llenos de vidrieras', 'Tall walls full of stained glass', 'Murs alts plens de vitralls') },
  agujas: { foto: 'pieza-agujas', de: ['gotico'], vale: ['gotico'], t: T('Agujas y pináculos', 'Spires and pinnacles', 'Agulles i pinacles') },
  cupula: { foto: 'pieza-cupula', de: ['renacimiento'], vale: ['renacimiento', 'barroco', 'neoclasico'], t: T('Cúpula sobre tambor', 'Dome on a drum', 'Cúpula sobre tambor') },
  almohadillado: { foto: 'pieza-almohadillado', de: ['renacimiento'], vale: ['renacimiento', 'barroco', 'neoclasico', 'romano'], t: T('Almohadillado en el muro', 'Rusticated walls', 'Encoixinat al mur') },
  pilastras: { foto: 'pieza-pilastras', de: ['renacimiento'], vale: ['romano', 'renacimiento', 'barroco', 'neoclasico'], t: T('Pilastras y simetría', 'Pilasters and symmetry', 'Pilastres i simetria') },
  partido: { foto: 'pieza-partido', de: ['barroco'], vale: ['barroco'], t: T('Frontones partidos y curvos', 'Broken, curved pediments', 'Frontons partits i corbs') },
  ondulado: { foto: 'pieza-ondulado', de: ['barroco'], vale: ['barroco'], t: T('Fachada que se ondula', 'A façade that undulates', 'Façana que s’ondula') },
  portico: { foto: 'pieza-portico', de: ['neoclasico'], vale: ['neoclasico', 'renacimiento', 'romano'], t: T('Pórtico de templo como entrada', 'Temple portico as the entrance', 'Pòrtic de temple com a entrada') },
  sobrio: { foto: 'pieza-sobrio', de: ['neoclasico'], vale: ['neoclasico', 'griego', 'renacimiento'], t: T('Sobrio, recto, sin curvas', 'Plain and straight, no curves', 'Sobri, recte, sense corbes') },
}
export const N_BUENAS = 3

const recientesC = []
export function genConstruye(nivel = 'facil', { rand = Math.random } = {}) {
  for (let intento = 0; ; intento++) {
    const estilo = elige(rand, ESTILOS)
    if (intento < 20 && recientesC.includes(estilo)) continue
    const buenas = baraja(rand, Object.keys(PIEZAS).filter(k => PIEZAS[k].de.includes(estilo))).slice(0, N_BUENAS)
    // Trampas: piezas que en este estilo no valen. En fácil, de estilos
    // lejanos; en medio y difícil, alguna del estilo con el que más se confunde.
    const posibles = Object.keys(PIEZAS).filter(k => !PIEZAS[k].vale.includes(estilo))
    const deVecino = k => PIEZAS[k].de.some(e => PARECIDO[estilo].includes(e))
    const nTrampas = nivel === 'dificil' ? 4 : 3
    let trampas
    if (nivel === 'facil') trampas = baraja(rand, posibles.filter(k => !deVecino(k))).slice(0, nTrampas)
    else {
      const v = baraja(rand, posibles.filter(deVecino)).slice(0, nivel === 'medio' ? 1 : 2)
      trampas = [...v, ...baraja(rand, posibles.filter(k => !v.includes(k)))].slice(0, nTrampas)
    }
    if (buenas.length < N_BUENAS || trampas.length < nTrampas) continue
    recientesC.push(estilo)
    if (recientesC.length > 3) recientesC.shift()
    const variante = elige(rand, VARIANTES[estilo])
    return {
      id: `c${++seq}`, clave: `construye:${estilo}`, pregunta: 'construye', mecanica: 'construye',
      estilo, variante, semilla: Math.floor(rand() * 1000),
      piezas: baraja(rand, [...buenas, ...trampas]), buenas: [...buenas].sort(),
    }
  }
}
export const ideConstruye = sel => [...sel].sort().join('+')
export const nombrePieza = (k, l) => tx(PIEZAS[k].t, l)
// De qué estilo es típica una pieza (para corregir las trampas)
export const estiloDePieza = (k, l) => PIEZAS[k].de.map(e => tx(NOMBRE_ESTILO[e], l)).join(' / ')
export const fotoEdificio = r => {
  const id = `${r.estilo}-${r.variante}`
  return `${id}${CON_SEGUNDA_VISTA.has(id) && r.semilla % 2 === 1 ? '-2' : ''}`
}

// La ronda del JUEGO: más o menos una de cada tres es de construir (nunca dos
// seguidas); el resto, foto y tres opciones.
let ultimaConstruye = true
export function genJuego(nivel = 'facil', { rand = Math.random, evitar } = {}) {
  const toca = !ultimaConstruye && rand() < 0.4
  ultimaConstruye = toca
  return toca ? genConstruye(nivel, { rand }) : genFoto(nivel, { rand, evitar })
}
