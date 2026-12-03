import { MapPin, ExternalLink } from 'lucide-react'
import { FaWhatsapp } from "react-icons/fa";
import styled from 'styled-components'
import './style.css'

const Contenedor = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;

  .jbp-topbar__location {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    white-space: nowrap;
    flex-shrink: 0;
  }

  .jbp-topbar__actions {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 1.5rem;
    flex-wrap: nowrap;
  }

  .jbp-topbar__link {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    white-space: nowrap;
  }

  /* Tablet */
  @media (max-width: 768px) {
    gap: 0.75rem;
    padding: 0 0.75rem;
    font-size: 0.85rem;

    .jbp-topbar__actions {
      gap: 1rem;
    }

    svg {
      width: 18px;
      height: 18px;
    }
  }

  /* Celular */
  @media (max-width: 576px) {
    flex-direction: column;
    justify-content: center;
    gap: 0.45rem;
    padding: 0.25rem 0.75rem;
    font-size: 0.8rem;

    .jbp-topbar__actions {
      width: 100%;
      justify-content: space-between;
      gap: 0.5rem;
    }
  }
`

export default function Topbar() {
  const whatsappUrl =
    'https://wa.me/51931807782?text=' +
    encodeURIComponent(
      'Hola Jacks Business Pro, me gustaría recibir información sobre sus programas y soluciones.'
    )

  return (
    <div className="jbp-topbar">
      <Contenedor>
        <div className="jbp-topbar__location">
          <MapPin size={22} className="jbp-topbar__icon" />
          <span>Oficina en Gamarra, Lima - Perú</span>
        </div>

        <div className="jbp-topbar__actions">
          <a
            href="https://site2.q10.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="jbp-topbar__link"
          >
            <ExternalLink size={22} className="jbp-topbar__icon" />
            <span>Aula Virtual (Q10)</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="jbp-topbar__link jbp-topbar__link--whatsapp"
          >
            <FaWhatsapp size={22} className="jbp-topbar__icon" />
            <span>WhatsApp +51 931 807 782</span>
          </a>
        </div>
      </Contenedor>
    </div>
  )
}