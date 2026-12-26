// La cara de cada personaje de ¿Quién es Quién?: lo que lo distingue aunque
// dos lleven el mismo peinado. El pelo, el sombrero y la ropa están en
// rostros.js. Cada línea: forma · nariz · ojos · iris · cejas · boca · edad ·
// extras (los que haga falta).
//
//   forma   oval redonda larga cuadrada ancha corazon fina
//   nariz   recta aguilena ancha larga bulbo afilada pequena
//   ojos    normal grandes entornados caidos rasgados hundidos
//   iris    marron negro azul verde gris
//   cejas   fina recta poblada arqueada caida junta
//   boca    fina llena abajo sonrisa risa (enseña los dientes) labio (inferior marcado)
//   edad    0 joven · 1 madura · 2 mayor
//   extras  papada hoyuelo lunar orejas (grandes) ojeras kohl
const C = linea => {
  const [forma, nariz, ojos, iris, cejas, boca, edad, ...extras] = linea.split(' ')
  return { forma, nariz, ojos, iris, cejas, boca, edad: Number(edad), extras }
}
const FRANCO = C('redonda aguilena normal negro arqueada fina 1 papada')
const MONTSENY = C('redonda recta normal marron fina llena 1 papada')
const PILAR = C('oval recta normal marron recta fina 0')
const WASHINGTON = C('larga larga entornados azul recta fina 1')

