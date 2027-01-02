// ── PERSONAJES HISTÓRICOS ─────────────────────────────────────────────────────
// Atributos universales que funcionan en todas las épocas:
//   epoca    → periodo histórico
//   rol      → función del personaje
//   genero   → hombre | mujer
//   destino  → cómo terminó
//   pais     → país o civilización de origen

// ── GUERRA CIVIL ESPAÑOLA ─────────────────────────────────────────────────────
export const PERSONAJES_GCE = [
  { id: 'franco',          nombre: 'Francisco Franco',              iniciales: 'FF', color: '#7f1d1d', categoria: 'gce',
    atributos: { epoca: 'siglo_xx', rol: 'militar',        genero: 'hombre', destino: 'sobrevivió',    pais: 'españa' },
    pistaUnica: 'Gobernó España como dictador desde el final de la guerra hasta su muerte en 1975.',
    pistaUnicaEn: 'Ruled Spain as dictator from the end of the war until his death in 1975.',
    pistaUnicaCa: 'Va governar Espanya com a dictador des del final de la guerra fins a la seva mort el 1975.' },
  { id: 'ibárruri',        nombre: 'Dolores Ibárruri',              iniciales: 'DI', color: '#7c3aed', categoria: 'gce',
    atributos: { epoca: 'siglo_xx', rol: 'político',       genero: 'mujer',  destino: 'exilio',        pais: 'españa' }, tambien: ['urss'],
    pistaUnica: 'Comunista vasca conocida como "La Pasionaria", famosa por el grito "¡No pasarán!".',
    pistaUnicaEn: 'Basque communist known as "La Pasionaria", famous for the cry "They shall not pass!".',
    pistaUnicaCa: 'Comunista basca coneguda com «La Pasionaria», famosa pel crit «No passaran!».' },
  { id: 'lorca',           nombre: 'Federico García Lorca',         iniciales: 'FL', color: '#065f46', categoria: 'gce',
    atributos: { epoca: 'siglo_xx', rol: 'artista',        genero: 'hombre', destino: 'ejecutado',     pais: 'españa' }, tambien: ['asesinado'],
    pistaUnica: 'Poeta y dramaturgo granadino fusilado por los sublevados al inicio de la guerra.',
    pistaUnicaEn: 'Poet and playwright from Granada, shot by the rebels at the start of the war.',
    pistaUnicaCa: 'Poeta i dramaturg granadí afusellat pels revoltats a l\'inici de la guerra.' },
  { id: 'azaña',           nombre: 'Manuel Azaña',                  iniciales: 'MA', color: '#1e40af', categoria: 'gce',
    atributos: { epoca: 'siglo_xx', rol: 'político',       genero: 'hombre', destino: 'exilio',        pais: 'españa' }, tambien: ['artista', 'militar', 'francia'],
    pistaUnica: 'Presidente de la Segunda República durante la guerra. Murió en el exilio en Francia.',
    pistaUnicaEn: 'President of the Second Republic during the war. Died in exile in France.',
    pistaUnicaCa: 'President de la Segona República durant la guerra. Va morir a l\'exili a França.' },
  { id: 'jose_antonio',    nombre: 'José Antonio Primo de Rivera',  iniciales: 'JP', color: '#92400e', categoria: 'gce',
    atributos: { epoca: 'siglo_xx', rol: 'político',       genero: 'hombre', destino: 'ejecutado',     pais: 'españa' },
    pistaUnica: 'Fundador de Falange Española, fusilado por los republicanos en Alicante en 1936.',
    pistaUnicaEn: 'Founder of the Spanish Falange, shot by the Republicans in Alicante in 1936.',
    pistaUnicaCa: 'Fundador de Falange Española, afusellat pels republicans a Alacant el 1936.' },
  { id: 'mola',            nombre: 'Emilio Mola',                   iniciales: 'EM', color: '#4c1d95', categoria: 'gce',
    atributos: { epoca: 'siglo_xx', rol: 'militar',        genero: 'hombre', destino: 'murió_conflicto', pais: 'españa' },
    pistaUnica: 'Director del golpe de Estado de julio de 1936. Murió en un accidente de avión en 1937.',
    pistaUnicaEn: 'Director of the July 1936 coup d\'etat. Died in a plane crash in 1937.',
    pistaUnicaCa: 'Director del cop d\'estat de juliol de 1936. Va morir en un accident d\'avió el 1937.' },
  { id: 'durruti',         nombre: 'Buenaventura Durruti',          iniciales: 'BD', color: '#1f2937', categoria: 'gce',
    atributos: { epoca: 'siglo_xx', rol: 'revolucionario', genero: 'hombre', destino: 'murió_conflicto', pais: 'españa' }, tambien: ['militar', 'asesinado'],
    pistaUnica: 'Líder anarquista que organizó la Columna Durruti. Murió combatiendo en el frente de Madrid.',
    pistaUnicaEn: 'Anarchist leader who organized the Durruti Column. Died fighting on the Madrid front.',
    pistaUnicaCa: 'Líder anarquista que va organitzar la Columna Durruti. Va morir combatent al front de Madrid.' },
  { id: 'companys',        nombre: 'Lluís Companys',                iniciales: 'LC', color: '#1d4ed8', categoria: 'gce',
    atributos: { epoca: 'siglo_xx', rol: 'político',       genero: 'hombre', destino: 'ejecutado',     pais: 'españa' }, tambien: ['exilio', 'francia'],
    pistaUnica: 'Presidente de la Generalitat de Cataluña, extraditado desde Francia y fusilado por Franco en 1940.',
    pistaUnicaEn: 'President of the Generalitat of Catalonia, extradited from France and shot by Franco in 1940.',
    pistaUnicaCa: 'President de la Generalitat de Catalunya, extradit de França i afusellat per Franco el 1940.' },
  { id: 'machado',         nombre: 'Antonio Machado',               iniciales: 'AM', color: '#166534', categoria: 'gce',
    atributos: { epoca: 'siglo_xx', rol: 'artista',        genero: 'hombre', destino: 'exilio',        pais: 'españa' }, tambien: ['francia'],
    pistaUnica: 'Poeta sevillano del 98 que cruzó la frontera con los refugiados republicanos y murió en Collioure.',
    pistaUnicaEn: 'Sevillian poet of the Generation of \'98 who crossed the border with Republican refugees and died in Collioure.',
    pistaUnicaCa: 'Poeta sevillà del 98 que va creuar la frontera amb els refugiats republicans i va morir a Cotlliure.' },
  { id: 'queipo',          nombre: 'Gonzalo Queipo de Llano',       iniciales: 'GQ', color: '#78350f', categoria: 'gce',
    atributos: { epoca: 'siglo_xx', rol: 'militar',        genero: 'hombre', destino: 'sobrevivió',    pais: 'españa' },
    pistaUnica: 'General sublevado que tomó Sevilla en julio de 1936 y usó la radio como arma de propaganda.',
    pistaUnicaEn: 'Rebel general who took Seville in July 1936 and used radio as a propaganda weapon.',
    pistaUnicaCa: 'General revoltat que va prendre Sevilla el juliol de 1936 i va usar la ràdio com a arma de propaganda.' },
  { id: 'negrín',          nombre: 'Juan Negrín',                   iniciales: 'JN', color: '#134e4a', categoria: 'gce',
    atributos: { epoca: 'siglo_xx', rol: 'político',       genero: 'hombre', destino: 'exilio',        pais: 'españa' }, tambien: ['científico', 'francia'],
    pistaUnica: 'Último presidente del gobierno republicano. Defendió la política de "resistir para negociar".',
    pistaUnicaEn: 'Last prime minister of the Republican government. Championed the policy of "resist to negotiate".',
    pistaUnicaCa: 'Últim president del govern republicà. Va defensar la política de «resistir per negociar».' },
  { id: 'pilar',           nombre: 'Pilar Primo de Rivera',         iniciales: 'PP', color: '#9d174d', categoria: 'gce',
    atributos: { epoca: 'siglo_xx', rol: 'político',       genero: 'mujer',  destino: 'sobrevivió',    pais: 'españa' },
    pistaUnica: 'Hermana de José Antonio. Dirigió la Sección Femenina de Falange desde que se creó, en 1934.',
    pistaUnicaEn: 'Sister of José Antonio. She led the Women\'s Section of the Falange from its creation in 1934.',
    pistaUnicaCa: 'Germana de José Antonio. Va dirigir la Secció Femenina de Falange des que es va crear, el 1934.' },
  { id: 'federica',        nombre: 'Federica Montseny',             iniciales: 'FM', color: '#831843', categoria: 'gce',
    atributos: { epoca: 'siglo_xx', rol: 'político',       genero: 'mujer',  destino: 'exilio',        pais: 'españa' }, tambien: ['artista', 'francia'],
    pistaUnica: 'Primera mujer ministra de España (Sanidad, 1936). Líder anarquista de la CNT-FAI.',
    pistaUnicaEn: 'First female minister in Spain (Health, 1936). Anarchist leader of the CNT-FAI.',
    pistaUnicaCa: 'Primera dona ministra d\'Espanya (Sanitat, 1936). Líder anarquista de la CNT-FAI.' },
  { id: 'kent',            nombre: 'Victoria Kent',                 iniciales: 'VK', color: '#701a75', categoria: 'gce',
    atributos: { epoca: 'siglo_xx', rol: 'político',       genero: 'mujer',  destino: 'exilio',        pais: 'españa' }, tambien: ['francia', 'eeuu'],
    pistaUnica: 'Abogada y diputada. Dirigió las prisiones de la Segunda República y quiso que fueran más humanas.',
    pistaUnicaEn: 'Lawyer and MP. She ran the prisons of the Second Spanish Republic and wanted them to be more humane.',
    pistaUnicaCa: 'Advocada i diputada. Va dirigir les presons de la Segona República i volia que fossin més humanes.' },
]

