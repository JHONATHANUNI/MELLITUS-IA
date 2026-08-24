import { NavLink } from 'react-router-dom'
import { useState } from 'react'

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="topbar" role="banner">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <NavLink to="/" className="brand">
          Diabetes Educa
        </NavLink>
      </div>

      <button
        aria-label="Abrir menú"
        aria-expanded={open}
        aria-controls="main-navigation"
        onClick={() => setOpen((v) => !v)}
        style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '0.5rem', display: 'none' }}
        className="nav-toggle"
      >
        ☰
      </button>

      <nav id="main-navigation" className={`nav ${open ? 'open' : ''}`} role="navigation">
        <NavLink to="/" end>
          Inicio
        </NavLink>
        <NavLink to="/diabetes">Diabetes tipo 2</NavLink>
        <NavLink to="/tratamientos">Tratamientos</NavLink>
        <NavLink to="/alimentacion">Alimentación</NavLink>
        <NavLink to="/actividad">Actividad física</NavLink>
        <NavLink to="/prevencion">Prevención</NavLink>
        <NavLink to="/faq">FAQ</NavLink>
        <NavLink to="/chat" className="chat-link">
          Hablar con el asistente
        </NavLink>
      </nav>
    </header>
  )
}
