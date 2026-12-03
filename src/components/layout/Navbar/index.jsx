import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import logoJbp from '../../../assets/images/Jack-logo-inicio.webp'
import './style.css'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky-top">
      <nav className="navbar navbar-expand-lg jbp-navbar" aria-label="Navegación principal">
        <div className="container">
          <Link to="/" className="jbp-navbar__brand" onClick={closeMenu}>
            <img
              src={logoJbp}
              alt="Jacks Business Pro - DIGIMODA 360"
              className="jbp-navbar__logo"
              width="143"
              height="48"
              decoding="async"
              fetchPriority="high"
            />
          </Link>
          <button
            type="button"
            className="jbp-navbar__toggler d-lg-none"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="jbpMainNav"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Menú colapsable (se mantiene igual) */}
          <div
            id="jbpMainNav"
            className={`collapse navbar-collapse jbp-navbar__collapse ${menuOpen ? 'show' : ''
              }`}
          >
            <ul className="navbar-nav mx-auto jbp-navbar__nav">
              <li className="nav-item">
                <NavLink
                  to="/"
                  end
                  className="nav-link jbp-navbar__link"
                  onClick={closeMenu}
                >
                  Inicio
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/nosotros"
                  className="nav-link jbp-navbar__link"
                  onClick={closeMenu}
                >
                  Nosotros
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/academia"
                  className="nav-link jbp-navbar__link"
                  onClick={closeMenu}
                >
                  DIGIMODA 360 ACADEMY
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/audaces"
                  className="nav-link jbp-navbar__link"
                  onClick={closeMenu}
                >
                  Soluciones Audaces
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/contacto"
                  className="nav-link jbp-navbar__link"
                  onClick={closeMenu}
                >
                  Contacto
                </NavLink>
              </li>
            </ul>

            <div className="jbp-navbar__actions">
              <a
                href="https://DIGIMODA360.q10.com/Preinscripcion"
                target="_blank"
                rel="noopener noreferrer"
                className="jbp-navbar__btn-preinscribir"
                onClick={closeMenu}
              >
                Preinscribirme
              </a>

              <Link
                to="/contacto"
                className="jbp-navbar__btn-demo"
                onClick={closeMenu}
              >
                Solicitar demostración
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}