// ── SEGUNDA GUERRA MUNDIAL ─────────────────────────────────────────────────────
export const PERSONAJES_WWII = [
  { id: 'hitler',      nombre: 'Adolf Hitler',           iniciales: 'AH', color: '#450a0a', categoria: 'wwii',
    atributos: { epoca: 'siglo_xx', rol: 'político',   genero: 'hombre', destino: 'murió_conflicto', pais: 'alemania' }, tambien: ['militar', 'artista', 'austria'],
    pistaUnica: 'Dictador alemán que desencadenó la Segunda Guerra Mundial y ordenó el Holocausto.',
    pistaUnicaEn: 'German dictator who triggered World War II and ordered the Holocaust.',
    pistaUnicaCa: 'Dictador alemany que va desencadenar la Segona Guerra Mundial i va ordenar l\'Holocaust.' },
  { id: 'churchill',   nombre: 'Winston Churchill',      iniciales: 'WC', color: '#1e3a5f', categoria: 'wwii',
    atributos: { epoca: 'siglo_xx', rol: 'político',   genero: 'hombre', destino: 'sobrevivió',      pais: 'uk' }, tambien: ['militar', 'artista'],
    pistaUnica: 'Primer ministro británico que lideró la resistencia aliada con sus célebres discursos.',
    pistaUnicaEn: 'British Prime Minister who led the Allied resistance with his famous speeches.',
    pistaUnicaCa: 'Primer ministre britànic que va liderar la resistència aliada amb els seus cèlebres discursos.' },
  { id: 'roosevelt',   nombre: 'Franklin D. Roosevelt',  iniciales: 'FR', color: '#1e40af', categoria: 'wwii',
    atributos: { epoca: 'siglo_xx', rol: 'político',   genero: 'hombre', destino: 'murió_conflicto', pais: 'eeuu' }, tambien: ['militar', 'sobrevivió'],
    pistaUnica: 'Presidente de EEUU que llevó al país a la guerra. Murió antes de ver la victoria, en abril de 1945.',
    pistaUnicaEn: 'US President who led the country into the war. Died before seeing victory, in April 1945.',
    pistaUnicaCa: 'President dels EUA que va portar el país a la guerra. Va morir abans de veure la victòria, l\'abril de 1945.' },
  { id: 'stalin',      nombre: 'Iósif Stalin',           iniciales: 'IS', color: '#14532d', categoria: 'wwii',
    atributos: { epoca: 'siglo_xx', rol: 'político',   genero: 'hombre', destino: 'sobrevivió',      pais: 'urss' }, tambien: ['militar', 'rusia', 'exilio'],
    pistaUnica: 'Dictador soviético que transformó la URSS en potencia industrial y venció en el frente del Este.',
    pistaUnicaEn: 'Soviet dictator who transformed the USSR into an industrial power and won on the Eastern Front.',
    pistaUnicaCa: 'Dictador soviètic que va transformar l\'URSS en potència industrial i va vèncer al front de l\'Est.' },
  { id: 'mussolini',   nombre: 'Benito Mussolini',        iniciales: 'BM', color: '#713f12', categoria: 'wwii',
    atributos: { epoca: 'siglo_xx', rol: 'político',   genero: 'hombre', destino: 'ejecutado',       pais: 'italia' }, tambien: ['militar', 'asesinado'],
    pistaUnica: 'Fundador del fascismo italiano, aliado de Hitler. Fue capturado y fusilado en 1945.',
    pistaUnicaEn: 'Founder of Italian fascism, allied with Hitler. Was captured and shot in 1945.',
    pistaUnicaCa: 'Fundador del feixisme italià, aliat d\'Hitler. Va ser capturat i afusellat el 1945.' },
  { id: 'rommel',      nombre: 'Erwin Rommel',            iniciales: 'ER', color: '#3b0764', categoria: 'wwii',
    atributos: { epoca: 'siglo_xx', rol: 'militar',    genero: 'hombre', destino: 'murió_conflicto',       pais: 'alemania' }, tambien: ['ejecutado', 'asesinado'],
    pistaUnica: 'El «Zorro del Desierto», general alemán famoso por sus campañas en el norte de África. Hitler lo obligó a quitarse la vida.',
    pistaUnicaEn: 'The “Desert Fox”, German general famous for his North African campaigns. Hitler forced him to take his own life.',
    pistaUnicaCa: 'La «Guineu del Desert», general alemany famós per les campanyes al nord d\'Àfrica. Hitler el va obligar a treure\'s la vida.' },
  { id: 'eisenhower',  nombre: 'Dwight Eisenhower',       iniciales: 'DE', color: '#164e63', categoria: 'wwii',
    atributos: { epoca: 'siglo_xx', rol: 'militar',    genero: 'hombre', destino: 'sobrevivió',      pais: 'eeuu' },
    pistaUnica: 'Comandante supremo aliado que organizó el Desembarco de Normandía. Luego fue presidente de EEUU.',
    pistaUnicaEn: 'Supreme Allied Commander who organized the Normandy landings. Later became US President.',
    pistaUnicaCa: 'Comandant suprem aliat que va organitzar el Desembarcament de Normandia. Després va ser president dels EUA.' },
  { id: 'anne_frank',  nombre: 'Anne Frank',              iniciales: 'AF', color: '#7f1d1d', categoria: 'wwii',
    atributos: { epoca: 'siglo_xx', rol: 'víctima',    genero: 'mujer',  destino: 'murió_conflicto',       pais: 'alemania' }, tambien: ['artista', 'asesinado', 'exilio', 'sobrevivió'],
    pistaUnica: 'Niña judía alemana que se ocultó en Ámsterdam y escribió su diario. Murió en Bergen-Belsen.',
    pistaUnicaEn: 'German Jewish girl who hid in Amsterdam and wrote her diary. Died in Bergen-Belsen.',
    pistaUnicaCa: 'Noia jueva alemanya que es va amagar a Amsterdam i va escriure el seu diari. Va morir a Bergen-Belsen.' },
  { id: 'de_gaulle',   nombre: 'Charles de Gaulle',       iniciales: 'CG', color: '#1e3a8a', categoria: 'wwii',
    atributos: { epoca: 'siglo_xx', rol: 'militar',    genero: 'hombre', destino: 'sobrevivió',      pais: 'francia' }, tambien: ['exilio'],
    pistaUnica: 'Líder de la Francia Libre desde Londres. Desfiló por París tras su liberación, en 1944.',
    pistaUnicaEn: 'Leader of Free France from London. Marched through Paris after its liberation in 1944.',
    pistaUnicaCa: 'Líder de la França Lliure des de Londres. Va desfilar per París després de l\'alliberament, el 1944.' },
  { id: 'himmler',     nombre: 'Heinrich Himmler',        iniciales: 'HH', color: '#422006', categoria: 'wwii',
    atributos: { epoca: 'siglo_xx', rol: 'político',   genero: 'hombre', destino: 'violenta', pais: 'alemania' }, tambien: ['militar'],
    pistaUnica: 'Jefe de las SS y arquitecto del Holocausto. Se suicidó tras ser capturado en 1945.',
    pistaUnicaEn: 'Head of the SS and architect of the Holocaust. Committed suicide after being captured in 1945.',
    pistaUnicaCa: 'Cap de les SS i arquitecte de l\'Holocaust. Es va suïcidar després de ser capturat el 1945.' },
  { id: 'montgomery',  nombre: 'Bernard Montgomery',      iniciales: 'BM', color: '#0c4a6e', categoria: 'wwii',
    atributos: { epoca: 'siglo_xx', rol: 'militar',    genero: 'hombre', destino: 'sobrevivió',      pais: 'uk' },
    pistaUnica: 'General británico que venció a Rommel en El Alamein, el primer gran giro aliado en la guerra.',
    pistaUnicaEn: 'British general who defeated Rommel at El Alamein, the first major Allied turning point in the war.',
    pistaUnicaCa: 'General britànic que va vèncer Rommel a El Alamein, el primer gran gir aliat a la guerra.' },
  { id: 'curie_irene', nombre: 'Irène Joliot-Curie',      iniciales: 'IC', color: '#4a044e', categoria: 'wwii',
    atributos: { epoca: 'siglo_xx', rol: 'científico', genero: 'mujer',  destino: 'sobrevivió',      pais: 'francia' },
    pistaUnica: 'Hija de Marie Curie y Premio Nobel de Química 1935. Vivió la ocupación nazi en Francia.',
    pistaUnicaEn: 'Daughter of Marie Curie and Nobel Prize in Chemistry 1935. Lived through the Nazi occupation of France.',
    pistaUnicaCa: 'Filla de Marie Curie i Premi Nobel de Química 1935. Va viure l\'ocupació nazi a França.' },
]

// ── PERSONAJES GLOBALES (mezcla de épocas) ─────────────────────────────────────
export const PERSONAJES_GLOBAL = [
  { id: 'napoleon',    nombre: 'Napoleón Bonaparte',     iniciales: 'NB', color: '#1c1917', categoria: 'global',
    atributos: { epoca: 'siglo_xix', rol: 'militar',    genero: 'hombre', destino: 'exilio',          pais: 'francia' }, tambien: ['siglo_xviii', 'edad_moderna', 'italia'],
    pistaUnica: 'Emperador de los franceses que conquistó media Europa y fue derrotado definitivamente en Waterloo.',
    pistaUnicaEn: 'Emperor of the French who conquered half of Europe and was finally defeated at Waterloo.',
    pistaUnicaCa: 'Emperador dels francesos que va conquerir mitja Europa i va ser derrotat definitivament a Waterloo.' },
  { id: 'robespierre', nombre: 'Maximilien Robespierre', iniciales: 'MR', color: '#7f1d1d', categoria: 'global',
    atributos: { epoca: 'siglo_xviii', rol: 'político',   genero: 'hombre', destino: 'ejecutado',       pais: 'francia' },
    pistaUnica: 'Líder del Comité de Salvación Pública durante el Terror. Guillotinado por sus propios aliados.',
    pistaUnicaEn: 'Leader of the Committee of Public Safety during the Terror. Guillotined by his own allies.',
    pistaUnicaCa: 'Líder del Comitè de Salvació Pública durant el Terror. Guillotinat pels seus propis aliats.' },
  { id: 'cesar',       nombre: 'Julio César',            iniciales: 'JC', color: '#92400e', categoria: 'global',
    atributos: { epoca: 'antiguedad', rol: 'militar',   genero: 'hombre', destino: 'asesinado',       pais: 'roma' }, tambien: ['artista', 'italia', 'francia'],
    pistaUnica: 'General romano que cruzó el Rubicón y conquistó las Galias. Asesinado en los idus de marzo.',
    pistaUnicaEn: 'Roman general who crossed the Rubicon and conquered Gaul. Assassinated on the Ides of March.',
    pistaUnicaCa: 'General romà que va creuar el Rubicó i va conquistar les Gàl·lies. Assassinat als idus de març.' },
  { id: 'cleopatra',   nombre: 'Cleopatra VII',          iniciales: 'CL', color: '#b45309', categoria: 'global',
    atributos: { epoca: 'antiguedad', rol: 'político',  genero: 'mujer',  destino: 'violenta', pais: 'egipto' }, tambien: ['militar', 'grecia', 'roma', 'exilio'],
    pistaUnica: 'Última faraona del Egipto ptolemaico. Se alió con César y Marco Antonio para defender su reino.',
    pistaUnicaEn: 'Last pharaoh of Ptolemaic Egypt. Allied with Caesar and Mark Antony to defend her kingdom.',
    pistaUnicaCa: 'Última faraona de l\'Egipte ptolemaic. Es va aliar amb Cèsar i Marc Antoni per defensar el seu regne.' },
  { id: 'alejandro',   nombre: 'Alejandro Magno',        iniciales: 'AM', color: '#1e3a8a', categoria: 'global',
    atributos: { epoca: 'antiguedad', rol: 'militar',   genero: 'hombre', destino: 'sobrevivió', pais: 'grecia' }, tambien: ['egipto'],
    pistaUnica: 'Rey macedonio que conquistó uno de los mayores imperios de la Antigüedad, desde Grecia hasta la India.',
    pistaUnicaEn: 'Macedonian king who conquered one of the largest empires of Antiquity, from Greece to India.',
    pistaUnicaCa: 'Rei macedoni que va conquerir un dels imperis més grans de l\'antiguitat, des de Grècia fins a l\'Índia.' },
  { id: 'washington',  nombre: 'George Washington',      iniciales: 'GW', color: '#14532d', categoria: 'global',
    atributos: { epoca: 'siglo_xviii', rol: 'militar',    genero: 'hombre', destino: 'sobrevivió',      pais: 'eeuu' },
    pistaUnica: 'Comandante del ejército revolucionario y primer presidente de los Estados Unidos.',
    pistaUnicaEn: 'Commander of the revolutionary army and first President of the United States.',
    pistaUnicaCa: 'Comandant de l\'exèrcit revolucionari i primer president dels Estats Units.' },
  { id: 'marie_curie', nombre: 'Marie Curie',            iniciales: 'MC', color: '#4a044e', categoria: 'global',
    atributos: { epoca: 'siglo_xx', rol: 'científico',  genero: 'mujer',  destino: 'sobrevivió',      pais: 'francia' }, tambien: ['polonia'],
    pistaUnica: 'Primera persona en ganar dos Premios Nobel (Física y Química). Descubrió el radio y el polonio.',
    pistaUnicaEn: 'First person to win two Nobel Prizes (Physics and Chemistry). Discovered radium and polonium.',
    pistaUnicaCa: 'Primera persona a guanyar dos Premis Nobel (Física i Química). Va descobrir el radi i el poloni.' },
  { id: 'lincoln',     nombre: 'Abraham Lincoln',        iniciales: 'AL', color: '#1e3a5f', categoria: 'global',
    atributos: { epoca: 'siglo_xix', rol: 'político',   genero: 'hombre', destino: 'asesinado',       pais: 'eeuu' }, tambien: ['militar'],
    pistaUnica: 'Presidente que impulsó el fin de la esclavitud en EEUU. Lo asesinaron en un teatro de Washington en 1865.',
    pistaUnicaEn: 'President who drove the end of slavery in the US. Assassinated in a Washington theatre in 1865.',
    pistaUnicaCa: 'President que va impulsar la fi de l\'esclavitud als EUA. El van assassinar en un teatre de Washington el 1865.' },
  { id: 'lenin',       nombre: 'Vladímir Lenin',         iniciales: 'VL', color: '#7f1d1d', categoria: 'global',
    atributos: { epoca: 'siglo_xx', rol: 'revolucionario', genero: 'hombre', destino: 'sobrevivió',   pais: 'urss' }, tambien: ['exilio', 'rusia'],
    pistaUnica: 'Líder de la Revolución Bolchevique de 1917 y fundador de la Unión Soviética.',
    pistaUnicaEn: 'Leader of the Bolshevik Revolution of 1917 and founder of the Soviet Union.',
    pistaUnicaCa: 'Líder de la Revolució Bolxevic de 1917 i fundador de la Unió Soviètica.' },
  { id: 'gandhi',      nombre: 'Mahatma Gandhi',         iniciales: 'MG', color: '#78350f', categoria: 'global',
    atributos: { epoca: 'siglo_xx', rol: 'revolucionario', genero: 'hombre', destino: 'asesinado',    pais: 'india' }, tambien: ['sudafrica'],
    pistaUnica: 'Líder de la independencia india a través de la resistencia no violenta. Asesinado en 1948.',
    pistaUnicaEn: 'Leader of Indian independence through nonviolent resistance. Assassinated in 1948.',
    pistaUnicaCa: 'Líder de la independència índia a través de la resistència no violenta. Assassinat el 1948.' },
  { id: 'eleonor',     nombre: 'Eleanor Roosevelt',      iniciales: 'ER', color: '#134e4a', categoria: 'global',
    atributos: { epoca: 'siglo_xx', rol: 'político',    genero: 'mujer',  destino: 'sobrevivió',      pais: 'eeuu' },
    pistaUnica: 'Primera dama de EEUU y arquitecta de la Declaración Universal de los Derechos Humanos de 1948.',
    pistaUnicaEn: 'First Lady of the US and architect of the Universal Declaration of Human Rights of 1948.',
    pistaUnicaCa: 'Primera dama dels EUA i arquitecta de la Declaració Universal dels Drets Humans de 1948.' },
  { id: 'mandela',     nombre: 'Nelson Mandela',         iniciales: 'NM', color: '#1f2937', categoria: 'global',
    atributos: { epoca: 'siglo_xx', rol: 'político',    genero: 'hombre', destino: 'sobrevivió',      pais: 'sudafrica' }, tambien: ['militar'],
    pistaUnica: 'Estuvo 27 años encarcelado bajo el apartheid. Fue el primer presidente negro de Sudáfrica.',
    pistaUnicaEn: 'Spent 27 years imprisoned under apartheid. Was the first black president of South Africa.',
    pistaUnicaCa: 'Va passar 27 anys empresonat sota l\'apartheid. Va ser el primer president negre de Sud-àfrica.' },
]

