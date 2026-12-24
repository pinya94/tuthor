// El H1 de cada portada de materia. Antes decían «Elige un tema» o «Elige qué
// practicar»: ni el buscador ni quien entra de fuera sabía de qué materia era.
import { useLang } from '../context/LangContext'

const TITULOS = {
  matematicas: { es: 'Matemáticas: temas, ejercicios y juegos', en: 'Maths: topics, practice and games', ca: 'Matemàtiques: temes, exercicis i jocs' },
  historia: { es: 'Historia: temas, resúmenes y juegos', en: 'History: topics, summaries and games', ca: 'Història: temes, resums i jocs' },
  geografia: { es: 'Geografía: mapas, temas y juegos', en: 'Geography: maps, topics and games', ca: 'Geografia: mapes, temes i jocs' },
  economia: { es: 'Economía: temas, exámenes y juegos', en: 'Economics: topics, quizzes and games', ca: 'Economia: temes, exàmens i jocs' },
  musica: { es: 'Música: temas, exámenes y juegos', en: 'Music: topics, quizzes and games', ca: 'Música: temes, exàmens i jocs' },
  arte: { es: 'Historia del Arte: temas, exámenes y juegos', en: 'Art History: topics, quizzes and games', ca: 'Història de l’Art: temes, exàmens i jocs' },
  filosofia: { es: 'Filosofía: temas, exámenes y juegos', en: 'Philosophy: topics, quizzes and games', ca: 'Filosofia: temes, exàmens i jocs' },
  idiomas: { es: 'Idiomas: español e inglés', en: 'Languages: Spanish and English', ca: 'Idiomes: castellà i anglès' },
}

export default function TituloHub({ id }) {
  const { tr } = useLang()
  return <h1 className="text-2xl sm:text-3xl font-black text-white">{tr(TITULOS[id])}</h1>
}
