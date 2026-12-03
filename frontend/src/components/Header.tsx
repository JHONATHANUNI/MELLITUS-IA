import { NavLink } from 'react-router-dom'
import { useState } from 'react'

export function Header() {
  const [open, setOpen] = useState(false)
  const closeMenu = () => setOpen(false)

  return (
    <header className="topbar" role="banner">
      <div className="brand-wrap">
        <NavLink to="/" className="brand">
          Diabetes Educa
        </NavLink>
      </div>

      <button
        aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={open}
        aria-controls="main-navigation"
        onClick={() => setOpen((v) => !v)}
        type="button"
        className="nav-toggle"
      >
        <span aria-hidden="true">{open ? '×' : '☰'}</span>
      </button>

      <nav id="main-navigation" className={`nav ${open ? 'open' : ''}`} aria-label="Navegación principal">
        <NavLink to="/" end onClick={closeMenu}>
          Inicio
        </NavLink>
        <NavLink to="/diabetes" onClick={closeMenu}>Diabetes tipo 2</NavLink>
        <NavLink to="/tratamientos" onClick={closeMenu}>Tratamientos</NavLink>
        <NavLink to="/alimentacion" onClick={closeMenu}>Alimentación</NavLink>
        <NavLink to="/actividad" onClick={closeMenu}>Actividad física</NavLink>
        <NavLink to="/prevencion" onClick={closeMenu}>Prevención</NavLink>
        <NavLink to="/faq" onClick={closeMenu}>FAQ</NavLink>
        <NavLink to="/chat" className="chat-link" onClick={closeMenu}>
          Hablar con el asistente
        </NavLink>
      </nav>
    </header>
  )
}