export const CARAS = {
  // Guerra Civil
  franco: FRANCO,
  'ibárruri': C('larga recta hundidos negro poblada fina 1'),
  lorca: C('ancha recta grandes negro poblada llena 0 lunar'),
  'azaña': C('redonda bulbo caidos marron fina abajo 2 papada'),
  jose_antonio: C('cuadrada recta normal marron recta fina 0'),
  mola: C('larga larga entornados marron recta abajo 2'),
  durruti: C('cuadrada ancha hundidos negro junta fina 0'),
  companys: C('fina larga caidos marron poblada fina 1 orejas'),
  machado: C('ancha bulbo caidos marron caida llena 2 papada'),
  queipo: C('larga recta entornados gris recta abajo 2'),
  'negrín': C('ancha ancha normal marron poblada llena 1 papada'),
  pilar: PILAR,
  federica: MONTSENY,
  kent: C('corazon recta grandes negro arqueada llena 0'),
  // Segunda Guerra Mundial
  hitler: C('oval ancha hundidos azul junta fina 1'),
  churchill: C('redonda bulbo entornados azul recta abajo 2 papada'),
  roosevelt: C('cuadrada recta normal azul arqueada risa 1 hoyuelo'),
  stalin: C('ancha ancha rasgados marron poblada fina 1'),
  mussolini: C('cuadrada recta grandes negro junta labio 1 papada'),
  rommel: C('cuadrada recta entornados azul recta fina 1 hoyuelo'),
  eisenhower: C('oval bulbo normal azul fina risa 1 orejas'),
  anne_frank: C('fina recta grandes marron arqueada sonrisa 0'),
  de_gaulle: C('larga larga caidos marron arqueada abajo 1 orejas'),
  himmler: C('redonda pequena entornados gris fina fina 0'),
  montgomery: C('fina afilada hundidos azul poblada fina 2'),
  curie_irene: C('cuadrada recta hundidos marron recta fina 1'),
  // Todas las épocas
  napoleon: C('cuadrada recta hundidos gris recta fina 0 hoyuelo'),
  robespierre: C('corazon pequena normal verde arqueada fina 0'),
  cesar: C('fina aguilena hundidos negro recta fina 2'),
  cleopatra: C('oval aguilena grandes negro arqueada llena 0 kohl'),
  alejandro: C('corazon recta grandes azul recta llena 0'),
  washington: WASHINGTON,
  marie_curie: C('ancha recta hundidos gris recta fina 1 ojeras'),
  lincoln: C('larga larga hundidos gris poblada fina 2 lunar orejas'),
  lenin: C('corazon ancha rasgados marron poblada fina 1'),
  gandhi: C('fina larga normal negro caida risa 2 orejas'),
  eleonor: C('larga recta caidos azul fina risa 1'),
  mandela: C('ancha ancha rasgados negro fina risa 2'),
  // Independencia americana
  washington_usa: WASHINGTON,
  jefferson: C('larga afilada normal gris fina fina 1'),
  franklin: C('redonda bulbo caidos gris fina sonrisa 2 papada'),
  hamilton: C('fina afilada normal azul arqueada fina 0'),
  adams_john: C('redonda recta caidos azul arqueada abajo 1 papada'),
  paine: C('fina bulbo grandes marron arqueada sonrisa 1'),
  samuel_adams: C('cuadrada ancha normal azul recta fina 1'),
  patrick_henry: C('fina aguilena hundidos azul junta abajo 1'),
  paul_revere: C('redonda recta grandes marron poblada llena 0'),
  hancock: C('oval larga normal marron arqueada fina 0'),
  benedict_arnold: C('cuadrada aguilena entornados gris junta fina 0'),
  lafayette: C('larga afilada grandes marron arqueada sonrisa 0'),
  // Franquismo
  franco_qq: FRANCO,
  carrero_blanco: C('cuadrada recta hundidos marron poblada abajo 1 ojeras'),
  grimau: C('larga recta normal marron poblada fina 0'),
  carrillo: C('redonda bulbo entornados marron caida sonrisa 2 papada'),
  montseny: MONTSENY,
  alberti: C('ancha aguilena normal verde caida sonrisa 2'),
  cela: C('larga bulbo entornados marron junta abajo 2 papada'),
  tierno_galvan: C('oval larga caidos marron fina fina 2 ojeras'),
  fraga: C('ancha ancha entornados marron poblada abajo 2 papada'),
  primo_pilar: PILAR,
  lister: C('ancha bulbo normal marron junta llena 0'),
  suarez: C('cuadrada recta normal negro recta risa 0 hoyuelo'),
  ochoa: C('larga larga normal marron poblada sonrisa 1 orejas'),
  // Edad Media
  cid: C('larga aguilena hundidos negro junta fina 1'),
  carlomagno_qq: C('cuadrada larga grandes azul poblada fina 2'),
  alfonso_x: C('oval recta normal marron arqueada llena 0'),
  leonor_aquitania: C('corazon pequena grandes verde arqueada llena 0'),
  ricardo_leon: C('cuadrada recta normal azul junta fina 0'),
  guillermo_conq: C('ancha ancha normal gris junta abajo 0'),
  juana_arco: C('corazon pequena grandes marron recta fina 0'),
  tomas_aquino: C('redonda bulbo normal marron fina sonrisa 0 papada'),
  godofredo: C('fina recta normal azul fina fina 0'),
  barbarroja: C('larga recta entornados azul poblada fina 1'),
  fibonacci: C('fina afilada normal verde arqueada sonrisa 0'),
  pedro_cruel: C('fina aguilena entornados azul junta abajo 0'),
  // Edad Moderna
  colon: C('larga aguilena normal azul recta fina 1'),
  isabel_catolica: C('redonda recta normal verde fina fina 0 papada'),
  cortes: C('oval recta entornados marron recta fina 0'),
  pizarro: C('fina aguilena hundidos negro recta fina 2'),
  lutero: C('ancha bulbo hundidos marron arqueada llena 1 papada'),
  carlos_i: C('larga aguilena caidos azul fina labio 0'),
  felipe_ii: C('oval recta caidos azul arqueada labio 0'),
  isabel_inglat: C('fina aguilena hundidos marron fina fina 1'),
  cervantes: C('fina aguilena normal marron arqueada fina 1'),
  galileo: C('ancha bulbo hundidos gris arqueada fina 2'),
  magallanes: C('ancha recta hundidos negro poblada fina 0'),
  luis_xiv: C('larga aguilena entornados marron arqueada llena 0'),
  ana_bolena: C('corazon recta normal negro fina fina 0'),
  // Ciencia
  newton: C('larga larga grandes gris recta fina 1 hoyuelo'),
  einstein: C('redonda bulbo caidos marron caida sonrisa 2 ojeras'),
  darwin: C('ancha bulbo hundidos azul poblada fina 2'),
  lovelace: C('oval recta grandes marron arqueada llena 0'),
  cajal: C('larga recta hundidos negro junta fina 1'),
  hipatia: C('oval recta grandes verde recta sonrisa 0'),
  arquimedes: C('oval recta hundidos marron arqueada fina 2'),
  lavoisier: C('oval larga normal marron fina sonrisa 0'),
  rosalind_franklin: C('oval recta normal negro poblada sonrisa 0'),
  pasteur: C('cuadrada recta hundidos gris recta abajo 1'),
  copernico: C('cuadrada larga grandes marron recta llena 0'),
  margarita_salas: C('redonda pequena normal marron fina risa 2'),
  fleming: C('cuadrada ancha entornados azul recta fina 2'),
  mendel: C('redonda recta normal azul recta sonrisa 1 papada'),
  mendeleiev: C('larga recta hundidos azul poblada fina 2'),
  levi_montalcini: C('fina afilada hundidos verde arqueada sonrisa 2'),

  // Las científicas del 11 de febrero
  hildegarda: C('oval larga normal gris fina fina 1'),
  merian: C('redonda larga grandes marron arqueada llena 1'),
  chatelet: C('corazon recta grandes negro arqueada sonrisa 0 lunar'),
  casamayor: C('oval pequena grandes negro recta sonrisa 0'),
  herschel: C('larga larga caidos azul fina sonrisa 2'),
  anning: C('cuadrada bulbo normal verde recta fina 0'),
  aleu: C('oval recta normal marron poblada llena 0'),
  meitner: C('fina afilada hundidos negro recta fina 1 ojeras'),
  noether: C('ancha bulbo normal marron recta sonrisa 1 papada'),
  ruiz_robles: C('redonda recta normal marron arqueada sonrisa 1'),
  hopper: C('fina larga normal gris fina fina 2'),
  wu: C('corazon pequena rasgados negro fina sonrisa 0'),
  lamarr: C('corazon pequena grandes verde arqueada llena 0'),
  johnson: C('oval ancha normal negro fina sonrisa 1'),
  rubin: C('redonda bulbo normal azul recta risa 2'),
  goodall: C('larga recta normal azul fina sonrisa 1'),
  maathai: C('ancha ancha normal negro fina risa 1 hoyuelo'),
}