// ── INDEPENDENCIA AMERICANA ────────────────────────────────────────────────────
export const PERSONAJES_USA = [
  { id: 'washington_usa',  nombre: 'George Washington',      iniciales: 'GW', color: '#14532d', categoria: 'usa',
    atributos: { epoca: 'siglo_xviii', rol: 'militar',        genero: 'hombre', destino: 'sobrevivió',      pais: 'eeuu'   },
    pistaUnica: 'Comandante del ejército continental y primer presidente de los Estados Unidos.',
    pistaUnicaEn: 'Commander of the Continental Army and first President of the United States.',
    pistaUnicaCa: 'Comandant de l\'exèrcit continental i primer president dels Estats Units.' },
  { id: 'jefferson',       nombre: 'Thomas Jefferson',        iniciales: 'TJ', color: '#1e3a8a', categoria: 'usa',
    atributos: { epoca: 'siglo_xviii', rol: 'político',       genero: 'hombre', destino: 'sobrevivió',      pais: 'eeuu'   }, tambien: ['científico', 'militar'],
    pistaUnica: 'Principal redactor de la Declaración de Independencia y tercer presidente de EEUU.',
    pistaUnicaEn: 'Principal author of the Declaration of Independence and third US President.',
    pistaUnicaCa: 'Principal redactor de la Declaració d\'Independència i tercer president dels EUA.' },
  { id: 'franklin',        nombre: 'Benjamin Franklin',       iniciales: 'BF', color: '#78350f', categoria: 'usa',
    atributos: { epoca: 'siglo_xviii', rol: 'científico',     genero: 'hombre', destino: 'sobrevivió',      pais: 'eeuu'   }, tambien: ['artista'],
    pistaUnica: 'Inventor, diplomático y Padre Fundador. Negoció la alianza con Francia que fue clave para la independencia.',
    pistaUnicaEn: 'Inventor, diplomat, and Founding Father. Negotiated the alliance with France that was key to independence.',
    pistaUnicaCa: 'Inventor, diplomàtic i Pare Fundador. Va negociar l\'aliança amb França que va ser clau per a la independència.' },
  { id: 'hamilton',        nombre: 'Alexander Hamilton',      iniciales: 'AH', color: '#4c1d95', categoria: 'usa',
    atributos: { epoca: 'siglo_xviii', rol: 'político',       genero: 'hombre', destino: 'violenta', pais: 'eeuu'   }, tambien: ['militar'],
    pistaUnica: 'Primer secretario del Tesoro de EEUU. Murió en un duelo contra el vicepresidente Aaron Burr en 1804.',
    pistaUnicaEn: 'First Secretary of the Treasury of the US. Died in a duel against Vice President Aaron Burr in 1804.',
    pistaUnicaCa: 'Primer secretari del Tresor dels EUA. Va morir en un duel contra el vicepresident Aaron Burr el 1804.' },
  { id: 'adams_john',      nombre: 'John Adams',              iniciales: 'JA', color: '#1e3a5f', categoria: 'usa',
    atributos: { epoca: 'siglo_xviii', rol: 'político',       genero: 'hombre', destino: 'sobrevivió',      pais: 'eeuu'   },
    pistaUnica: 'Primer vicepresidente y segundo presidente de EEUU. Defensor del proceso independentista en el Congreso.',
    pistaUnicaEn: 'First Vice President and second President of the US. Champion of the independence movement in Congress.',
    pistaUnicaCa: 'Primer vicepresident i segon president dels EUA. Defensor del procés independentista al Congrés.' },
  { id: 'paine',           nombre: 'Thomas Paine',            iniciales: 'TP', color: '#7f1d1d', categoria: 'usa',
    atributos: { epoca: 'siglo_xviii', rol: 'revolucionario', genero: 'hombre', destino: 'sobrevivió',      pais: 'eeuu'   }, tambien: ['artista', 'uk', 'francia'],
    pistaUnica: 'Panfletista cuyo "Sentido Común" convenció a miles de colonos de declarar la independencia.',
    pistaUnicaEn: 'Pamphleteer whose "Common Sense" convinced thousands of colonists to declare independence.',
    pistaUnicaCa: 'Pamfletista el «Sentit Comú» del qual va convèncer milers de colons de declarar la independència.' },
  { id: 'samuel_adams',    nombre: 'Samuel Adams',            iniciales: 'SA', color: '#134e4a', categoria: 'usa',
    atributos: { epoca: 'siglo_xviii', rol: 'revolucionario', genero: 'hombre', destino: 'sobrevivió',      pais: 'eeuu'   },
    pistaUnica: 'Agitó Boston contra los británicos en los días del Motín del Té y fue uno de los líderes de la independencia.',
    pistaUnicaEn: 'Stirred up Boston against the British in the days of the Tea Party and was one of the leaders of independence.',
    pistaUnicaCa: 'Va agitar Boston contra els britànics en els dies del Motí del Te i va ser un dels líders de la independència.' },
  { id: 'patrick_henry',   nombre: 'Patrick Henry',           iniciales: 'PH', color: '#065f46', categoria: 'usa',
    atributos: { epoca: 'siglo_xviii', rol: 'político',       genero: 'hombre', destino: 'sobrevivió',      pais: 'eeuu'   }, tambien: ['militar'],
    pistaUnica: '"Dadme la libertad o dadme la muerte." Orador que inflamó el espíritu revolucionario en Virginia.',
    pistaUnicaEn: '"Give me liberty or give me death." Orator who inflamed the revolutionary spirit in Virginia.',
    pistaUnicaCa: '«Doneu-me la llibertat o doneu-me la mort.» Orador que va inflamar l\'esperit revolucionari a Virgínia.' },
  { id: 'paul_revere',     nombre: 'Paul Revere',             iniciales: 'PR', color: '#1f2937', categoria: 'usa',
    atributos: { epoca: 'siglo_xviii', rol: 'revolucionario', genero: 'hombre', destino: 'sobrevivió',      pais: 'eeuu'   }, tambien: ['militar', 'artista'],
    pistaUnica: 'Platero de Boston famoso por su cabalgata nocturna avisando de la llegada de las tropas británicas.',
    pistaUnicaEn: 'Boston silversmith famous for his midnight ride warning of the arrival of British troops.',
    pistaUnicaCa: 'Argenter de Boston famós per la seva cavalcada nocturna avisant de l\'arribada de les tropes britàniques.' },
  { id: 'hancock',         nombre: 'John Hancock',            iniciales: 'JH', color: '#92400e', categoria: 'usa',
    atributos: { epoca: 'siglo_xviii', rol: 'político',       genero: 'hombre', destino: 'sobrevivió',      pais: 'eeuu'   }, tambien: ['militar'],
    pistaUnica: 'Presidente del Congreso Continental. Su firma en la Declaración de Independencia es la más reconocible.',
    pistaUnicaEn: 'President of the Continental Congress. His signature on the Declaration of Independence is the most recognizable.',
    pistaUnicaCa: 'President del Congrés Continental. La seva signatura a la Declaració d\'Independència és la més reconeixible.' },
  { id: 'benedict_arnold', nombre: 'Benedict Arnold',         iniciales: 'BA', color: '#450a0a', categoria: 'usa',
    atributos: { epoca: 'siglo_xviii', rol: 'militar',        genero: 'hombre', destino: 'sobrevivió',      pais: 'uk'     }, tambien: ['eeuu', 'exilio'],
    pistaUnica: 'General americano que traicionó a los colonos pasándose al bando británico. Su nombre es sinónimo de traición.',
    pistaUnicaEn: 'American general who betrayed the colonists by defecting to the British side. His name is synonymous with treason.',
    pistaUnicaCa: 'General americà que va trair els colons passant-se al bàndol britànic. El seu nom és sinònim de traïció.' },
  { id: 'lafayette',       nombre: 'Marqués de Lafayette',    iniciales: 'ML', color: '#1e40af', categoria: 'usa',
    atributos: { epoca: 'siglo_xviii', rol: 'militar',        genero: 'hombre', destino: 'sobrevivió',      pais: 'francia'}, tambien: ['eeuu', 'exilio'],
    pistaUnica: 'Noble francés que cruzó el Atlántico para luchar junto a Washington. Clave en la victoria de Yorktown.',
    pistaUnicaEn: 'French nobleman who crossed the Atlantic to fight alongside Washington. Key to the victory at Yorktown.',
    pistaUnicaCa: 'Noble francès que va creuar l\'Atlàntic per lluitar al costat de Washington. Clau en la victòria de Yorktown.' },
]

