// La materia que cada página declara a los buscadores (`about` en el JSON-LD),
// en el idioma de la página. Casi todas la pasan escrita en castellano, también
// en /en y /ca; lo que no esté en la lista (un tema ya traducido) sale tal cual.
const MATERIAS = [
  { es: 'Matemáticas', en: 'Mathematics', ca: 'Matemàtiques' },
  { es: 'Química', en: 'Chemistry', ca: 'Química' },
  { es: 'Física', en: 'Physics', ca: 'Física' },
  { es: 'Biología', en: 'Biology', ca: 'Biologia' },
  { es: 'Geología', en: 'Geology', ca: 'Geologia' },
  { es: 'Ciencias', en: 'Science', ca: 'Ciències' },
  { es: 'Geografía', en: 'Geography', ca: 'Geografia' },
  { es: 'Historia', en: 'History', ca: 'Història' },
  { es: 'Historia del Arte', en: 'Art History', ca: 'Història de l’Art' },
  { es: 'Filosofía', en: 'Philosophy', ca: 'Filosofia' },
  { es: 'Economía', en: 'Economics', ca: 'Economia' },
  { es: 'Música', en: 'Music', ca: 'Música' },
  { es: 'Vida Práctica', en: 'Life Skills', ca: 'Vida Pràctica' },
  { es: 'Inglés', en: 'English language', ca: 'Anglès', otros: ['English'] },
  { es: 'Lengua Española', en: 'Spanish language', ca: 'Llengua castellana', otros: ['Lengua', 'Lengua castellana', 'Lengua Castellana y Literatura'] },
]

export function materiaEnIdioma(nombre, lang = 'es') {
  const m = MATERIAS.find(x => x.es === nombre || x.en === nombre || x.otros?.includes(nombre))
  if (!m) return nombre
  // En castellano se respeta cómo la llama cada página («Lengua castellana»).
  return lang === 'es' && m.en !== nombre && nombre !== 'English' ? nombre : m[lang] ?? m.es
}
