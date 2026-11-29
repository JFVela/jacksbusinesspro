import styled from 'styled-components'
import { ArrowRight } from 'lucide-react'
import { LazyLoadImage } from 'react-lazy-load-image-component'
import { BtnPrimary } from '@/components/ui/StyledElements'
import audacesImg from '@/assets/images/Audaces-fondo-uno.webp'
import logoAudaces from '@/assets/images/Audaces-logo.webp'

const CardWrapper = styled.article`
  position: relative;
  overflow: hidden;
  height: 100%;
  min-height: 360px;
  border-radius: var(--radius-lg);
  padding: 2.25rem;
  background: linear-gradient(135deg, #0d2137 0%, #14365d 65%, #1b497a 100%);
  border: 1px solid var(--borde-sobre-azul);
  color: var(--text-sobre-azul-cuerpo);
  box-shadow: var(--shadow-card);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: var(--transition-base);

  &:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-card-hover);

    .audaces-bg-photo img {
      transform: scale(1.03);
    }
  }

  /* Línea curva decorativa */
  &::before {
    content: '';
    position: absolute;
    top: -20%;
    left: -15%;
    width: 72%;
    height: 145%;
    background: linear-gradient(160deg, rgba(10, 22, 38, 0.58) 0%, rgba(20, 54, 93, 0.22) 100%);
    border-right: 1px solid rgba(124, 196, 250, 0.25);
    border-radius: 0 50% 50% 0;
    pointer-events: none;
    z-index: 1;
  }

  /* Degradado oscuro/azul sobre la imagen para asegurar lectura del texto */
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      95deg,
      rgba(10, 22, 38, 0.94) 0%,
      rgba(17, 45, 78, 0.86) 48%,
      rgba(17, 45, 78, 0.22) 78%,
      rgba(17, 45, 78, 0.06) 100%
    );
    pointer-events: none;
    z-index: 2;
  }

  /* Logo superior derecha con padding solo a izquierda y derecha */
  .audaces-top-logo {
    position: absolute;
    top: 0.9rem;
    right: 0.9rem;
    z-index: 4;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background-color: #ffffff;
    padding: 0 0.75rem;
    border-radius: var(--radius-sm, 8px);
    box-shadow: 0 6px 18px rgba(7, 20, 38, 0.28);
    border: 1px solid rgba(255, 255, 255, 0.9);
    pointer-events: none;

    img {
      display: block;
      height: 46px;
      width: auto;
      max-width: 145px;
      object-fit: contain;
    }
  }

  /* Contenedor de la foto al fondo derecho */
  .audaces-bg-photo {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 88%;
    height: 92%;
    display: flex;
    align-items: flex-end;
    justify-content: flex-end;
    pointer-events: none;
    z-index: 1;

    .lazy-load-image-background {
      width: 100% !important;
      height: 100% !important;
      display: flex !important;
      align-items: flex-end;
      justify-content: flex-end;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: right center;
      transition: transform 0.45s ease;
    }
  }

  /* Contenido principal encima de los degradados */
  .audaces-content {
    position: relative;
    z-index: 3;
    max-width: 64%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .card-tag {
    display: block;
    color: var(--text-sobre-azul-acento);
    font-size: var(--fs-xs);
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 0.35rem;
  }

  .card-title {
    color: var(--text-sobre-azul-titulo);
    font-size: var(--fs-h3);
    margin-bottom: 0.85rem;
    padding-right: 1rem;
  }

  .card-desc {
    color: var(--text-sobre-azul-cuerpo);
    font-size: var(--fs-body);
    line-height: 1.6;
    margin-bottom: 1.75rem;
  }

  /* Tablet */
  @media (max-width: 1199.98px) and (min-width: 992px) {
    .audaces-content {
      max-width: 72%;
    }
    .audaces-bg-photo {
      width: 65%;
      opacity: 0.85;
    }
    .audaces-top-logo img {
      height: 36px;
      max-width: 130px;
    }
  }

  /* Móvil */
  @media (max-width: 575.98px) {
    padding: 1.5rem;
    padding-top: 3.6rem;
    min-height: auto;

    &::after {
      background: linear-gradient(
        180deg,
        rgba(10, 22, 38, 0.94) 0%,
        rgba(17, 45, 78, 0.88) 65%,
        rgba(17, 45, 78, 0.74) 100%
      );
    }

    .audaces-top-logo {
      top: 0.75rem;
      right: 0.75rem;
      padding: 0 0.55rem;

      img {
        height: 30px;
        max-width: 115px;
      }
    }

    .audaces-bg-photo {
      width: 100%;
      height: 75%;
      opacity: 0.38;
    }

    .audaces-content {
      max-width: 100%;
    }

    .card-title {
      padding-right: 0;
    }
  }
`

export default function CardAudacesDestacada() {
  return (
    <CardWrapper>
      {/* Logo superior derecha */}
      <div className="audaces-top-logo" aria-hidden="true">
        <img
          src={logoAudaces}
          alt="Audaces Perú"
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* Imagen de fondo derecha */}
      <div className="audaces-bg-photo" aria-hidden="true">
        <LazyLoadImage
          src={audacesImg}
          alt=""
          effect="opacity"
          decoding="async"
        />
      </div>

      {/* Contenido textual y botón */}
      <div className="audaces-content">
        <div>
          <span className="card-tag">Distribuidor Autorizado en Perú</span>
          <h3 className="card-title">Soluciones tecnológicas AUDACES</h3>
          <p className="card-desc">
            Digitaliza el desarrollo de prendas, el patronaje y la preparación
            de la producción textil. Recibe orientación comercial para
            implementar las herramientas adecuadas en tu empresa.
          </p>
        </div>

        <div>
          <BtnPrimary to="/audaces">
            <span>Explorar soluciones Audaces</span>
            <ArrowRight size={18} />
          </BtnPrimary>
        </div>
      </div>
    </CardWrapper>
  )
}