// ── FRANQUISMO ────────────────────────────────────────────────────────────────
export const PERSONAJES_FRANQUISMO = [
  { id: 'franco_qq',       nombre: 'Francisco Franco',        iniciales: 'FF', color: '#7f1d1d', categoria: 'franquismo',
    atributos: { epoca: 'siglo_xx', rol: 'militar',        genero: 'hombre', destino: 'sobrevivió', pais: 'españa' },
    pistaUnica: 'Gobernó España como dictador desde 1939 hasta su muerte en la cama en 1975, tras 36 años en el poder.',
    pistaUnicaEn: 'Ruled Spain as dictator from 1939 until his death in bed in 1975, after 36 years in power.',
    pistaUnicaCa: 'Va governar Espanya com a dictador des de 1939 fins a la seva mort al llit el 1975, després de 36 anys en el poder.' },
  { id: 'carrero_blanco',  nombre: 'Luis Carrero Blanco',     iniciales: 'LC', color: '#1e3a5f', categoria: 'franquismo',
    atributos: { epoca: 'siglo_xx', rol: 'político',       genero: 'hombre', destino: 'asesinado', pais: 'españa' }, tambien: ['militar'],
    pistaUnica: 'Presidente del Gobierno y mano derecha de Franco. ETA lo mató con una bomba en Madrid en 1973.',
    pistaUnicaEn: 'Prime Minister and Franco\'s right-hand man. ETA killed him with a bomb in Madrid in 1973.',
    pistaUnicaCa: 'President del Govern i mà dreta de Franco. ETA el va matar amb una bomba a Madrid el 1973.' },
  { id: 'grimau',          nombre: 'Julián Grimau',           iniciales: 'JG', color: '#991b1b', categoria: 'franquismo',
    atributos: { epoca: 'siglo_xx', rol: 'revolucionario', genero: 'hombre', destino: 'ejecutado', pais: 'españa' }, tambien: ['exilio', 'asesinado'],
    pistaUnica: 'Dirigente comunista clandestino, capturado y ejecutado por el régimen en 1963 pese a la protesta internacional.',
    pistaUnicaEn: 'Underground communist leader, captured and executed by the regime in 1963 despite international protest.',
    pistaUnicaCa: 'Dirigent comunista clandestí, capturat i executat pel règim el 1963 malgrat la protesta internacional.' },
  { id: 'carrillo',        nombre: 'Santiago Carrillo',       iniciales: 'SC', color: '#7c2d12', categoria: 'franquismo',
    atributos: { epoca: 'siglo_xx', rol: 'político',       genero: 'hombre', destino: 'exilio', pais: 'españa' }, tambien: ['francia'],
    pistaUnica: 'Secretario general del PCE. Dirigió el partido comunista desde el exilio y volvió a España en 1976, con peluca.',
    pistaUnicaEn: 'General secretary of the PCE. He led the communist party from exile and returned to Spain in 1976, wearing a wig.',
    pistaUnicaCa: 'Secretari general del PCE. Va dirigir el partit comunista des de l\'exili i va tornar a Espanya el 1976, amb perruca.' },
  { id: 'montseny',        nombre: 'Federica Montseny',       iniciales: 'FM', color: '#7c3aed', categoria: 'franquismo',
    atributos: { epoca: 'siglo_xx', rol: 'político',       genero: 'mujer',  destino: 'exilio', pais: 'españa' }, tambien: ['artista', 'francia'],
    pistaUnica: 'Anarquista y exministra republicana, pasó casi toda la dictadura exiliada en Francia dirigiendo la CNT en el exilio.',
    pistaUnicaEn: 'Anarchist and former Republican minister, spent almost the entire dictatorship exiled in France leading the CNT abroad.',
    pistaUnicaCa: 'Anarquista i exministra republicana, va passar gairebé tota la dictadura exiliada a França dirigint la CNT a l\'exili.' },
  { id: 'alberti',         nombre: 'Rafael Alberti',          iniciales: 'RA', color: '#065f46', categoria: 'franquismo',
    atributos: { epoca: 'siglo_xx', rol: 'artista',        genero: 'hombre', destino: 'exilio', pais: 'españa' }, tambien: ['italia'],
    pistaUnica: 'Poeta de la Generación del 27, vivió 38 años de exilio en Argentina e Italia y volvió a España tras morir Franco.',
    pistaUnicaEn: 'Poet of the Generation of \'27, lived 38 years in exile in Argentina and Italy, returning to Spain after Franco\'s death.',
    pistaUnicaCa: 'Poeta de la Generació del 27, va viure 38 anys d\'exili a l\'Argentina i Itàlia i va tornar a Espanya després de morir Franco.' },
  { id: 'cela',            nombre: 'Camilo José Cela',        iniciales: 'CC', color: '#78350f', categoria: 'franquismo',
    atributos: { epoca: 'siglo_xx', rol: 'artista',        genero: 'hombre', destino: 'sobrevivió', pais: 'españa' },
    pistaUnica: 'Novelista, autor de "La familia de Pascual Duarte". Ganó el Premio Nobel de Literatura en 1989.',
    pistaUnicaEn: 'Novelist, author of "The Family of Pascual Duarte". Won the Nobel Prize in Literature in 1989.',
    pistaUnicaCa: 'Novel·lista, autor de «La família de Pascual Duarte». Va guanyar el Premi Nobel de Literatura el 1989.' },
  { id: 'tierno_galvan',   nombre: 'Enrique Tierno Galván',   iniciales: 'ET', color: '#134e4a', categoria: 'franquismo',
    atributos: { epoca: 'siglo_xx', rol: 'político',       genero: 'hombre', destino: 'sobrevivió', pais: 'españa' }, tambien: ['científico'],
    pistaUnica: 'Catedrático de opinión socialista, expulsado de la universidad por el régimen. Después fue alcalde de Madrid en democracia.',
    pistaUnicaEn: 'Socialist-leaning professor, expelled from university by the regime. Later became mayor of Madrid under democracy.',
    pistaUnicaCa: 'Catedràtic d\'opinió socialista, expulsat de la universitat pel règim. Després va ser alcalde de Madrid en democràcia.' },
  { id: 'fraga',           nombre: 'Manuel Fraga Iribarne',   iniciales: 'MF', color: '#1e40af', categoria: 'franquismo',
    atributos: { epoca: 'siglo_xx', rol: 'político',       genero: 'hombre', destino: 'sobrevivió', pais: 'españa' },
    pistaUnica: 'Ministro franquista de Información y Turismo, célebre por bañarse en Palomares en 1966 para calmar el miedo tras un accidente nuclear.',
    pistaUnicaEn: 'Francoist Minister of Information and Tourism, famous for swimming at Palomares in 1966 to calm fears after a nuclear accident.',
    pistaUnicaCa: 'Ministre franquista d\'Informació i Turisme, cèlebre per banyar-se a Palomares el 1966 per calmar la por després d\'un accident nuclear.' },
  { id: 'primo_pilar',     nombre: 'Pilar Primo de Rivera',   iniciales: 'PP', color: '#9d174d', categoria: 'franquismo',
    atributos: { epoca: 'siglo_xx', rol: 'político',       genero: 'mujer',  destino: 'sobrevivió', pais: 'españa' },
    pistaUnica: 'Hermana de José Antonio, dirigió la Sección Femenina de Falange durante toda la dictadura.',
    pistaUnicaEn: 'Sister of José Antonio, led the Women\'s Section of the Falange throughout the entire dictatorship.',
    pistaUnicaCa: 'Germana de José Antonio, va dirigir la Secció Femenina de Falange durant tota la dictadura.' },
  { id: 'lister',          nombre: 'Enrique Líster',          iniciales: 'EL', color: '#450a0a', categoria: 'franquismo',
    atributos: { epoca: 'siglo_xx', rol: 'militar',        genero: 'hombre', destino: 'exilio', pais: 'españa' }, tambien: ['urss'],
    pistaUnica: 'Militar comunista, pasó la dictadura exiliado en la URSS. Volvió a España en 1977.',
    pistaUnicaEn: 'Communist military commander, spent the dictatorship exiled in the USSR. Returned to Spain in 1977.',
    pistaUnicaCa: 'Militar comunista, va passar la dictadura exiliat a l\'URSS. Va tornar a Espanya el 1977.' },
  { id: 'suarez',          nombre: 'Adolfo Suárez',           iniciales: 'AS', color: '#166534', categoria: 'franquismo',
    atributos: { epoca: 'siglo_xx', rol: 'político',       genero: 'hombre', destino: 'sobrevivió', pais: 'españa' },
    pistaUnica: 'Alto cargo franquista que, nombrado presidente tras la muerte de Franco, desmontó el régimen desde dentro para traer la democracia.',
    pistaUnicaEn: 'A senior Francoist official who, as president after Franco\'s death, dismantled the regime from within to bring about democracy.',
    pistaUnicaCa: 'Alt càrrec franquista que, nomenat president després de la mort de Franco, va desmuntar el règim des de dins per portar la democràcia.' },
  { id: 'ochoa',           nombre: 'Severo Ochoa',            iniciales: 'SO', color: '#0e7490', categoria: 'franquismo',
    atributos: { epoca: 'siglo_xx', rol: 'científico',     genero: 'hombre', destino: 'exilio', pais: 'españa' }, tambien: ['eeuu'],
    pistaUnica: 'Bioquímico que salió de España en 1936, al empezar la Guerra Civil, y ganó el Nobel de Medicina en 1959 investigando en EEUU.',
    pistaUnicaEn: 'Biochemist who left Spain in 1936, when the Civil War began, and won the Nobel Prize in Medicine in 1959 while researching in the US.',
    pistaUnicaCa: 'Bioquímic que va sortir d\'Espanya el 1936, en començar la Guerra Civil, i va guanyar el Nobel de Medicina el 1959 investigant als EUA.' },
]

