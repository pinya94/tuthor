// Los créditos de las fotos se guardan en castellano, tal como se verificaron:
// aquí salen en el idioma de quien juega. Nombres propios y licencias, igual.
const FRASES = [
  ['Guardia Costera de EE. UU.', 'U.S. Coast Guard', 'Guàrdia Costanera dels EUA'],
  ['Archivos Nacionales de EE. UU. (NARA)', 'U.S. National Archives (NARA)', 'Arxius Nacionals dels EUA (NARA)'],
  ['Fotógrafo del Ejército de EE. UU.', 'U.S. Army photographer', 'Fotògraf de l’Exèrcit dels EUA'],
  ['Marina de EE. UU.', 'U.S. Navy', 'Marina dels EUA'],
  ['Rotonda del Capitolio de EE. UU.', 'U.S. Capitol Rotunda', 'Rotonda del Capitoli dels EUA'],
  ['Archivo Howard Carter', 'Howard Carter Archive', 'Arxiu Howard Carter'],
  ['Fotografía del fotógrafo (usuario Prof saxx)', 'Photograph by the user Prof saxx', 'Fotografia de l’usuari Prof saxx'],
  ['Fotografía de Myrabella', 'Photograph by Myrabella', 'Fotografia de Myrabella'],
  ['Fotografía de 1877', 'Photograph from 1877', 'Fotografia de 1877'],
  ['obra de más de 145 años, marca Public Domain Mark 1.0 en Wikimedia Commons', 'work over 145 years old, Public Domain Mark 1.0 on Wikimedia Commons', 'obra de més de 145 anys, marca Public Domain Mark 1.0 a Wikimedia Commons'],
  ['fotógrafo fallecido en 1914, obra publicada antes de 1931', 'photographer died in 1914, work published before 1931', 'fotògraf mort el 1914, obra publicada abans del 1931'],
  ['publicada en dominio público en Wikimedia Commons', 'released into the public domain on Wikimedia Commons', 'publicada en domini públic a Wikimedia Commons'],
  ['dominio público', 'public domain', 'domini públic'],
  ['Hermanos Limbourg', 'Limbourg brothers', 'Germans Limbourg'],
  ['Museo Condé', 'Musée Condé', 'Museu Condé'],
  ['Palacio Real de Madrid', 'Royal Palace of Madrid', 'Palau Reial de Madrid'],
  ['Atribuida a', 'Attributed to', 'Atribuïda a'],
  ['Escultor romano', 'Roman sculptor', 'Escultor romà'],
  ['(King of Hearts, edición)', '(edited by King of Hearts)', '(King of Hearts, edició)'],
  ['(retoque: Locutus Borg)', '(retouched by Locutus Borg)', '(retoc: Locutus Borg)'],
  ['hacia ', 'c. ', 'c. '], [' a. C.', ' BC', ' aC'], [' d. C.', ' AD', ' dC'],
]
export const creditoEn = (texto, lang) => (lang === 'es' ? texto
  : FRASES.reduce((t, [es, en, ca]) => t.split(es).join(lang === 'ca' ? ca : en), texto))
