// Guías de estudio (/info/estudiar/…) que contaban lo mismo que la página de su
// tema. Desde dic-2026 llevan a esa página: entre las 128 (con el hub, en dos
// idiomas) recibieron 11 visitas en cuatro semanas y competían con la buena. Lo
// que tenían de más (dudas, fechas) está en temaGuias.js; siete no tenían página
// de tema y la estrenaron entonces (temaBasicos.js).
//
// vercel.json tiene la misma lista para Google y para enlaces de fuera; aquí se
// usa para los enlaces de dentro. guiasUnidas.test.js vigila que coincidan.
const HISTORIA = {
  'antigua-roma': 'roma', 'guerra-civil': 'gce', 'independencia-americana': 'usa', 'segunda-guerra-mundial': 'wwii', hitos: 'primaria',
  antigua: 'antigua', prehistoria: 'prehistoria', 'edad-media': 'edad-media', 'edad-moderna': 'edad-moderna', franquismo: 'franquismo',
  'revolucion-francesa': 'revolucion-francesa', 'revolucion-industrial': 'revolucion-industrial',
  'primera-guerra-mundial': 'primera-guerra-mundial', 'guerra-fria': 'guerra-fria',
}
const POR_MATERIA = {
  matematicas: ['fracciones', 'algebra', 'estadistica', 'geometria', 'enteros-racionales'],
  quimica: ['tabla-periodica', 'estados-materia', 'mezclas-separacion', 'acidos-bases', 'atomos-moleculas'],
  biologia: ['celula', 'cuerpo-humano', 'seres-vivos', 'ecosistemas', 'genetica', 'nutricion', 'evolucion'],
  geologia: ['rocas-minerales', 'placas-tectonicas', 'sistema-solar'],
  fisica: ['fuerzas', 'energia', 'electricidad', 'ondas-luz'],
}

export const GUIAS_UNIDAS = {
  ...Object.fromEntries(Object.entries(POR_MATERIA).flatMap(([m, temas]) => temas.map(t => [t, `/estudiar/${m}/${t}`]))),
  ...Object.fromEntries(['europa', 'america', 'asia', 'africa', 'oceania', 'espana', 'eeuu'].map(r => [`geografia-${r}`, `/estudiar/geografia/${r}`])),
  ...Object.fromEntries(Object.entries(HISTORIA).map(([g, t]) => [`historia-${g}`, `/estudiar/historia/${t}`])),
  espanol: '/estudiar/idiomas/espanol',
  'espanol-gramatica-sustantivos': '/estudiar/idiomas/espanol/gramatica/sustantivos',
  'espanol-gramatica-verbos': '/estudiar/idiomas/espanol/gramatica/verbos',
  'espanol-gramatica-sintaxis': '/estudiar/idiomas/espanol/gramatica/sintaxis',
  'espanol-ortografia-acentuacion': '/estudiar/idiomas/espanol/ortografia/acentuacion',
  'espanol-ortografia-bv': '/estudiar/idiomas/espanol/ortografia/b-y-v',
  'complemento-directo': '/estudiar/idiomas/espanol/gramatica/complemento-directo-indirecto',
  'complemento-indirecto': '/estudiar/idiomas/espanol/gramatica/complemento-directo-indirecto',
  'matematicas-sumas-restas': '/estudiar/matematicas/sumas-restas',
  'matematicas-multiplicacion': '/estudiar/matematicas/multiplicaciones',
  'matematicas-division': '/estudiar/matematicas/divisiones',
  'finanzas-personales': '/estudiar/economia/finanzas-personales',
  ingles: '/estudiar/idiomas/ingles',
  ...Object.fromEntries(['present-simple', 'past-simple', 'present-perfect', 'passive', 'articles'].map(t => [`ingles-grammar-${t}`, `/estudiar/idiomas/ingles/grammar/${t}`])),
}

// El hub de guías: todo el temario, tema a tema, está en /temario
export const HUB_GUIAS = '/temario'

// La página de lengua española no se enseña en inglés; en ese idioma, el índice
export const destinoGuia = (slug, lang = 'es') => (lang === 'en' && slug === 'espanol' ? '/estudiar/idiomas' : GUIAS_UNIDAS[slug])
