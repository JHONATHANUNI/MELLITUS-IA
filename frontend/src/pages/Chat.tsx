import { useRef, useState } from 'react'
import { StatusNotice } from '../components/StatusNotice'

type Message = {
  id: number
  role: 'user' | 'bot'
  text: string
}

const suggestedQuestions = [
  '¿Qué es la glucosa?',
  '¿Qué temas puedo conversar con mi equipo de salud?',
  '¿La actividad física reemplaza otros cuidados?',
]

function getLocalReply(question: string) {
  if (/dieta|aliment|comida|nutric/i.test(question)) {
    return 'La alimentación puede abordarse de distintas maneras. Las necesidades personales deben conversarse con un profesional de salud.'
  }

  if (/ejercicio|mover|actividad física|actividad fisica/i.test(question)) {
    return 'El movimiento puede formar parte del cuidado integral. La actividad adecuada depende de cada persona; consulta al equipo de salud si tienes dudas antes de hacer cambios.'
  }

  if (/glucosa/i.test(question)) {
    return 'La glucosa es un tipo de azúcar que circula en la sangre y el organismo utiliza como fuente de energía. Esta respuesta es general y no evalúa una situación personal.'
  }

  return 'Este prototipo solo reconoce algunas palabras clave y no consulta fuentes. Para información ajustada a tu situación, conversa con tu equipo de salud.'
}

export function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'bot',
      text: 'Hola, ¿quieres información sobre alimentación o ejercicios?',
    },
  ])
  const [input, setInput] = useState('')
  const [feedback, setFeedback] = useState('')
  const nextId = useRef(2)

  const submitQuestion = (question: string) => {
    const text = question.trim()
    if (!text) {
      setFeedback('Escribe una pregunta antes de enviarla.')
      return
    }

    setMessages((previous) => [
      ...previous,
      { id: nextId.current++, role: 'user', text },
      { id: nextId.current++, role: 'bot', text: getLocalReply(text) },
    ])
    setInput('')
    setFeedback('')
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    submitQuestion(input)
  }

  return (
    <section className="card chat-panel">
      <h1>Asistente educativo</h1>
      <StatusNotice status="Prototipo">
        Respuestas locales por palabras clave. No usa IA, RAG ni fuentes conectadas; no ofrece diagnóstico ni tratamiento.
      </StatusNotice>

      <div className="suggested-questions" aria-label="Preguntas sugeridas">
        <p className="small">Prueba una pregunta general:</p>
        {suggestedQuestions.map((question) => (
          <button key={question} type="button" className="suggestion-button" onClick={() => submitQuestion(question)}>
            {question}
          </button>
        ))}
      </div>

      <div className="chat-list" role="log" aria-live="polite" aria-relevant="additions text" aria-label="Conversación">
        {messages.map((message) => (
          <div key={message.id} className={`message ${message.role}`}>
            <span className="message-author">{message.role === 'user' ? 'Tú' : 'Respuesta local'}</span>
            {message.text}
          </div>
        ))}
      </div>

      <form className="form-grid" onSubmit={handleSubmit}>
        <label htmlFor="chat-question">Tu pregunta</label>
        <textarea
          id="chat-question"
          rows={3}
          maxLength={500}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Escribe una pregunta general..."
        />
        <div className="chat-form-footer">
          <span className="small" aria-live="polite">{feedback || `${input.length}/500 caracteres`}</span>
          <button type="submit" className="btn primary">Enviar pregunta</button>
        </div>
      </form>
    </section>
  )
}
