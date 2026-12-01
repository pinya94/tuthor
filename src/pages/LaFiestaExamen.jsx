import MechanicExam from '../components/MechanicExam'
import PreguntaFiesta from '../components/laFiesta/PreguntaFiesta'
import { genRound, esCorrecta, schemaQuestion } from '../lib/laFiesta'

// Examen con la mecánica de La Fiesta: las mismas rondas, sin cuenta atrás.
const LEVELS = [
  { key: 'primaria', emoji: '💚', difficulty: 'facil',
    label: { es: 'Fácil', en: 'Easy', ca: 'Fàcil' },
    hint: { es: 'Doble, triple y mitad; directa o inversa', en: 'Double, triple and half; direct or inverse', ca: 'Doble, triple i meitat; directa o inversa' } },
  { key: 'eso', emoji: '💛', difficulty: 'medio',
    label: { es: 'Medio', en: 'Medium', ca: 'Mitjà' },
    hint: { es: 'Regla de tres directa e inversa', en: 'Direct and inverse proportion problems', ca: 'Regla de tres directa i inversa' } },
  { key: 'avanzado', emoji: '🔴', difficulty: 'dificil',
    label: { es: 'Difícil', en: 'Hard', ca: 'Difícil' },
    hint: { es: 'Tablas inversas y repartos proporcionales', en: 'Inverse tables and proportional sharing', ca: 'Taules inverses i repartiments proporcionals' } },
]

export default function LaFiestaExamen() {
  return (
    <MechanicExam
      gameId="la-fiesta-test"
      emoji="🎉"
      badge={{ es: 'Examen · Proporcionalidad', en: 'Exam · Proportion', ca: 'Examen · Proporcionalitat' }}
      title={{ es: 'Proporcionalidad directa e inversa', en: 'Direct and Inverse Proportion', ca: 'Proporcionalitat directa i inversa' }}
      sub={{ es: 'Recetas, compras, tablas y repartos', en: 'Recipes, shopping, tables and sharing', ca: 'Receptes, compres, taules i repartiments' }}
      metaTitle={{ es: 'Examen de proporcionalidad directa e inversa', en: 'Direct and inverse proportion exam', ca: 'Examen de proporcionalitat directa i inversa' }}
      metaDesc={{ es: 'Examen de proporcionalidad directa e inversa con problemas de la vida real: recetas, compras, tablas de proporcionalidad, regla de tres inversa y repartos proporcionales. 10 preguntas en tres niveles, con la solución explicada.', en: 'Direct and inverse proportion exam with real-life problems: recipes, shopping, proportion tables, inverse proportion and proportional sharing. 10 questions on three levels, with worked answers.', ca: 'Examen de proporcionalitat directa i inversa amb problemes de la vida real: receptes, compres, taules de proporcionalitat, regla de tres inversa i repartiments proporcionals. 10 preguntes en tres nivells, amb la solució explicada.' }}
      metaPath="/examen/la-fiesta-test"
      subjectSchema="Matemáticas"
      backGamePath="/juegos/la-fiesta"
      playLabel={{ es: 'Modo arcade (120s)', en: 'Arcade mode (120s)', ca: 'Mode arcade (120s)' }}
      levels={LEVELS}
      genRound={genRound}
      isCorrect={esCorrecta}
      schemaQuestion={schemaQuestion}
      renderQuestion={({ round, phase, answer, onAnswer, qIndex }) => <PreguntaFiesta key={qIndex} ronda={round} revelado={phase === 'result'} elegida={answer} onResponder={onAnswer} />}
    />
  )
}
