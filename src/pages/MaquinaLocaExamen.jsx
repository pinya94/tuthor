import MechanicExam from '../components/MechanicExam'
import PreguntaMaquina from '../components/maquinaLoca/PreguntaMaquina'
import { genRound, esCorrecta, schemaQuestion } from '../lib/maquinaLoca'

// Examen con la mecánica de La Máquina Loca: las mismas órdenes, sin cuenta
// atrás. También es el que se lanza en directo con la clase (retosExamenes):
// la pizarra enseña la orden y cada móvil, la máquina.
const LEVELS = [
  { key: 'primaria', emoji: '💚', difficulty: 'facil',
    label: { es: 'Fácil', en: 'Easy', ca: 'Fàcil' },
    hint: { es: 'Colores, formas y números', en: 'Colours, shapes and numbers', ca: 'Colors, formes i números' } },
  { key: 'eso', emoji: '💛', difficulty: 'medio',
    label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
    hint: { es: 'Preposiciones de lugar y pasos seguidos', en: 'Prepositions of place and steps in order', ca: 'Preposicions de lloc i passos seguits' } },
  { key: 'avanzado', emoji: '🔴', difficulty: 'dificil',
    label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
    hint: { es: 'Condiciones con if y negativas', en: 'If conditions and negatives', ca: 'Condicions amb if i negatives' } },
]

export default function MaquinaLocaExamen() {
  return (
    <MechanicExam
      gameId="maquina-loca-test"
      emoji="🤖"
      badge={{ es: 'Examen · Inglés', en: 'Exam · English', ca: 'Examen · Anglès' }}
      title={{ es: 'Instrucciones en inglés', en: 'Following instructions', ca: 'Instruccions en anglès' }}
      sub={{ es: 'Lee la orden y hazla en la máquina', en: 'Read the order and do it on the machine', ca: 'Llegeix l’ordre i fes-la a la màquina' }}
      metaTitle={{ es: 'Examen de instrucciones en inglés: imperativo y preposiciones de lugar (La Máquina Loca)', en: 'Following instructions in English: imperatives and prepositions of place (The Crazy Machine)', ca: 'Examen d’instruccions en anglès: imperatiu i preposicions de lloc (La Màquina Boja)' }}
      metaDesc={{ es: 'Examen de instrucciones en inglés: 10 órdenes que cumplir en una máquina. Colores, formas, preposiciones de lugar (under, next to), then e if. Para jugar en directo con la clase.', en: 'Instructions exam in English: 10 orders to carry out on a machine. Colours, shapes, prepositions of place (under, next to), then and if. Can be played live with the class.', ca: 'Examen d’instruccions en anglès: 10 ordres per complir en una màquina. Colors, formes, preposicions de lloc (under, next to), then i if. Per jugar en directe amb la classe.' }}
      metaPath="/examen/maquina-loca-test"
      subjectSchema="Inglés"
      backGamePath="/juegos/maquina-loca"
      playLabel={{ es: 'Modo arcade', en: 'Arcade mode', ca: 'Mode arcade' }}
      levels={LEVELS}
      genRound={genRound}
      isCorrect={esCorrecta}
      schemaQuestion={schemaQuestion}
      renderQuestion={({ round, phase, onAnswer, qIndex }) => <PreguntaMaquina key={qIndex} ronda={round} revelado={phase === 'result'} onResponder={onAnswer} />}
    />
  )
}
