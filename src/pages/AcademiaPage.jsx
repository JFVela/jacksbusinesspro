import styled, { css } from 'styled-components'
import {
  Video,
  Target,
  Monitor,
  BookOpen,
  FlaskConical,
  Download,
  ArrowRight,
  GraduationCap,
  Award,
  ExternalLink,
  Sparkles,
  TrendingUp,
  Layers,
  MessageCircle,
} from 'lucide-react'
import { LazyLoadImage } from 'react-lazy-load-image-component'
import { FaWhatsapp } from "react-icons/fa";

import {
  Contenedor,
  BaseSection,
  IconBox,
  BtnOnBlue,
  BtnOutlineOnBlue,
  BtnWhatsapp,
} from '@/components/ui/StyledElements'

import heroBgImg from '@/assets/images/academia-hero-bg.webp'
import aulaCardImg from '@/assets/images/academia-aula.webp'
import certCardImg from '@/assets/images/academia-certificado.webp'
import { Certificate } from 'lucide-react'

/* =========================================================
   SECTION 1: BANNER HERO CON IMAGEN DE FONDO + PILARES
   ========================================================= */
const Section1 = styled.header`
  position: relative;
  overflow: hidden;
  background-color: var(--bg-profundo);
  color: var(--text-sobre-azul-cuerpo);
  padding: 72px 0 64px;
  border-bottom: 1px solid var(--borde-sobre-azul);

  /* Imagen de fondo limpia (sin texto incrustado) */
  .hero-bg-media {
    position: absolute;
    inset: 0;
    z-index: 0;

    .lazy-load-image-background,
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center right;
      display: block;
    }
  }

  /* Degradado azul corporativo para contraste perfecto del texto */
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    background: linear-gradient(
      95deg,
      rgba(12, 25, 41, 0.95) 0%,
      rgba(0, 59, 113, 0.88) 48%,
      rgba(0, 59, 113, 0.55) 78%,
      rgba(12, 25, 41, 0.42) 100%
    );
  }

  .hero-inner {
    position: relative;
    z-index: 2;
  }

  .hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.38rem 0.95rem;
    border-radius: var(--radius-pill);
    background-color: rgba(124, 196, 250, 0.16);
    border: 1px solid rgba(124, 196, 250, 0.42);
    color: var(--text-sobre-azul-acento);
    font-size: var(--fs-xs);
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 1.2rem;

    svg {
      width: 15px;
      height: 15px;
      flex-shrink: 0;
    }
  }

  .hero-title {
    color: var(--text-sobre-azul-titulo);
    font-size: var(--fs-h1);
    font-weight: 800;
    margin-bottom: 1.15rem;
    max-width: 18ch;
  }

  .hero-desc {
    color: var(--text-sobre-azul-cuerpo);
    font-size: var(--fs-lead);
    line-height: 1.65;
    margin-bottom: 1rem;
    max-width: 56ch;
  }

  .hero-highlight {
    color: var(--text-sobre-azul-titulo);
    font-size: var(--fs-body);
    font-weight: 700;
    margin-bottom: 2rem;
    max-width: 54ch;
  }

  /* 3 íconos pilares en el banner (Conocimiento, Tecnología, Talento) */
  .hero-pillars {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    padding-top: 1.5rem;
    border-top: 1px solid rgba(124, 196, 250, 0.25);
    max-width: 640px;
  }

  .pillar-chip {
    display: inline-flex;
    align-items: center;
    gap: 0.65rem;
    background-color: rgba(12, 25, 41, 0.55);
    backdrop-filter: blur(6px);
    border: 1px solid rgba(124, 196, 250, 0.3);
    border-radius: var(--radius-md);
    padding: 0.6rem 0.95rem;
    color: var(--text-sobre-azul-titulo);
    font-size: var(--fs-sm);
    font-weight: 600;

    svg {
      width: 18px;
      height: 18px;
      color: var(--text-sobre-azul-acento);
      flex-shrink: 0;
    }
  }

  @media (max-width: 767.98px) {
    padding: 48px 0;

    &::after {
      background: linear-gradient(
        180deg,
        rgba(12, 25, 41, 0.94) 0%,
        rgba(0, 59, 113, 0.9) 70%,
        rgba(0, 59, 113, 0.82) 100%
      );
    }

    .pillar-chip {
      width: 100%;
    }
  }
`