// ── EDAD MEDIA ────────────────────────────────────────────────────────────────
export const PERSONAJES_EDADMEDIA = [
  { id: 'cid',             nombre: 'El Cid Campeador',        iniciales: 'CC', color: '#78350f', categoria: 'edad-media',
    atributos: { epoca: 'edad_media', rol: 'militar',    genero: 'hombre', destino: 'sobrevivió',      pais: 'españa'  }, tambien: ['exilio'],
    pistaUnica: 'Rodrigo Díaz de Vivar, noble castellano que conquistó Valencia luchando a veces para reyes cristianos y a veces para musulmanes.',
    pistaUnicaEn: 'Rodrigo Díaz de Vivar, a Castilian noble who conquered Valencia, fighting at times for Christian kings and at times for Muslim ones.',
    pistaUnicaCa: 'Rodrigo Díaz de Vivar, noble castellà que va conquerir València lluitant de vegades per a reis cristians i de vegades per a musulmans.' },
  { id: 'carlomagno_qq',   nombre: 'Carlomagno',              iniciales: 'CM', color: '#1e3a8a', categoria: 'edad-media',
    atributos: { epoca: 'edad_media', rol: 'político',   genero: 'hombre', destino: 'sobrevivió',      pais: 'francia' }, tambien: ['militar', 'alemania'],
    pistaUnica: 'Rey de los francos coronado emperador de Occidente por el papa en el año 800.',
    pistaUnicaEn: 'King of the Franks crowned Emperor of the West by the pope in the year 800.',
    pistaUnicaCa: 'Rei dels francs coronat emperador d\'Occident pel papa l\'any 800.' },
  { id: 'alfonso_x',       nombre: 'Alfonso X el Sabio',      iniciales: 'AX', color: '#7c2d12', categoria: 'edad-media',
    atributos: { epoca: 'edad_media', rol: 'científico', genero: 'hombre', destino: 'sobrevivió',      pais: 'españa'  }, tambien: ['militar', 'artista'],
    pistaUnica: 'Rey de Castilla que mandó elaborar las Tablas Alfonsíes de astronomía y promovió la Escuela de Traductores de Toledo.',
    pistaUnicaEn: 'King of Castile who commissioned the Alfonsine astronomical tables and promoted the Toledo School of Translators.',
    pistaUnicaCa: 'Rei de Castella que va manar elaborar les Taules Alfonsines d\'astronomia i va promoure l\'Escola de Traductors de Toledo.' },
  { id: 'leonor_aquitania',nombre: 'Leonor de Aquitania',     iniciales: 'LA', color: '#9d174d', categoria: 'edad-media',
    atributos: { epoca: 'edad_media', rol: 'político',   genero: 'mujer',  destino: 'sobrevivió',      pais: 'francia' }, tambien: ['uk'],
    pistaUnica: 'Fue reina de Francia y después reina de Inglaterra: una de las mujeres más poderosas de la Edad Media.',
    pistaUnicaEn: 'Was queen of France and later queen of England: one of the most powerful women of the Middle Ages.',
    pistaUnicaCa: 'Va ser reina de França i després reina d\'Anglaterra: una de les dones més poderoses de l\'Edat Mitjana.' },
  { id: 'ricardo_leon',    nombre: 'Ricardo Corazón de León', iniciales: 'RL', color: '#991b1b', categoria: 'edad-media',
    atributos: { epoca: 'edad_media', rol: 'militar',    genero: 'hombre', destino: 'murió_conflicto', pais: 'uk'      }, tambien: ['francia', 'artista'],
    pistaUnica: 'Rey de Inglaterra y líder de la Tercera Cruzada. Murió por una herida de ballesta durante un asedio en Francia.',
    pistaUnicaEn: 'King of England and leader of the Third Crusade. Died from a crossbow wound during a siege in France.',
    pistaUnicaCa: 'Rei d\'Anglaterra i líder de la Tercera Croada. Va morir per una ferida de ballesta durant un setge a França.' },
  { id: 'guillermo_conq',  nombre: 'Guillermo el Conquistador',iniciales: 'GC', color: '#1e40af', categoria: 'edad-media',
    atributos: { epoca: 'edad_media', rol: 'militar',    genero: 'hombre', destino: 'murió_conflicto',      pais: 'francia' }, tambien: ['uk'],
    pistaUnica: 'Duque de Normandía que invadió Inglaterra y ganó la Batalla de Hastings en 1066.',
    pistaUnicaEn: 'Duke of Normandy who invaded England and won the Battle of Hastings in 1066.',
    pistaUnicaCa: 'Duc de Normandia que va envair Anglaterra i va guanyar la Batalla de Hastings el 1066.' },
  { id: 'juana_arco',      nombre: 'Juana de Arco',           iniciales: 'JA', color: '#7c3aed', categoria: 'edad-media',
    atributos: { epoca: 'edad_media', rol: 'militar',    genero: 'mujer',  destino: 'ejecutado',       pais: 'francia' },
    pistaUnica: 'Campesina que, con 17 años, dirigió al ejército francés contra los ingleses. La quemaron en la hoguera acusada de herejía.',
    pistaUnicaEn: 'A peasant who, at 17, led the French army against the English. She was burned at the stake on charges of heresy.',
    pistaUnicaCa: 'Pagesa que, amb 17 anys, va dirigir l\'exèrcit francès contra els anglesos. La van cremar a la foguera acusada d\'heretgia.' },
  { id: 'tomas_aquino',    nombre: 'Tomás de Aquino',         iniciales: 'TA', color: '#134e4a', categoria: 'edad-media',
    atributos: { epoca: 'edad_media', rol: 'científico', genero: 'hombre', destino: 'sobrevivió',      pais: 'italia'  }, tambien: ['francia'],
    pistaUnica: 'Fraile y filósofo que combinó la fe cristiana con la lógica de Aristóteles en su obra "Summa Theologiae".',
    pistaUnicaEn: 'Friar and philosopher who combined Christian faith with Aristotelian logic in his work "Summa Theologiae".',
    pistaUnicaCa: 'Frare i filòsof que va combinar la fe cristiana amb la lògica d\'Aristòtil a la seva obra «Summa Theologiae».' },
  { id: 'godofredo',       nombre: 'Godofredo de Bouillón',   iniciales: 'GB', color: '#78350f', categoria: 'edad-media',
    atributos: { epoca: 'edad_media', rol: 'militar',    genero: 'hombre', destino: 'sobrevivió',      pais: 'francia' }, tambien: ['alemania'],
    pistaUnica: 'Noble franco que lideró la Primera Cruzada y conquistó Jerusalén en 1099.',
    pistaUnicaEn: 'Frankish noble who led the First Crusade and conquered Jerusalem in 1099.',
    pistaUnicaCa: 'Noble franc que va liderar la Primera Croada i va conquerir Jerusalem el 1099.' },
  { id: 'barbarroja',      nombre: 'Federico Barbarroja',     iniciales: 'FB', color: '#7f1d1d', categoria: 'edad-media',
    atributos: { epoca: 'edad_media', rol: 'político',   genero: 'hombre', destino: 'murió_conflicto', pais: 'alemania'}, tambien: ['militar', 'italia'],
    pistaUnica: 'Emperador del Sacro Imperio Romano Germánico. Se ahogó cruzando un río durante la Tercera Cruzada.',
    pistaUnicaEn: 'Emperor of the Holy Roman Empire. Drowned crossing a river during the Third Crusade.',
    pistaUnicaCa: 'Emperador del Sacre Imperi Romanogermànic. Es va ofegar creuant un riu durant la Tercera Croada.' },
  { id: 'fibonacci',       nombre: 'Leonardo Fibonacci',      iniciales: 'LF', color: '#0e7490', categoria: 'edad-media',
    atributos: { epoca: 'edad_media', rol: 'científico', genero: 'hombre', destino: 'sobrevivió',      pais: 'italia'  },
    pistaUnica: 'Matemático que dio a conocer en Europa las cifras que usamos hoy y describió la famosa sucesión que lleva su nombre.',
    pistaUnicaEn: 'Mathematician who spread across Europe the numerals we use today and described the famous sequence that bears his name.',
    pistaUnicaCa: 'Matemàtic que va donar a conèixer a Europa les xifres que fem servir avui i va descriure la famosa successió que porta el seu nom.' },
  { id: 'pedro_cruel',     nombre: 'Pedro I "el Cruel"',      iniciales: 'PC', color: '#450a0a', categoria: 'edad-media',
    atributos: { epoca: 'edad_media', rol: 'político',   genero: 'hombre', destino: 'asesinado', pais: 'españa'  }, tambien: ['militar', 'exilio'],
    pistaUnica: 'Rey de Castilla, murió en 1369 a manos de su hermanastro Enrique de Trastámara en un duelo cuerpo a cuerpo.',
    pistaUnicaEn: 'King of Castile, died in 1369 at the hands of his half-brother Henry of Trastámara in hand-to-hand combat.',
    pistaUnicaCa: 'Rei de Castella, va morir el 1369 a mans del seu germanastre Enric de Trastàmara en un duel cos a cos.' },
]

