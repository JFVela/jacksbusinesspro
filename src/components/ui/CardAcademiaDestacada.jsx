import styled from 'styled-components'
import { GraduationCap, ArrowRight } from 'lucide-react'
import { LazyLoadImage } from 'react-lazy-load-image-component'
import { IconBox, BtnOnBlue } from '@/components/ui/StyledElements'
import academiaImg from '@/assets/images/academia-card.png'

const CardWrapper = styled.article`
  position: relative;
  overflow: hidden;
  height: 100%;
  min-height: 360px;
  border-radius: var(--radius-lg);
  padding: 2.25rem;
  background: linear-gradient(135deg, var(--bg-profundo) 0%, var(--bg-dominante) 65%, #0c4b87 100%);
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

    .academia-bg-photo img {
      transform: scale(1.03);
    }
  }

  /* Línea curva decorativa inspirada en tu boceto */
  &::before {
    content: '';
    position: absolute;
    top: -20%;
    left: -15%;
    width: 72%;
    height: 145%;
    background: linear-gradient(160deg, rgba(12, 25, 41, 0.55) 0%, rgba(0, 59, 113, 0.2) 100%);
    border-right: 1px solid rgba(124, 196, 250, 0.28);
    border-radius: 0 50% 50% 0;
    pointer-events: none;
    z-index: 1;
  }

  /* Degradado azul sobre la imagen para asegurar contraste del texto */
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      95deg,
      rgba(12, 25, 41, 0.92) 0%,
      rgba(0, 59, 113, 0.84) 46%,
      rgba(0, 59, 113, 0.18) 78%,
      rgba(0, 59, 113, 0.05) 100%
    );
    pointer-events: none;
    z-index: 2;
  }

  /* Contenedor de la foto PNG abajo a la derecha */
  .academia-bg-photo {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 90%;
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
      object-fit: contain;
      object-position: right bottom;
      transition: transform 0.45s ease;
    }
  }

  /* Bloque de textos y botón por encima de todo */
  .academia-content {
    position: relative;
    z-index: 3;
    max-width: 63%;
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
  }

  .card-desc {
    color: var(--text-sobre-azul-cuerpo);
    font-size: var(--fs-body);
    line-height: 1.6;
    margin-bottom: 1.75rem;
  }

  /* Tablet / pantallas medianas */
  @media (max-width: 1199.98px) and (min-width: 992px) {
    .academia-content {
      max-width: 72%;
    }
    .academia-bg-photo {
      width: 60%;
      opacity: 0.85;
    }
  }

  /* Móvil: texto al 100% y degradado más cubriente para que no estorbe la foto */
  @media (max-width: 575.98px) {
    padding: 1.5rem;
    min-height: auto;

    &::after {
      background: linear-gradient(
        180deg,
        rgba(12, 25, 41, 0.92) 0%,
        rgba(0, 59, 113, 0.88) 65%,
        rgba(0, 59, 113, 0.72) 100%
      );
    }

    .academia-bg-photo {
      width: 85%;
      height: 75%;
      opacity: 0.42;
    }

    .academia-content {
      max-width: 100%;
    }
  }
`

export default function CardAcademiaDestacada() {
  return (
    <CardWrapper>
      {/* Imagen PNG posicionada al fondo derecho */}
      <div className="academia-bg-photo" aria-hidden="true">
        <LazyLoadImage
          src={academiaImg}
          alt=""
          effect="opacity"
          decoding="async"
        />
      </div>

      {/* Contenido legible sobre el degradado azul */}
      <div className="academia-content">
        <div>
          <IconBox
            $size="50px"
            $iconSize="26px"
            className="mb-3"
            style={{
              backgroundColor: 'rgba(124, 196, 250, 0.16)',
              border: '1px solid rgba(124, 196, 250, 0.42)',
              color: 'var(--text-sobre-azul-acento)',
            }}
          >
            <GraduationCap size={26} />
          </IconBox>

          <span className="card-tag">Enfoque Académico</span>
          <h3 className="card-title">DIGIMODA 360 ACADEMY</h3>
          <p className="card-desc">
            Especialízate en herramientas digitales aplicadas a la moda. Aprende
            con una metodología práctica, acompañamiento académico y acceso a
            tecnología durante tu formación.
          </p>
        </div>

        <div>
          <BtnOnBlue to="/academia">
            <span>Ver programas de especialización</span>
            <ArrowRight size={18} />
          </BtnOnBlue>
        </div>
      </div>
    </CardWrapper>
  )
}