/* =========================================================
   SECTION 2: PROPUESTA EDUCATIVA (Lista con íconos)
   ========================================================= */
const Section2 = styled(BaseSection)`
  background-color: var(--bg-blanco);
  color: var(--text-sobre-claro-cuerpo);

  .sec2-sticky {
    @media (min-width: 992px) {
      position: sticky;
      top: 6.5rem;
    }
  }

  .sec2-eyebrow {
    display: inline-block;
    color: var(--bg-dominante);
    font-size: var(--fs-xs);
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin-bottom: 0.5rem;
  }

  .sec2-title {
    color: var(--text-sobre-claro-titulo);
    font-size: var(--fs-h2);
    margin-bottom: 0.9rem;
  }

  .sec2-desc {
    color: var(--text-sobre-claro-cuerpo);
    font-size: var(--fs-lead);
    line-height: 1.65;
    margin: 0;
  }

  .methodology-list {
    display: flex;
    flex-direction: column;
  }

  .methodology-row {
    display: flex;
    align-items: flex-start;
    gap: 1.1rem;
    padding: 1.35rem 1rem;
    border-bottom: 1px solid var(--borde-sobre-claro);
    border-radius: var(--radius-md);
    transition: var(--transition-base);

    &:first-child {
      border-top: 1px solid var(--borde-sobre-claro);
    }

    &:hover {
      background-color: var(--bg-alterno);
    }

    h3 {
      color: var(--text-sobre-claro-titulo);
      font-size: 1.08rem;
      font-weight: 700;
      margin-bottom: 0.25rem;
    }

    p {
      color: var(--text-sobre-claro-cuerpo);
      font-size: var(--fs-sm);
      line-height: 1.55;
      margin: 0;
    }
  }
`

/* =========================================================
   SECTION 3: PROGRAMAS DE ESPECIALIZACIÓN + BROCHURE PDF
   ========================================================= */
const Section3 = styled(BaseSection)`
  background-color: var(--bg-dominante);
  color: var(--text-sobre-azul-cuerpo);

  .sec3-header {
    text-align: center;
    max-width: 680px;
    margin: 0 auto 2.75rem;

    h2 {
      color: var(--text-sobre-azul-titulo);
      font-size: var(--fs-h2);
      margin-bottom: 0.5rem;
    }

    p {
      color: var(--text-sobre-azul-cuerpo);
      font-size: var(--fs-lead);
      margin: 0;
    }
  }

  .program-card {
    background: linear-gradient(
      145deg,
      var(--bg-dominante-elevado) 0%,
      rgba(12, 25, 41, 0.72) 100%
    );
    border: 1.5px solid rgba(124, 196, 250, 0.35);
    border-radius: var(--radius-lg);
    padding: 2.35rem 2.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2.5rem;
    box-shadow: 0 20px 45px rgba(8, 18, 32, 0.32);

    @media (max-width: 991.98px) {
      flex-direction: column;
      align-items: stretch;
      padding: 1.85rem 1.5rem;
      gap: 1.75rem;
    }
  }

  .program-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    background-color: #0ea5e9;
    color: var(--text-sobre-azul-titulo);
    font-size: var(--fs-xs);
    font-weight: 700;
    padding: 0.32rem 0.85rem;
    border-radius: var(--radius-pill);
    margin-bottom: 0.9rem;
  }

  .program-title {
    color: var(--text-sobre-azul-titulo);
    font-size: var(--fs-h3);
    font-weight: 800;
    margin-bottom: 0.75rem;
  }

  .program-desc {
    color: var(--text-sobre-azul-cuerpo);
    font-size: var(--fs-body);
    line-height: 1.6;
    max-width: 62ch;
    margin-bottom: 1.35rem;
  }

  .program-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 1.25rem;
    padding-top: 1rem;
    border-top: 1px solid var(--borde-sobre-azul);
  }

  .meta-item {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    color: var(--text-sobre-azul-titulo);
    font-size: var(--fs-sm);
    font-weight: 600;

    svg {
      width: 17px;
      height: 17px;
      color: var(--text-sobre-azul-acento);
      flex-shrink: 0;
    }
  }

  .program-actions {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    min-width: 245px;
    flex-shrink: 0;
  }

  .program-actions__label {
    text-align: center;
    color: var(--text-sobre-azul-acento);
    font-size: var(--fs-xs);
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 0.15rem;
  }
`

