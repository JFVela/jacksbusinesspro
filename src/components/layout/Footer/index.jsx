import { Link } from 'react-router-dom'
import { BookOpen, Lock } from 'lucide-react'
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

export default function Footer({ onOpenLegal, onOpenReclamaciones }) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="jbp-footer">
      <Contenedor>
        <GridColumnas>
          {/* Columna 1: Identidad de empresa */}
          <div>
            <h2 className="jbp-footer__brand">JACKS BUSINESS PRO</h2>
            <ul className="jbp-footer__info-list">
              <li>Jacks Business Pro E.I.R.L.</li>
              <li>RUC: 20XXXXXXXXX (Pendiente de validación)</li>
              <li>DIGIMODA 360 ACADEMY</li>
              <li>Distribuidor autorizado Audaces en Perú</li>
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
                <button
                  type="button"
                  className="jbp-footer__link"
                  onClick={() => onOpenLegal?.('privacidad')}
                >
                  Políticas de privacidad
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="jbp-footer__link"
                  onClick={() => onOpenLegal?.('terminos')}
                >
                  Términos y condiciones
                </button>
              </li>
            </ul>

            <button
              type="button"
              className="jbp-footer__reclamaciones-btn"
              onClick={() => onOpenReclamaciones?.()}
            >
              <BookOpen size={17} strokeWidth={1.8} />
              <span>Libro de Reclamaciones</span>
            </button>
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
                {/* Facebook */}
                <a
                  href="#facebook"
                  className="jbp-footer__social-link"
                  aria-label="Facebook"
                  title="Facebook"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="#instagram"
                  className="jbp-footer__social-link"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>

                {/* TikTok */}
                <a
                  href="#tiktok"
                  className="jbp-footer__social-link"
                  aria-label="TikTok"
                  title="TikTok"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                  </svg>
                </a>
              </div>
            </div>
          </BarraInferior>
        </Contenedor>
      </div>
    </footer>
  )
}