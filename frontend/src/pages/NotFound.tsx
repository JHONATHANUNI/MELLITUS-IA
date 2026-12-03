import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <section className="card">
      <h1>Página no encontrada</h1>
      <p>La dirección solicitada no corresponde a una sección disponible.</p>
      <Link to="/" className="btn primary">
        Volver al inicio
      </Link>
    </section>
  )
}