/* Botón nativo <a> para descargar el PDF desde /public/docs/ */
const BtnDownloadPdf = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  background-color: var(--bg-blanco);
  color: var(--bg-dominante);
  border: 1.5px solid var(--bg-blanco);
  border-radius: var(--radius-sm);
  padding: 0.75rem 1.35rem;
  font-family: var(--font-body);
  font-size: var(--fs-body);
  font-weight: 700;
  text-decoration: none;
  transition: var(--transition-base);

  svg {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
  }

  &:hover {
    background-color: var(--bg-alterno);
    color: var(--btn-primario-hover);
    transform: translateY(-2px);
  }
`

/* =========================================================
   SECTION 4: EXPERIENCIA DEL ESTUDIANTE Y CERTIFICACIÓN
   ========================================================= */
const Section4 = styled(BaseSection)`
  background-color: var(--bg-alterno);
`

const visualCardOverlay = css`
  position: relative;
  overflow: hidden;
  height: 100%;
  min-height: 300px;
  border-radius: var(--radius-lg);
  padding: 2.15rem;
  background-color: var(--bg-dominante);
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

    .card-bg-img img {
      transform: scale(1.04);
    }
  }

  .card-bg-img {
    position: absolute;
    inset: 0;
    z-index: 0;

    .lazy-load-image-background,
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      display: block;
      transition: transform 0.45s ease;
    }
  }

  /* Degradado azul encima de la foto para lectura nítida */
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    background: linear-gradient(
      145deg,
      rgba(12, 25, 41, 0.93) 0%,
      rgba(0, 59, 113, 0.87) 62%,
      rgba(0, 59, 113, 0.72) 100%
    );
  }

  .card-body-front {
    position: relative;
    z-index: 2;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  h3 {
    color: var(--text-sobre-azul-titulo);
    font-size: var(--fs-h3);
    margin-bottom: 0.75rem;
  }

  p {
    color: var(--text-sobre-azul-cuerpo);
    font-size: var(--fs-body);
    line-height: 1.6;
    margin-bottom: 1.65rem;
  }

  @media (max-width: 575.98px) {
    padding: 1.6rem;
    min-height: auto;
  }
`

const ExperienceCard = styled.article`
  ${visualCardOverlay}
`

const ExternalBtnOnBlue = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  align-self: flex-start;
  background-color: rgba(12, 25, 41, 0.55);
  color: var(--text-sobre-azul-titulo);
  border: 1.5px solid var(--text-sobre-azul-acento);
  border-radius: var(--radius-sm);
  padding: 0.72rem 1.35rem;
  font-family: var(--font-body);
  font-size: var(--fs-sm);
  font-weight: 700;
  text-decoration: none;
  transition: var(--transition-base);

  svg {
    width: 17px;
    height: 17px;
    flex-shrink: 0;
  }

  &:hover {
    background-color: var(--bg-blanco);
    border-color: var(--bg-blanco);
    color: var(--bg-dominante);
    transform: translateY(-2px);
  }

  @media (max-width: 575.98px) {
    width: 100%;
  }
`

export default function AcademiaPage() {
  const propuestaEducativa = [
    {
      icon: <Video size={21} />,
      titulo: 'Clases en vivo con especialistas',
      desc: 'Sesiones interactivas guiadas por docentes con experiencia real en talleres y empresas de confección.',
    },
    {
      icon: <Target size={21} />,
      titulo: 'Enfoque práctico aplicado a producción',
      desc: 'Resolución de casos reales de desarrollo de prendas, escalado y optimización de moldes.',
    },
    {
      icon: <Monitor size={21} />,
      titulo: 'Acceso a herramientas digitales Audaces',
      desc: 'Práctica directa en el entorno CAD durante tu proceso de especialización.',
    },
    {
      icon: <BookOpen size={21} />,
      titulo: 'Acompañamiento académico constante',
      desc: 'Seguimiento personalizado, resolución de dudas y acceso organizado a materiales en plataforma.',
    },
    {
      icon: <FlaskConical size={21} />,
      titulo: 'Metodología orientada al entorno laboral',
      desc: 'Estándares técnicos alineados a lo que exigen las marcas, talleres y fábricas textiles.',
    },
  ]

  const whatsappConsultaPrograma =
    'https://wa.me/51931807782?text=' +
    encodeURIComponent(
      'Hola DIGIMODA 360 ACADEMY, deseo recibir orientación sobre la Especialización en Patronaje Digital con Audaces.'
    )

  const iconBadgeStyle = {
    backgroundColor: 'rgba(124, 196, 250, 0.16)',
    border: '1px solid rgba(124, 196, 250, 0.4)',
    color: 'var(--text-sobre-azul-acento)',
  }

  return (
    <>
      {/* =====================================================
          SECTION 1: BANNER HERO CON IMAGEN DE FONDO
          ===================================================== */}
      <Section1>
        <div className="hero-bg-media" aria-hidden="true">
          <LazyLoadImage
            src={heroBgImg}
            alt=""
            effect="opacity"
            visibleByDefault
            decoding="async"
          />
        </div>

        <Contenedor className="hero-inner">
          <div className="row">
            <div className="col-12 col-lg-8">
              <div className="hero-badge">
                <Sparkles />
                <span>DIGIMODA 360 ACADEMY • Escuela Técnica</span>
              </div>

              <h1 className="hero-title">
                Especialización profesional para la industria de la moda
              </h1>

              <p className="hero-desc">
                DIGIMODA 360 ACADEMY es nuestra línea educativa, creada para
                fortalecer las competencias de patronistas y profesionales del
                sector mediante el uso de tecnología digital. Combinamos
                formación práctica, herramientas especializadas y acompañamiento
                académico para facilitar la aplicación de lo aprendido en el
                entorno laboral.
              </p>

              <p className="hero-highlight">
                Aprendes a usar el software Audaces aplicado al patronaje, con
                práctica guiada.
              </p>

              {/* 3 pilares con íconos en el banner */}
              <div className="hero-pillars">
                <div className="pillar-chip">
                  <Monitor />
                  <span>Conocimiento aplicado</span>
                </div>
                <div className="pillar-chip">
                  <Layers />
                  <span>Tecnología para crecer</span>
                </div>
                <div className="pillar-chip">
                  <TrendingUp />
                  <span>Tu talento sin límites</span>
                </div>
              </div>
            </div>
          </div>
        </Contenedor>
      </Section1>

      {/* =====================================================
          SECTION 2: PROPUESTA EDUCATIVA (Lista con íconos)
          ===================================================== */}
      <Section2>
        <Contenedor>
          <div className="row g-4 g-lg-5">
            <div className="col-12 col-lg-4">
              <div className="sec2-sticky">
                <span className="sec2-eyebrow">Modelo Formativo</span>
                <h2 className="sec2-title">Nuestra propuesta educativa</h2>
                <p className="sec2-desc">
                  Diseñamos programas técnicos enfocados en que domines el
                  flujo digital de patronaje y lleves tus habilidades al nivel
                  que demanda la industria actual.
                </p>
              </div>
            </div>

            <div className="col-12 col-lg-8">
              <div className="methodology-list">
                {propuestaEducativa.map((item) => (
                  <div className="methodology-row" key={item.titulo}>
                    <IconBox
                      $size="46px"
                      $iconSize="22px"
                      style={{
                        backgroundColor: 'var(--bg-dominante)',
                        color: 'var(--text-sobre-azul-titulo)',
                      }}
                    >
                      {item.icon}
                    </IconBox>
                    <div>
                      <h3>{item.titulo}</h3>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Contenedor>
      </Section2>

      {/* =====================================================
          SECTION 3: PROGRAMAS DE ESPECIALIZACIÓN + BROCHURE PDF
          ===================================================== */}
      <Section3>
        <Contenedor>
          <div className="sec3-header">
            <h2>Programas de especialización</h2>
            <p>
              Formación intensiva para profesionales que buscan dar el salto al
              patronaje digital.
            </p>
          </div>
          <div className="program-card">
            <div>
              <span className="program-badge">Programa de especialización</span>

              <h3 className="program-title">
                Especialización en Patronaje Digital con Audaces
              </h3>

              <p className="program-desc">
                Dirigida a patronistas manuales y usuarios de Audaces que buscan
                fortalecer sus competencias digitales. El programa parte de
                conocimientos previos de patronaje y no enseña patronaje desde
                cero.
              </p>

              <div className="program-meta">
                <span className="meta-item">
                  <Video className="icon" />
                  <span>Clases en vivo</span>
                </span>
                <span className="meta-item">
                  <GraduationCap className="icon" />
                  <span>Licencias educativas</span>
                </span>
                <span className="meta-item">
                  <Certificate className="icon" />
                  <span>Certificación especializada</span>
                </span>
              </div>
            </div>

            <div className="program-actions">
              <span className="program-actions__label">Ver especialización</span>

              {/* Descarga directa del PDF alojado en public/docs/ */}
              <BtnDownloadPdf
                href="/docs/Brochure-Digimoda.pdf"
                download="Brochure DIGIMODA 360 ACADEMY.pdf"
              >
                <Download className="icon" />
                <span>Descargar brochure</span>
              </BtnDownloadPdf>

              <BtnOutlineOnBlue
                as="a"
                href="https://DIGIMODA360.q10.com/Preinscripcion"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Preinscribirme</span>
                <ArrowRight size={18} className="icon" />
              </BtnOutlineOnBlue>

              <BtnWhatsapp
                href={whatsappConsultaPrograma}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp size={18} className="icon" />
                <span>Consultar por WhatsApp</span>
              </BtnWhatsapp>
            </div>
          </div>
        </Contenedor>
      </Section3>

      {/* =====================================================
          SECTION 4: EXPERIENCIA ESTUDIANTIL Y CERTIFICACIÓN
          ===================================================== */}
      <Section4>
        <Contenedor>
          <div className="row g-4 align-items-stretch">
            {/* Tarjeta 1: Experiencia del estudiante */}
            <div className="col-12 col-lg-6">
              <ExperienceCard>
                <div className="card-bg-img" aria-hidden="true">
                  <LazyLoadImage
                    src={aulaCardImg}
                    alt=""
                    effect="opacity"
                    decoding="async"
                  />
                </div>

                <div className="card-body-front">
                  <div>
                    <IconBox
                      $size="48px"
                      $iconSize="24px"
                      className="mb-3"
                      style={iconBadgeStyle}
                    >
                      <BookOpen size={24} />
                    </IconBox>

                    <h3>Experiencia del estudiante</h3>
                    <p>
                      Durante la formación accedes a la plataforma académica Q10
                      para tus clases y materiales, y se habilitan las
                      herramientas necesarias para practicar lo aprendido.
                    </p>
                  </div>

                  <ExternalBtnOnBlue
                    href="https://q10.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Ingresar al Aula Virtual Q10</span>
                    <ExternalLink />
                  </ExternalBtnOnBlue>
                </div>
              </ExperienceCard>
            </div>

            {/* Tarjeta 2: Certificación */}
            <div className="col-12 col-lg-6">
              <ExperienceCard>
                <div className="card-bg-img" aria-hidden="true">
                  <LazyLoadImage
                    src={certCardImg}
                    alt=""
                    effect="opacity"
                    decoding="async"
                  />
                </div>

                <div className="card-body-front">
                  <div>
                    <IconBox
                      $size="48px"
                      $iconSize="24px"
                      className="mb-3"
                      style={iconBadgeStyle}
                    >
                      <Award size={24} />
                    </IconBox>

                    <h3>Certificación</h3>
                    <p>
                      La especialización contempla un certificado de DIGIMODA 360
                      ACADEMY con la identidad gráfica autorizada de Audaces,
                      sujeto al cumplimiento de las condiciones académicas del
                      programa.
                    </p>
                  </div>

                  <BtnOnBlue to="/contacto" style={{ alignSelf: 'flex-start' }}>
                    <span>Solicitar información académica</span>
                    <ArrowRight size={18} />
                  </BtnOnBlue>
                </div>
              </ExperienceCard>
            </div>
          </div>
        </Contenedor>
      </Section4>
    </>
  )
}