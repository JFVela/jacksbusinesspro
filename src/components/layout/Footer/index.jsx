import { Link } from 'react-router-dom'
import { BookOpen } from 'lucide-react'
import styled from 'styled-components'
import './style.css'

const Contenedor = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
`

const GridColumnas = styled.div`
  display: grid;
  grid-template-columns: 1.35fr 1fr 1fr;
  gap: 3rem;
  padding: 3.5rem 0 3rem;
  align-items: start;

  /* Tablet: mantiene las 3 columnas equilibradas sin romper textos */
  @media (max-width: 991.98px) {
    grid-template-columns: 1.2fr 1fr 1fr;
    gap: 1.75rem;
    padding: 2.75rem 0 2.25rem;
  }

  /* Celular: apila en 1 sola columna limpia y uniforme */
  @media (max-width: 767.98px) {
    grid-template-columns: 1fr;
    gap: 2.25rem;
    padding: 2.5rem 0 2rem;
  }
`

const BarraInferior = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.15rem 0;

  .jbp-footer__bottom-right {
    display: flex;
    align-items: center;
    gap: 1.25rem;
  }

  .jbp-footer__socials {
    display: flex;
    align-items: center;
    gap: 0.9rem;
  }

  @media (max-width: 767.98px) {
    flex-direction: column-reverse;
    align-items: flex-start;
    gap: 0.9rem;
    padding: 1.25rem 0;

    .jbp-footer__bottom-right {
      width: 100%;
      justify-content: space-between;
    }
  }
`

const REDES_SOCIALES = [
  {
    nombre: 'Facebook',
    usuario: '@digimoda360',
    url: 'https://www.facebook.com/digimoda360',
    svg: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.5H7.5v3.2h2.7V22h3.3z" />
      </svg>
    ),
  },
  {
    nombre: 'Instagram',
    usuario: '@digimoda_360',
    url: 'https://www.instagram.com/digimoda_360',
    svg: (
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    nombre: 'TikTok',
    usuario: '@digimoda360',
    url: 'https://www.tiktok.com/@digimoda360',
    svg: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9.1a7.3 7.3 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6z" />
      </svg>
    ),
  },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="jbp-footer">
      <Contenedor>
        <GridColumnas>
          {/* Columna 1: Identidad y ubicación de la empresa */}
          <div>
            <h2 className="jbp-footer__brand">JACKS BUSINESS PRO</h2>
            <ul className="jbp-footer__info-list">
              <li>Jacks Business Pro E.I.R.L.</li>
              <li>RUC: 20613726692</li>
              <li>DIGIMODA 360 ACADEMY</li>
              <li>Distribuidor autorizado Audaces en Perú</li>
              <li>Jr. América 625, Int. 1410 – Golden Plaza, Gamarra</li>
            </ul>
          </div>

          {/* Columna 2: Enlaces rápidos */}
          <div>
            <h3 className="jbp-footer__title">Enlaces rápidos</h3>
            <ul className="jbp-footer__links">
              <li>
                <Link to="/nosotros" className="jbp-footer__link">
                  Nosotros
                </Link>
              </li>
              <li>
                <Link to="/academia" className="jbp-footer__link">
                  Programas
                </Link>
              </li>
              <li>
                <Link to="/audaces" className="jbp-footer__link">
                  Soluciones Audaces
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="jbp-footer__link">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 3: Legal y Libro de Reclamaciones */}
          <div>
            <h3 className="jbp-footer__title">Legal</h3>
            <ul className="jbp-footer__links">
              <li>
                <Link to="/politicas-de-privacidad" className="jbp-footer__link">
                  Políticas de privacidad
                </Link>
              </li>
              <li>
                <Link to="/terminos-y-condiciones" className="jbp-footer__link">
                  Términos y condiciones
                </Link>
              </li>
            </ul>

            <Link
              to="/libro-de-reclamaciones"
              className="jbp-footer__reclamaciones-btn"
            >
              <BookOpen size={17} strokeWidth={1.8} />
              <span>Libro de Reclamaciones</span>
            </Link>
          </div>
        </GridColumnas>
      </Contenedor>

      {/* Franja inferior separada por línea sutil */}
      <div className="jbp-footer__divider">
        <Contenedor>
          <BarraInferior>
            <p className="jbp-footer__copyright">
              © {currentYear} Jacks Business Pro E.I.R.L. Todos los derechos
              reservados.
            </p>

            <div className="jbp-footer__bottom-right">
              <div className="jbp-footer__socials" aria-label="Redes sociales">
                {REDES_SOCIALES.map((red) => (
                  <a
                    key={red.nombre}
                    href={red.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="jbp-footer__social-link"
                    aria-label={`${red.nombre} (${red.usuario})`}
                    title={`${red.nombre} - ${red.usuario}`}
                  >
                    {red.svg}
                  </a>
                ))}
              </div>
            </div>
          </BarraInferior>
        </Contenedor>
      </div>
    </footer>
  )
}