// ── EDAD MODERNA ──────────────────────────────────────────────────────────────
export const PERSONAJES_EDADMODERNA = [
  { id: 'colon',           nombre: 'Cristóbal Colón',         iniciales: 'CC', color: '#1e3a8a', categoria: 'edad-moderna',
    atributos: { epoca: 'edad_moderna', rol: 'explorador', genero: 'hombre', destino: 'sobrevivió',      pais: 'españa'  }, tambien: ['militar', 'italia', 'edad_media'],
    pistaUnica: 'Navegante que, buscando una ruta a Asia por el oeste, llegó a América en 1492 sin saber lo que había encontrado.',
    pistaUnicaEn: 'Navigator who, seeking a westward route to Asia, reached America in 1492 without realizing what he had found.',
    pistaUnicaCa: 'Navegant que, buscant una ruta a Àsia per l\'oest, va arribar a Amèrica el 1492 sense saber què havia trobat.' },
  { id: 'isabel_catolica', nombre: 'Isabel la Católica',      iniciales: 'IC', color: '#9d174d', categoria: 'edad-moderna',
    atributos: { epoca: 'edad_moderna', rol: 'político',    genero: 'mujer',  destino: 'sobrevivió',      pais: 'españa'  }, tambien: ['edad_media'],
    pistaUnica: 'Reina de Castilla que, junto a Fernando de Aragón, financió el viaje de Colón y completó la Reconquista en 1492.',
    pistaUnicaEn: 'Queen of Castile who, with Ferdinand of Aragon, funded Columbus\'s voyage and completed the Reconquista in 1492.',
    pistaUnicaCa: 'Reina de Castella que, juntament amb Ferran d\'Aragó, va finançar el viatge de Colom i va completar la Reconquesta el 1492.' },
  { id: 'cortes',          nombre: 'Hernán Cortés',           iniciales: 'HC', color: '#78350f', categoria: 'edad-moderna',
    atributos: { epoca: 'edad_moderna', rol: 'militar',     genero: 'hombre', destino: 'sobrevivió',      pais: 'españa'  }, tambien: ['explorador'],
    pistaUnica: 'Conquistador que tomó Tenochtitlán y acabó con el Imperio azteca en 1521.',
    pistaUnicaEn: 'Conquistador who took Tenochtitlan and brought down the Aztec Empire in 1521.',
    pistaUnicaCa: 'Conquistador que va prendre Tenochtitlan i va acabar amb l\'Imperi asteca el 1521.' },
  { id: 'pizarro',         nombre: 'Francisco Pizarro',       iniciales: 'FP', color: '#7c2d12', categoria: 'edad-moderna',
    atributos: { epoca: 'edad_moderna', rol: 'militar',     genero: 'hombre', destino: 'asesinado', pais: 'españa'  }, tambien: ['explorador'],
    pistaUnica: 'Conquistador del Imperio inca. Murió asesinado en Lima por antiguos socios enfrentados con él por el reparto del botín.',
    pistaUnicaEn: 'Conqueror of the Inca Empire. Was killed in Lima by former partners who had fallen out with him over the spoils.',
    pistaUnicaCa: 'Conqueridor de l\'Imperi inca. Va morir assassinat a Lima per antics socis enfrontats amb ell pel repartiment del botí.' },
  { id: 'lutero',          nombre: 'Martín Lutero',           iniciales: 'ML', color: '#166534', categoria: 'edad-moderna',
    atributos: { epoca: 'edad_moderna', rol: 'revolucionario', genero: 'hombre', destino: 'sobrevivió',    pais: 'alemania'}, tambien: ['artista'],
    pistaUnica: 'Monje que en 1517 publicó 95 tesis contra la venta de indulgencias. Así empezó la Reforma protestante.',
    pistaUnicaEn: 'Monk who in 1517 published 95 theses against the sale of indulgences. That is how the Protestant Reformation began.',
    pistaUnicaCa: 'Monjo que el 1517 va publicar 95 tesis contra la venda d’indulgències. Així va començar la Reforma protestant.' },
  { id: 'carlos_i',        nombre: 'Carlos I de España',      iniciales: 'CI', color: '#1e40af', categoria: 'edad-moderna',
    atributos: { epoca: 'edad_moderna', rol: 'político',    genero: 'hombre', destino: 'sobrevivió',      pais: 'españa'  }, tambien: ['militar', 'alemania'],
    pistaUnica: 'Rey de España y emperador del Sacro Imperio ("Carlos V"). Abdicó y se retiró a un monasterio en Extremadura.',
    pistaUnicaEn: 'King of Spain and Holy Roman Emperor ("Charles V"). Abdicated and retired to a monastery in Extremadura.',
    pistaUnicaCa: 'Rei d\'Espanya i emperador del Sacre Imperi («Carles V»). Va abdicar i es va retirar a un monestir a Extremadura.' },
  { id: 'felipe_ii',       nombre: 'Felipe II',               iniciales: 'FI', color: '#991b1b', categoria: 'edad-moderna',
    atributos: { epoca: 'edad_moderna', rol: 'político',    genero: 'hombre', destino: 'sobrevivió',      pais: 'españa'  }, tambien: ['uk'],
    pistaUnica: 'Rey de España en el momento de mayor extensión del imperio. Gobernó desde El Escorial, que mandó construir.',
    pistaUnicaEn: 'King of Spain when the empire reached its greatest extent. Ruled from El Escorial, which he had built.',
    pistaUnicaCa: 'Rei d\'Espanya en el moment de màxima extensió de l\'imperi. Va governar des d\'El Escorial, que va manar construir.' },
  { id: 'isabel_inglat',   nombre: 'Isabel I de Inglaterra',  iniciales: 'II', color: '#7c3aed', categoria: 'edad-moderna',
    atributos: { epoca: 'edad_moderna', rol: 'político',    genero: 'mujer',  destino: 'sobrevivió',      pais: 'uk'      },
    pistaUnica: 'Reina de Inglaterra que derrotó a la Armada Invencible española en 1588 y nunca se casó.',
    pistaUnicaEn: 'Queen of England who defeated the Spanish Armada in 1588 and never married.',
    pistaUnicaCa: 'Reina d\'Anglaterra que va derrotar l\'Armada Invencible espanyola el 1588 i no es va casar mai.' },
  { id: 'cervantes',       nombre: 'Miguel de Cervantes',     iniciales: 'MC', color: '#0e7490', categoria: 'edad-moderna',
    atributos: { epoca: 'edad_moderna', rol: 'artista',     genero: 'hombre', destino: 'sobrevivió',      pais: 'españa'  },
    pistaUnica: 'Escritor y soldado, autor de «Don Quijote de la Mancha», considerada la primera novela moderna.',
    pistaUnicaEn: 'Writer and soldier, author of “Don Quixote”, regarded as the first modern novel.',
    pistaUnicaCa: 'Escriptor i soldat, autor de «Don Quixot de la Manxa», considerada la primera novel·la moderna.' },
  { id: 'galileo',         nombre: 'Galileo Galilei',         iniciales: 'GG', color: '#134e4a', categoria: 'edad-moderna',
    atributos: { epoca: 'edad_moderna', rol: 'científico',  genero: 'hombre', destino: 'sobrevivió',      pais: 'italia'  },
    pistaUnica: 'Astrónomo que defendió que la Tierra gira alrededor del Sol. La Inquisición lo obligó a retractarse.',
    pistaUnicaEn: 'Astronomer who argued that the Earth orbits the Sun. The Inquisition forced him to recant.',
    pistaUnicaCa: 'Astrònom que va defensar que la Terra gira al voltant del Sol. La Inquisició el va obligar a retractar-se.' },
  { id: 'magallanes',      nombre: 'Fernando de Magallanes',  iniciales: 'FM', color: '#78350f', categoria: 'edad-moderna',
    atributos: { epoca: 'edad_moderna', rol: 'explorador',  genero: 'hombre', destino: 'violenta', pais: 'españa'  }, tambien: ['militar'],
    pistaUnica: 'Navegante portugués al servicio de España, organizó la primera expedición que circunnavegó el globo. Murió en una batalla en Filipinas.',
    pistaUnicaEn: 'Portuguese navigator serving Spain, organised the first expedition to circumnavigate the globe. Died in a battle in the Philippines.',
    pistaUnicaCa: 'Navegant portuguès al servei d\'Espanya, va organitzar la primera expedició que va circumnavegar el globus. Va morir en una batalla a Filipines.' },
  { id: 'luis_xiv',        nombre: 'Luis XIV de Francia',     iniciales: 'LX', color: '#9d174d', categoria: 'edad-moderna',
    atributos: { epoca: 'edad_moderna', rol: 'político',    genero: 'hombre', destino: 'sobrevivió',      pais: 'francia' }, tambien: ['militar', 'siglo_xviii'],
    pistaUnica: 'El "Rey Sol", símbolo del absolutismo. Reinó 72 años, el reinado más largo de la historia de Europa.',
    pistaUnicaEn: 'The "Sun King", symbol of absolutism. Reigned for 72 years, the longest reign in European history.',
    pistaUnicaCa: 'El «Rei Sol», símbol de l\'absolutisme. Va regnar 72 anys, el regnat més llarg de la història d\'Europa.' },
  { id: 'ana_bolena',      nombre: 'Ana Bolena',              iniciales: 'AB', color: '#7f1d1d', categoria: 'edad-moderna',
    atributos: { epoca: 'edad_moderna', rol: 'político',    genero: 'mujer',  destino: 'ejecutado',       pais: 'uk'      },
    pistaUnica: 'Segunda esposa de Enrique VIII de Inglaterra. La ejecutaron acusada de traición cuando el rey quiso otra esposa.',
    pistaUnicaEn: 'Second wife of Henry VIII of England. She was executed on charges of treason when the king wanted another wife.',
    pistaUnicaCa: 'Segona esposa d\'Enric VIII d\'Anglaterra. La van executar acusada de traïció quan el rei va voler una altra esposa.' },
]

