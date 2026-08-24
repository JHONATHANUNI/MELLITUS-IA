export function ChatPreview() {
  return (
    <div className="chat-preview" role="region" aria-label="Vista previa del chat">
      <div className="chat-bubble bot">Hola, ¿qué quieres aprender hoy?</div>
      <div className="chat-bubble user">¿Qué es la Diabetes Tipo 2?</div>
      <div className="chat-bubble bot">Puedo ayudarte con información educativa general sobre la enfermedad.</div>
    </div>
  )
}
