import styled, { keyframes } from 'styled-components'
import { LazyLoadImage } from 'react-lazy-load-image-component'
import 'react-lazy-load-image-component/src/effects/opacity.css'
import defaultFrameImg from '@/assets/images/hero-inicio.webp'

const floatSlow = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
`

const FrameWrapper = styled.div`
  background-color: var(--bg-dominante-elevado);
  border: 1px solid var(--borde-sobre-azul);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: 0 20px 44px rgba(8, 18, 32, 0.42);
  animation: ${({ $floating }) => ($floating ? floatSlow : 'none')} 5s ease-in-out infinite;

  .cad-frame__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.7rem 1rem;
    background-color: rgba(21, 35, 52, 0.78);
    border-bottom: 1px solid var(--borde-sobre-azul);
    font-size: var(--fs-xs);
    color: var(--text-sobre-azul-acento);
    font-weight: 600;
  }

  .cad-frame__dots {
    display: flex;
    gap: 0.35rem;

    span {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: var(--text-sobre-azul-acento);
      opacity: 0.65;
    }
  }

  .cad-frame__media {
    position: relative;
    width: 100%;
    aspect-ratio: 4 / 3;
    background-color: var(--bg-profundo);
    overflow: hidden;

    .lazy-load-image-background {
      width: 100% !important;
      height: 100% !important;
      display: block !important;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: ${({ $fit }) => $fit};
      object-position: ${({ $position }) => $position};
      display: block;
      transition: transform 0.45s ease;
    }

    &:hover img {
      transform: scale(1.03);
    }

    @media (max-width: 991.98px) {
      aspect-ratio: 16 / 10;
      max-height: 400px;
    }

    @media (max-width: 575.98px) {
      aspect-ratio: 4 / 3;
    }
  }
`

export default function MarcoVisualUniversal({
  image,
  src,
  alt = 'Vista visual de soluciones y formación textil',
  caption = 'Moldes • Tizado • Digitalización',
  floating = true,
  eager = false,
  fit = 'cover',
  position = 'center',
  showTopBar = true,
  className = '',
}) {
  const resolvedImage = image ?? src ?? defaultFrameImg

  return (
    <FrameWrapper
      $floating={floating}
      $fit={fit}
      $position={position}
      className={className}
    >
      {showTopBar && (
        <div className="cad-frame__top">
          <div className="cad-frame__dots">
            <span />
            <span />
            <span />
          </div>
          <span>{caption}</span>
          <span style={{ width: 28 }} />
        </div>
      )}

      <div className="cad-frame__media">
        <LazyLoadImage
          key={resolvedImage}
          src={resolvedImage}
          alt={alt}
          effect="opacity"
          visibleByDefault={eager}
          decoding="async"
        />
      </div>
    </FrameWrapper>
  )
}