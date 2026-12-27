import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { HelmetProvider } from 'react-helmet-async'
import QuizSchema from '../../components/QuizSchema'

const schema = props => {
  const context = {}
  const html = renderToStaticMarkup(<HelmetProvider context={context}><QuizSchema name="Examen" path="/examen/x" {...props} /></HelmetProvider>)
  return JSON.parse((html + (context.helmet?.script?.toString() ?? '')).match(/<script[^>]*>(.*?)<\/script>/s)[1])
}
const p = (question, correctAnswer) => ({ question, correctAnswer, wrongAnswers: ['a', 'b', 'c'] })

describe('Datos para Google de un examen', () => {
  it('una pregunta que sale en dos niveles se publica y se cuenta una vez', () => {
    const s = schema({ questions: [p('¿Capital de Francia?', 'París'), p('¿Capital de Italia?', 'Roma'), p('¿Capital de Francia?', 'París')] })
    expect(s.hasPart.map(q => q.name)).toEqual(['¿Capital de Francia?', '¿Capital de Italia?'])
    expect(s.numberOfQuestions).toBe(2)
  })
  it('mismo enunciado con otra respuesta son dos preguntas', () => {
    expect(schema({ questions: [p('¿Cuál está bien escrita?', 'gigante'), p('¿Cuál está bien escrita?', 'jirafa')] }).numberOfQuestions).toBe(2)
  })
  it('sin preguntas no se inventa ninguna', () => {
    const s = schema({})
    expect(s.hasPart).toBeUndefined()
    expect(s.numberOfQuestions).toBeUndefined()
  })
})
