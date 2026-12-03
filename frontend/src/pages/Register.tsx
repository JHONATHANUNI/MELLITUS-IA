import { StatusNotice } from '../components/StatusNotice'
import { Link } from 'react-router-dom'

export function Register() {
  return (
    <section className="card register-panel">
      <p className="eyebrow">ACCESO</p>
      <h1>Registro no disponible</h1>
      <p>La plataforma todavía no tiene cuentas de usuario ni servicios de autenticación.</p>
      <StatusNotice status="En desarrollo">
        No ingreses ni compartas datos personales aquí. El contenido educativo está disponible sin iniciar sesión.
      </StatusNotice>
      <Link to="/" className="btn primary">Volver al contenido educativo</Link>
    </section>
  )
}
