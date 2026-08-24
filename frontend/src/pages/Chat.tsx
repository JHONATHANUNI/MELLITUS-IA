import { useState } from 'react'

type Message = {
  id: number
  role: 'user' | 'bot'
  text: string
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

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!input.trim()) {
      return
    }

    const userMessage = { id: Date.now(), role: 'user' as const, text: input }
    const reply = /dieta|aliment|comida/i.test(input)
      ? 'Una dieta balanceada y el seguimiento médico ayudan a controlar la glucosa.'
      : /ejercicio|mover|actividad/i.test(input)
        ? 'La actividad física regular puede apoyar el control de la diabetes.'
        : 'Puedo ayudarte con información básica sobre alimentación, ejercicio y seguimiento.'

    setMessages((prev) => [...prev, userMessage, { id: Date.now() + 1, role: 'bot', text: reply }])
    setInput('')
  }

  return (
    <section className="card">
      <h2>Chat simple</h2>
      <p className="small">Este es un prototipo breve para la idea del proyecto.</p>

      <div className="chat-list">
        {messages.map((message) => (
          <div key={message.id} className={`message ${message.role}`}>
            {message.text}
          </div>
        ))}
      </div>

      <form className="form-grid" onSubmit={handleSubmit}>
        <textarea
          rows={3}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Escribe tu pregunta..."
        />
        <button type="submit">Enviar</button>
      </form>
    </section>
  )
}
