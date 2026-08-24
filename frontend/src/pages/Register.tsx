export function Register() {
  return (
    <section className="card">
      <h2>Crear cuenta</h2>
      <form className="form-grid">
        <input type="text" placeholder="Nombre" />
        <input type="email" placeholder="Correo" />
        <input type="password" placeholder="Contraseña" />
        <button type="submit">Registrarme</button>
      </form>
    </section>
  )
}