// ── CIENCIA ───────────────────────────────────────────────────────────────────
export const PERSONAJES_CIENCIA = [
  { id: 'newton', nombre: 'Isaac Newton', iniciales: 'IN', color: '#7f1d1d', categoria: 'ciencia',
    atributos: { epoca: 'edad_moderna', rol: 'científico', genero: 'hombre', destino: 'sobrevivió', pais: 'uk' }, tambien: ['siglo_xviii'],
    pistaUnica: "Formuló la ley de la gravitación universal y las tres leyes del movimiento que llevan su nombre.",
    pistaUnicaEn: "Formulated the law of universal gravitation and the three laws of motion that bear his name.",
    pistaUnicaCa: "Va formular la llei de la gravitació universal i les tres lleis del moviment que porten el seu nom." },
  { id: 'einstein', nombre: 'Albert Einstein', iniciales: 'AE', color: '#1e3a8a', categoria: 'ciencia',
    atributos: { epoca: 'siglo_xx', rol: 'científico', genero: 'hombre', destino: 'exilio', pais: 'alemania' }, tambien: ['eeuu'],
    pistaUnica: "Creó la teoría de la relatividad (E = mc²) y se marchó a Estados Unidos cuando los nazis llegaron al poder.",
    pistaUnicaEn: "Created the theory of relativity (E = mc²) and left for the United States when the Nazis came to power.",
    pistaUnicaCa: "Va crear la teoria de la relativitat (E = mc²) i se'n va anar als Estats Units quan els nazis van arribar al poder." },
  { id: 'darwin', nombre: 'Charles Darwin', iniciales: 'CD', color: '#14532d', categoria: 'ciencia',
    atributos: { epoca: 'siglo_xix', rol: 'científico', genero: 'hombre', destino: 'sobrevivió', pais: 'uk' }, tambien: ['explorador'],
    pistaUnica: "Viajó en el Beagle hasta las Galápagos y explicó la evolución por selección natural.",
    pistaUnicaEn: "Sailed on the Beagle to the Galápagos and explained evolution by natural selection.",
    pistaUnicaCa: "Va viatjar en el Beagle fins a les Galápagos i va explicar l'evolució per selecció natural." },
  { id: 'lovelace', nombre: 'Ada Lovelace', iniciales: 'AL', color: '#4c1d95', categoria: 'ciencia',
    atributos: { epoca: 'siglo_xix', rol: 'científico', genero: 'mujer', destino: 'sobrevivió', pais: 'uk' },
    pistaUnica: "Escribió el primer programa de ordenador, para la máquina analítica de Charles Babbage.",
    pistaUnicaEn: "Wrote the first computer program, for Charles Babbage's analytical engine.",
    pistaUnicaCa: "Va escriure el primer programa d'ordinador, per a la màquina analítica de Charles Babbage." },
  { id: 'cajal', nombre: 'Santiago Ramón y Cajal', iniciales: 'RC', color: '#134e4a', categoria: 'ciencia',
    atributos: { epoca: 'siglo_xix', rol: 'científico', genero: 'hombre', destino: 'sobrevivió', pais: 'españa' }, tambien: ['siglo_xx', 'artista'],
    pistaUnica: "Descubrió que el sistema nervioso está hecho de neuronas separadas y ganó el Nobel de Medicina en 1906.",
    pistaUnicaEn: "Discovered that the nervous system is made of separate neurons and won the Nobel Prize in Medicine in 1906.",
    pistaUnicaCa: "Va descobrir que el sistema nerviós està fet de neurones separades i va guanyar el Nobel de Medicina el 1906." },
  { id: 'hipatia', nombre: 'Hipatia de Alejandría', iniciales: 'HA', color: '#b45309', categoria: 'ciencia',
    atributos: { epoca: 'antiguedad', rol: 'científico', genero: 'mujer', destino: 'asesinado', pais: 'egipto' }, tambien: ['grecia', 'roma'],
    pistaUnica: "Matemática y astrónoma que enseñaba en Alejandría; una turba la asesinó en el año 415.",
    pistaUnicaEn: "Mathematician and astronomer who taught in Alexandria; a mob murdered her in the year 415.",
    pistaUnicaCa: "Matemàtica i astrònoma que ensenyava a Alexandria; una torba la va assassinar l'any 415." },
  { id: 'arquimedes', nombre: 'Arquímedes', iniciales: 'AR', color: '#92400e', categoria: 'ciencia',
    atributos: { epoca: 'antiguedad', rol: 'científico', genero: 'hombre', destino: 'murió_conflicto', pais: 'grecia' }, tambien: ['asesinado', 'italia'],
    pistaUnica: "Gritó «¡Eureka!» al descubrir en el baño el principio del empuje de los fluidos.",
    pistaUnicaEn: "Shouted \"Eureka!\" when he discovered the principle of buoyancy in the bath.",
    pistaUnicaCa: "Va cridar «Eureka!» quan va descobrir al bany el principi de l'empenta dels fluids." },
  { id: 'lavoisier', nombre: 'Antoine Lavoisier', iniciales: 'LV', color: '#1c1917', categoria: 'ciencia',
    atributos: { epoca: 'siglo_xviii', rol: 'científico', genero: 'hombre', destino: 'ejecutado', pais: 'francia' },
    pistaUnica: "Padre de la química moderna: enunció que la masa se conserva en las reacciones. Murió en la guillotina.",
    pistaUnicaEn: "Father of modern chemistry: stated that mass is conserved in reactions. He died on the guillotine.",
    pistaUnicaCa: "Pare de la química moderna: va enunciar que la massa es conserva en les reaccions. Va morir a la guillotina." },
  { id: 'rosalind_franklin', nombre: 'Rosalind Franklin', iniciales: 'RF', color: '#1e40af', categoria: 'ciencia',
    atributos: { epoca: 'siglo_xx', rol: 'científico', genero: 'mujer', destino: 'sobrevivió', pais: 'uk' },
    pistaUnica: "Su «fotografía 51», hecha con rayos X, reveló la forma de doble hélice del ADN.",
    pistaUnicaEn: "Her \"Photograph 51\", taken with X-rays, revealed the double-helix shape of DNA.",
    pistaUnicaCa: "La seva «fotografia 51», feta amb raigs X, va revelar la forma de doble hèlix de l'ADN." },
  { id: 'pasteur', nombre: 'Louis Pasteur', iniciales: 'LP', color: '#0e7490', categoria: 'ciencia',
    atributos: { epoca: 'siglo_xix', rol: 'científico', genero: 'hombre', destino: 'sobrevivió', pais: 'francia' },
    pistaUnica: "Creó la vacuna contra la rabia y el método para conservar la leche calentándola: la pasteurización.",
    pistaUnicaEn: "Created the rabies vaccine and the method of preserving milk by heating it: pasteurisation.",
    pistaUnicaCa: "Va crear la vacuna contra la ràbia i el mètode per conservar la llet escalfant-la: la pasteurització." },
  { id: 'copernico', nombre: 'Nicolás Copérnico', iniciales: 'NC', color: '#7c2d12', categoria: 'ciencia',
    atributos: { epoca: 'edad_moderna', rol: 'científico', genero: 'hombre', destino: 'sobrevivió', pais: 'polonia' }, tambien: ['edad_media'],
    pistaUnica: "Defendió que la Tierra gira alrededor del Sol y no al revés.",
    pistaUnicaEn: "Argued that the Earth goes round the Sun and not the other way round.",
    pistaUnicaCa: "Va defensar que la Terra gira al voltant del Sol i no al revés." },
  { id: 'margarita_salas', nombre: 'Margarita Salas', iniciales: 'MS', color: '#9d174d', categoria: 'ciencia',
    atributos: { epoca: 'siglo_xx', rol: 'científico', genero: 'mujer', destino: 'sobrevivió', pais: 'españa' },
    pistaUnica: "Bioquímica asturiana, discípula de Severo Ochoa, que descubrió la ADN polimerasa del virus phi29.",
    pistaUnicaEn: "Asturian biochemist, a student of Severo Ochoa, who discovered the DNA polymerase of the phi29 virus.",
    pistaUnicaCa: "Bioquímica asturiana, deixebla de Severo Ochoa, que va descobrir l'ADN polimerasa del virus phi29." },
  { id: 'fleming', nombre: 'Alexander Fleming', iniciales: 'AF', color: '#166534', categoria: 'ciencia',
    atributos: { epoca: 'siglo_xx', rol: 'científico', genero: 'hombre', destino: 'sobrevivió', pais: 'uk' },
    pistaUnica: "Descubrió la penicilina, el primer antibiótico, en un moho que había crecido en una placa olvidada.",
    pistaUnicaEn: "Discovered penicillin, the first antibiotic, in a mould that had grown on a forgotten dish.",
    pistaUnicaCa: "Va descobrir la penicil·lina, el primer antibiòtic, en una floridura que havia crescut en una placa oblidada." },
  { id: 'mendel', nombre: 'Gregor Mendel', iniciales: 'GM', color: '#3f6212', categoria: 'ciencia',
    atributos: { epoca: 'siglo_xix', rol: 'científico', genero: 'hombre', destino: 'sobrevivió', pais: 'austria' },
    pistaUnica: "Monje que cruzó guisantes en el huerto de su monasterio y descubrió las leyes de la herencia.",
    pistaUnicaEn: "A monk who crossed pea plants in his monastery garden and discovered the laws of inheritance.",
    pistaUnicaCa: "Monjo que va creuar pèsols a l'hort del seu monestir i va descobrir les lleis de l'herència." },
  { id: 'mendeleiev', nombre: 'Dmitri Mendeléiev', iniciales: 'DM', color: '#1e3a5f', categoria: 'ciencia',
    atributos: { epoca: 'siglo_xix', rol: 'científico', genero: 'hombre', destino: 'sobrevivió', pais: 'rusia' },
    pistaUnica: "Ordenó los elementos químicos en la tabla periódica y dejó huecos para los que aún no se conocían.",
    pistaUnicaEn: "Arranged the chemical elements in the periodic table and left gaps for those not yet known.",
    pistaUnicaCa: "Va ordenar els elements químics a la taula periòdica i va deixar buits per als que encara no es coneixien." },
  { id: 'levi_montalcini', nombre: 'Rita Levi-Montalcini', iniciales: 'RL', color: '#0f766e', categoria: 'ciencia',
    atributos: { epoca: 'siglo_xx', rol: 'científico', genero: 'mujer', destino: 'sobrevivió', pais: 'italia' }, tambien: ['eeuu'],
    pistaUnica: "Neuróloga que investigó escondida en su dormitorio durante la guerra y ganó el Nobel por descubrir el factor de crecimiento nervioso.",
    pistaUnicaEn: "Neurologist who did research hidden in her bedroom during the war and won the Nobel Prize for discovering nerve growth factor.",
    pistaUnicaCa: "Neuròloga que va investigar amagada al seu dormitori durant la guerra i va guanyar el Nobel per descobrir el factor de creixement nerviós." },
]

// El juego, entrando desde Juegos, mezcla a TODOS: es para divertirse, no
// para repasar un tema (eso se hace desde el tema, con su tanda). Quien sale
// en dos tandas (Franco, Montseny, Washington…) entra una sola vez.
export const PERSONAJES_TODOS = [
  ...PERSONAJES_GCE,
  ...PERSONAJES_WWII,
  ...PERSONAJES_GLOBAL,
  ...PERSONAJES_USA,
  ...PERSONAJES_FRANQUISMO,
  ...PERSONAJES_EDADMEDIA,
  ...PERSONAJES_EDADMODERNA,
  ...PERSONAJES_CIENCIA,
].filter((p, i, todos) => todos.findIndex(q => q.nombre === p.nombre) === i)

// ── PISTAS ───────────────────────────────────────────────────────────────────
// `si`, lo que es; `no`, lo que no es. Falta el `no` donde negarlo se presta a
// discusión (¿no era político Washington?, ¿no murió en plena guerra Machado?).
// Valen igual para hombres y mujeres: ninguna delata antes de tiempo que es una mujer.
const pais = (es, en, ca, sin) => ({
  si: { es: `Su historia está ligada ${es}.`, en: `Their story is linked to ${en}.`, ca: `La seva història està lligada ${ca}.` },
  no: { es: `${sin.es} su país.`, en: `${en[0].toUpperCase()}${en.slice(1)} was not their country.`, ca: `${sin.ca} el seu país.` },
})

const PISTAS = {
  epoca: {
    antiguedad: {
      si: { es: 'Vivió en la Antigüedad, antes del año 500.', en: 'Lived in Antiquity, before the year 500.', ca: "Va viure a l'antiguitat, abans de l'any 500." },
      no: { es: 'No vivió en la Antigüedad: es de una época más reciente.', en: 'Did not live in Antiquity: this is someone more recent.', ca: "No va viure a l'antiguitat: és d'una època més recent." },
    },
    edad_media: {
      si: { es: 'Vivió en la Edad Media, entre los siglos V y XV.', en: 'Lived in the Middle Ages, between the 5th and 15th centuries.', ca: "Va viure a l'edat mitjana, entre els segles V i XV." },
      no: { es: 'No vivió en la Edad Media.', en: 'Did not live in the Middle Ages.', ca: "No va viure a l'edat mitjana." },
    },
    edad_moderna: {
      si: { es: 'Vivió en la Edad Moderna, entre 1492 y 1789.', en: 'Lived in the Early Modern period, between 1492 and 1789.', ca: "Va viure a l'edat moderna, entre 1492 i 1789." },
      no: { es: 'No vivió en la Edad Moderna, entre 1492 y 1789.', en: 'Did not live in the Early Modern period, between 1492 and 1789.', ca: "No va viure a l'edat moderna, entre 1492 i 1789." },
    },
    siglo_xviii: {
      si: { es: 'Vivió en el siglo XVIII.', en: 'Lived in the 18th century.', ca: 'Va viure al segle XVIII.' },
      no: { es: 'No vivió en el siglo XVIII.', en: 'Did not live in the 18th century.', ca: 'No va viure al segle XVIII.' },
    },
    siglo_xix: {
      si: { es: 'Vivió en el siglo XIX.', en: 'Lived in the 19th century.', ca: 'Va viure al segle XIX.' },
      no: { es: 'No vivió en el siglo XIX.', en: 'Did not live in the 19th century.', ca: 'No va viure al segle XIX.' },
    },
    siglo_xx: {
      si: { es: 'Es de los años de las guerras mundiales o de después.', en: 'Belongs to the years of the World Wars or later.', ca: 'És dels anys de les guerres mundials o de després.' },
      no: { es: 'Es de antes de las guerras mundiales.', en: 'Lived before the World Wars.', ca: "És d'abans de les guerres mundials." },
    },
  },
  rol: {
    militar: {
      si: { es: 'Mandaba tropas en la guerra.', en: 'Commanded troops in war.', ca: 'Manava tropes a la guerra.' },
      no: { es: 'No mandaba tropas.', en: 'Did not command troops.', ca: 'No manava tropes.' },
    },
    político: { si: { es: 'Se dedicaba a la política, a gobernar o a reinar.', en: 'Was in politics, in government or on a throne.', ca: 'Es dedicava a la política, a governar o a regnar.' } },
    artista: {
      si: { es: 'Se dedicaba al arte o a las letras.', en: 'Devoted their life to art or literature.', ca: "Es dedicava a l'art o a les lletres." },
      no: { es: 'No se dedicaba al arte ni a las letras.', en: 'Did not work in art or literature.', ca: "No es dedicava a l'art ni a les lletres." },
    },
    científico: {
      si: { es: 'Se dedicaba a la ciencia o al estudio.', en: 'Devoted their life to science or scholarship.', ca: "Es dedicava a la ciència o a l'estudi." },
      no: { es: 'No se dedicaba a la ciencia.', en: 'Did not work in science.', ca: 'No es dedicava a la ciència.' },
    },
    revolucionario: { si: { es: 'Luchaba por un gran cambio: una revolución, una reforma o una independencia.', en: 'Fought for a great change: a revolution, a reform or independence.', ca: 'Lluitava per un gran canvi: una revolució, una reforma o una independència.' } },
    víctima: { si: { es: 'No tenía ningún cargo: fue víctima de la guerra.', en: 'Held no office: was a victim of the war.', ca: 'No tenia cap càrrec: va ser víctima de la guerra.' } },
    explorador: {
      si: { es: 'Navegaba en busca de tierras y rutas desconocidas.', en: 'Sailed in search of unknown lands and routes.', ca: 'Navegava a la recerca de terres i rutes desconegudes.' },
      no: { es: 'No navegaba en busca de tierras desconocidas.', en: 'Did not sail in search of unknown lands.', ca: 'No navegava a la recerca de terres desconegudes.' },
    },
  },
  genero: {
    hombre: { si: { es: 'Era hombre.', en: 'Was a man.', ca: 'Era home.' }, no: { es: 'No era hombre.', en: 'Was not a man.', ca: 'No era home.' } },
    mujer: { si: { es: 'Era mujer.', en: 'Was a woman.', ca: 'Era dona.' }, no: { es: 'No era mujer.', en: 'Was not a woman.', ca: 'No era dona.' } },
  },
  destino: {
    // de muerte natural
    sobrevivió: {
      si: { es: 'Murió de vejez o por una enfermedad.', en: 'Died of old age or illness.', ca: 'Va morir de vellesa o per una malaltia.' },
      no: { es: 'No murió de vejez ni por una enfermedad.', en: 'Did not die of old age or illness.', ca: 'No va morir de vellesa ni per una malaltia.' },
    },
    exilio: {
      si: { es: 'Tuvo que marcharse al exilio.', en: 'Had to go into exile.', ca: "Va haver de marxar a l'exili." },
      no: { es: 'No tuvo que marcharse al exilio.', en: 'Did not have to go into exile.', ca: "No va haver de marxar a l'exili." },
    },
    ejecutado: {
      si: { es: 'Murió en una ejecución.', en: 'Was executed.', ca: 'Va morir en una execució.' },
      no: { es: 'No murió en una ejecución.', en: 'Was not executed.', ca: 'No va morir en una execució.' },
    },
    asesinado: {
      si: { es: 'Murió en un asesinato o en un atentado.', en: 'Was murdered or assassinated.', ca: 'Va morir en un assassinat o en un atemptat.' },
      no: { es: 'No murió en un asesinato ni en un atentado.', en: 'Was not murdered or assassinated.', ca: 'No va morir en un assassinat ni en un atemptat.' },
    },
    murió_conflicto: { si: { es: 'Murió en plena guerra, antes de que acabara.', en: 'Died in the middle of a war, before it ended.', ca: "Va morir en plena guerra, abans que s'acabés." } },
    violenta: {
      si: { es: 'Tuvo una muerte violenta.', en: 'Died a violent death.', ca: 'Va tenir una mort violenta.' },
      no: { es: 'No tuvo una muerte violenta.', en: 'Did not die a violent death.', ca: 'No va tenir una mort violenta.' },
    },
  },
  pais: {
    españa: pais('a España', 'Spain', 'a Espanya', { es: 'España no era', ca: 'Espanya no era' }),
    alemania: pais('a Alemania', 'Germany', 'a Alemanya', { es: 'Alemania no era', ca: 'Alemanya no era' }),
    uk: pais('a Gran Bretaña', 'Great Britain', 'a la Gran Bretanya', { es: 'Gran Bretaña no era', ca: 'La Gran Bretanya no era' }),
    eeuu: pais('a Estados Unidos', 'the United States', 'als Estats Units', { es: 'Estados Unidos no era', ca: 'Els Estats Units no eren' }),
    francia: pais('a Francia', 'France', 'a França', { es: 'Francia no era', ca: 'França no era' }),
    italia: pais('a Italia', 'Italy', 'a Itàlia', { es: 'Italia no era', ca: 'Itàlia no era' }),
    urss: pais('a la Unión Soviética', 'the Soviet Union', 'a la Unió Soviètica', { es: 'La Unión Soviética no era', ca: 'La Unió Soviètica no era' }),
    roma: pais('a la antigua Roma', 'ancient Rome', "a l'antiga Roma", { es: 'La antigua Roma no era', ca: "L'antiga Roma no era" }),
    grecia: pais('a la antigua Grecia', 'ancient Greece', "a l'antiga Grècia", { es: 'La antigua Grecia no era', ca: "L'antiga Grècia no era" }),
    egipto: pais('al antiguo Egipto', 'ancient Egypt', "a l'antic Egipte", { es: 'El antiguo Egipto no era', ca: "L'antic Egipte no era" }),
    india: pais('a la India', 'India', "a l'Índia", { es: 'La India no era', ca: "L'Índia no era" }),
    sudafrica: pais('a Sudáfrica', 'South Africa', 'a Sud-àfrica', { es: 'Sudáfrica no era', ca: 'Sud-àfrica no era' }),
    polonia: pais('a Polonia', 'Poland', 'a Polònia', { es: 'Polonia no era', ca: 'Polònia no era' }),
    austria: pais('a Austria', 'Austria', 'a Àustria', { es: 'Austria no era', ca: 'Àustria no era' }),
    rusia: pais('a Rusia', 'Russia', 'a Rússia', { es: 'Rusia no era', ca: 'Rússia no era' }),
  },
}

// Lo que no se puede negar sin mentir porque va dentro de lo suyo: el siglo XVIII es
// Edad Moderna, una ejecución es una muerte violenta y casi todos los exiliados
// acabaron muriendo de viejos. Lo particular de cada cual está en su `tambien`:
// Einstein acabó siendo estadounidense, Carlomagno también mandaba tropas…
const INCLUYE = {
  siglo_xviii: ['edad_moderna', 'siglo_xix'], siglo_xx: ['siglo_xix'],
  exilio: ['sobrevivió'], ejecutado: ['violenta'], asesinado: ['violenta'], murió_conflicto: ['violenta'],
}
const seNiega = (p, val) => !p.tambien?.includes(val) && !Object.values(p.atributos).some(v => INCLUYE[v]?.includes(val))

// ── MOTOR DE PISTAS DINÁMICO ──────────────────────────────────────────────────

function hashId(id) {
  let h = 0
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0
  return h
}

function shuffleSeeded(arr, seed) {
  const a = [...arr]
  let s = seed
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0
    const j = s % (i + 1)
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function generarPistas(secreto, tablero, lang = 'es') {
  const seed = hashId(secreto.id + tablero.map(p => p.id).join(''))

  // ── Pistas positivas (lo que SÍ es) ────────────────────────────────────────
  const positivas = []
  for (const [attr, val] of Object.entries(secreto.atributos)) {
    const texto = PISTAS[attr]?.[val]?.si[lang]
    if (!texto) continue
    const comparten = tablero.filter(p => p.atributos[attr] === val).length
    const eliminan  = tablero.length - comparten
    const ratio     = eliminan / tablero.length
    if (ratio >= 0.15 && ratio <= 0.9) {
      positivas.push({ attr, val, texto, ratio, negativa: false })
    }
  }
  const mezcladas = shuffleSeeded(positivas, seed)
  mezcladas.sort((a, b) => a.ratio - b.ratio)
  const usados = new Set()
  const seleccionadas = []
  for (const c of mezcladas) {
    if (!usados.has(c.attr)) { seleccionadas.push(c); usados.add(c.attr) }
    if (seleccionadas.length === 3) break
  }

  // ── Pista única (la más específica) ────────────────────────────────────────
  seleccionadas.push({ attr: 'única', texto: lang === 'ca' ? (secreto.pistaUnicaCa || secreto.pistaUnica) : lang === 'en' ? (secreto.pistaUnicaEn || secreto.pistaUnica) : secreto.pistaUnica, ratio: 1, negativa: false })

  // ── Pistas negativas (lo que NO es) ────────────────────────────────────────
  // Busca valores que existen en el tablero pero el secreto NO tiene
  const negativas = []
  const attrsUsados = new Set(seleccionadas.map(c => c.attr))
  for (const attr of Object.keys(PISTAS)) {
    const secretoVal = secreto.atributos[attr]
    // Valores distintos al secreto que aparecen en el tablero
    const valsEnTablero = [...new Set(tablero.map(p => p.atributos[attr]).filter(v => v && v !== secretoVal && seNiega(secreto, v)))]
    for (const val of valsEnTablero) {
      const texto = PISTAS[attr][val]?.no?.[lang]
      if (!texto) continue
      const afectan = tablero.filter(p => p.atributos[attr] === val).length
      const ratio   = afectan / tablero.length
      // Solo si elimina al menos 1 y no más del 85%
      if (ratio >= 0.08 && ratio <= 0.85) {
        negativas.push({ attr: `neg_${attr}_${val}`, val, texto, ratio, negativa: true })
      }
    }
  }
  // Ordenar por cuántos elimina (más útiles primero), mezclar con seed
  negativas.sort((a, b) => b.ratio - a.ratio)
  const negMezcladas = shuffleSeeded(negativas, seed + 1)
  // Añadir hasta 4 pistas negativas sin repetir atributo
  const attrsNegUsados = new Set()
  for (const c of negMezcladas) {
    const baseAttr = c.attr.replace(/^neg_/, '').split('_')[0]
    if (!attrsNegUsados.has(baseAttr) && !attrsUsados.has(baseAttr)) {
      seleccionadas.push(c)
      attrsNegUsados.add(baseAttr)
    }
    if (attrsNegUsados.size >= 4) break
  }

  return seleccionadas
}

// Los que en inglés o en catalán se llaman de otra forma
const NOMBRES = {
  en: {
    stalin: 'Joseph Stalin', napoleon: 'Napoleon Bonaparte', cesar: 'Julius Caesar', alejandro: 'Alexander the Great', lenin: 'Vladimir Lenin',
    lafayette: 'Marquis de Lafayette', cid: 'El Cid', carlomagno_qq: 'Charlemagne', alfonso_x: 'Alfonso X the Wise', leonor_aquitania: 'Eleanor of Aquitaine',
    ricardo_leon: 'Richard the Lionheart', guillermo_conq: 'William the Conqueror', juana_arco: 'Joan of Arc', tomas_aquino: 'Thomas Aquinas',
    godofredo: 'Godfrey of Bouillon', barbarroja: 'Frederick Barbarossa', pedro_cruel: 'Peter I "the Cruel"', colon: 'Christopher Columbus',
    isabel_catolica: 'Isabella I of Castile', lutero: 'Martin Luther', carlos_i: 'Charles I of Spain', felipe_ii: 'Philip II of Spain',
    isabel_inglat: 'Elizabeth I of England', magallanes: 'Ferdinand Magellan', luis_xiv: 'Louis XIV of France', ana_bolena: 'Anne Boleyn',
    hipatia: 'Hypatia of Alexandria', arquimedes: 'Archimedes', copernico: 'Nicolaus Copernicus', mendeleiev: 'Dmitri Mendeleev',
  },
  ca: {
    stalin: 'Ióssif Stalin', napoleon: 'Napoleó Bonaparte', cesar: 'Juli Cèsar', cleopatra: 'Cleòpatra VII', alejandro: 'Alexandre el Gran',
    lafayette: 'Marquès de Lafayette', carlomagno_qq: 'Carlemany', alfonso_x: 'Alfons X el Savi', leonor_aquitania: "Elionor d'Aquitània",
    ricardo_leon: 'Ricard Cor de Lleó', guillermo_conq: 'Guillem el Conqueridor', juana_arco: "Joana d'Arc", tomas_aquino: "Tomàs d'Aquino",
    godofredo: 'Godofreu de Bouillon', barbarroja: 'Frederic Barba-roja', pedro_cruel: 'Pere I "el Cruel"', colon: 'Cristòfor Colom',
    isabel_catolica: 'Isabel la Catòlica', lutero: 'Martí Luter', carlos_i: "Carles I d'Espanya", felipe_ii: 'Felip II',
    isabel_inglat: "Elisabet I d'Anglaterra", galileo: 'Galileu Galilei', magallanes: 'Ferran de Magallanes', luis_xiv: 'Lluís XIV de França',
    ana_bolena: 'Anna Bolena', hipatia: "Hipàtia d'Alexandria", arquimedes: 'Arquimedes', copernico: 'Nicolau Copèrnic', mendeleiev: 'Dmitri Mendeléiev',
  },
}
export const nombreDe = (p, lang = 'es') => NOMBRES[lang]?.[p.id] ?? p.nombre

export function montarTablero(pool, n = 12) {
  return [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(n, pool.length))
}
