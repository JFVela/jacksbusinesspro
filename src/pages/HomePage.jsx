import { useState } from 'react'
import styled, { keyframes } from 'styled-components'
import {
  Award,
  GraduationCap,
  MapPin,
  Layers,
  Users,
  Building2,
  Headphones,
  Scissors,
  Sparkles,
  MessageCircle,
  ArrowRight,
  BookOpen,
} from 'lucide-react'

import {
  Contenedor,
  BaseSection,
  IconBox,
  BtnPrimary,
  BtnOnBlue,
  BtnOutlineOnBlue,
  BtnActionOnBlue,
  BtnWhatsapp,
} from '@/components/ui/StyledElements'

/* =========================================================
   ANIMACIONES SUTILES DEL PLANO CAD
   ========================================================= */
const floatSlow = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
`

const dashMove = keyframes`
  to { stroke-dashoffset: -24; }
`

/* Componente reutilizable para la ventana CAD de Section 1 y 3 */
function CadPreviewWindow() {
  return (
    <div className="cad-window">
      <div className="cad-window__top">
        <div className="cad-window__dots">
          <span />
          <span />
          <span />
        </div>
        <span>Moldes • Tizado • Digitalización</span>
        <span style={{ width: 28 }} />
      </div>

      <div className="cad-window__workspace">
        {/* Barra lateral simulada de herramientas CAD */}
        <div className="cad-window__tools">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>

        {/* Lienzo central con molde técnico de polo */}
        <div className="cad-window__canvas">
          <svg
            width="175"
            height="160"
            viewBox="0 0 220 190"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Molde técnico CAD de prenda"
          >
            <path
              d="M72 35 L92 28 C100 36 120 36 128 28 L148 35 L178 58 L162 82 L144 70 L144 156 L76 156 L76 70 L58 82 L42 58 Z"
              stroke="#7CC4FA"
              strokeWidth="2.2"
              fill="rgba(124, 196, 250, 0.08)"
            />
            <line
              x1="110"
              y1="34"
              x2="110"
              y2="156"
              stroke="#7CC4FA"
              strokeWidth="1.5"
              className="cad-dash"
            />
            <line
              x1="76"
              y1="92"
              x2="144"
              y2="92"
              stroke="#7CC4FA"
              strokeWidth="1.5"
              className="cad-dash"
            />
          </svg>
        </div>

        {/* Reglas derechas simuladas */}
        <div className="cad-window__rulers">
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  )
}

/* =========================================================
   SECTION 1: HERO PRINCIPAL + FRANJA INFERIOR DE CONFIANZA
   ========================================================= */
const Section1 = styled(BaseSection)`
  background: linear-gradient(160deg, var(--bg-profundo) 0%, var(--bg-dominante) 70%);
  color: var(--text-sobre-azul-cuerpo);
  padding-bottom: 0; /* El padding inferior lo cierra .trust-bar */

  .hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.38rem 0.95rem;
    border-radius: var(--radius-pill);
    background-color: rgba(124, 196, 250, 0.14);
    border: 1px solid rgba(124, 196, 250, 0.38);
    color: var(--text-sobre-azul-acento);
    font-size: var(--fs-sm);
    font-weight: 600;
    margin-bottom: 1.25rem;
  }

  .hero-title {
    color: var(--text-sobre-azul-titulo);
    font-size: var(--fs-h1);
    font-weight: 800;
    margin-bottom: 1.25rem;
  }

  .hero-desc {
    color: var(--text-sobre-azul-cuerpo);
    font-size: var(--fs-lead);
    margin-bottom: 2rem;
    max-width: 56ch;
  }

  /* Ventana CAD derecha */
  .cad-window {
    background-color: var(--bg-dominante-elevado);
    border: 1px solid var(--borde-sobre-azul);
    border-radius: var(--radius-lg);
    overflow: hidden;
    box-shadow: 0 20px 44px rgba(8, 18, 32, 0.42);
    animation: ${floatSlow} 5s ease-in-out infinite;
  }

  .cad-window__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.7rem 1rem;
    background-color: rgba(21, 35, 52, 0.65);
    border-bottom: 1px solid var(--borde-sobre-azul);
    font-size: var(--fs-xs);
    color: var(--text-sobre-azul-acento);
    font-weight: 600;
  }

  .cad-window__dots {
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

  .cad-window__workspace {
    display: grid;
    grid-template-columns: 36px 1fr 44px;
    gap: 0.75rem;
    padding: 1rem;
    min-height: 235px;
    align-items: center;
  }

  .cad-window__tools {
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
    span {
      height: 26px;
      border-radius: 4px;
      border: 1px solid rgba(124, 196, 250, 0.32);
      background-color: rgba(21, 35, 52, 0.45);
    }
  }

  .cad-window__canvas {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    background-color: rgba(12, 25, 41, 0.45);
    border-radius: var(--radius-sm);
    border: 1px dashed rgba(124, 196, 250, 0.3);
  }

  .cad-window__rulers {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
    align-self: start;
    padding-top: 0.5rem;
    span {
      height: 2px;
      background-color: rgba(124, 196, 250, 0.45);
    }
  }

  .cad-dash {
    stroke-dasharray: 6 6;
    animation: ${dashMove} 1.8s linear infinite;
  }

  /* Franja inferior con 64px de aire superior */
  .trust-bar {
    margin-top: 64px;
    background-color: rgba(21, 35, 52, 0.85);
    border-top: 1px solid var(--borde-sobre-azul);
    padding: 1.25rem 0;
  }

  .trust-item {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    color: var(--text-sobre-azul-cuerpo);
    font-size: var(--fs-sm);
    font-weight: 600;

    svg {
      color: var(--text-sobre-azul-acento);
      flex-shrink: 0;
    }
  }

  @media (max-width: 767.98px) {
    .trust-bar {
      margin-top: 48px;
    }
  }
`

/* =========================================================
   SECTION 2: DOS LÍNEAS DE NEGOCIO (Tarjetas lado a lado)
   ========================================================= */
const Section2 = styled(BaseSection)`
  background-color: var(--bg-alterno);

  .sec2-header {
    text-align: center;
    max-width: 680px;
    margin: 0 auto 3rem;
  }

  .sec2-title {
    color: var(--text-sobre-claro-titulo);
    margin-bottom: 0.65rem;
  }

  .business-card {
    border-radius: var(--radius-lg);
    padding: 2.25rem;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-shadow: var(--shadow-card);
    transition: var(--transition-base);

    &:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-card-hover);
    }
  }

  /* Variante 1: DIGIMODA 360 ACADEMY (#003B71) */
  .business-card--academia {
    background-color: var(--bg-dominante);
    border: 1px solid var(--borde-sobre-azul);
    color: var(--text-sobre-azul-cuerpo);

    .card-tag {
      color: var(--text-sobre-azul-acento);
    }
    .card-title {
      color: var(--text-sobre-azul-titulo);
    }
  }

  /* Variante 2: Soluciones Audaces B2B (#FFFFFF) */
  .business-card--audaces {
    background-color: var(--bg-blanco);
    border: 1.5px solid var(--borde-sobre-claro);
    color: var(--text-sobre-claro-cuerpo);

    &:hover {
      border-color: var(--bg-dominante);
    }
    .card-tag {
      color: var(--academia-acento);
    }
    .card-title {
      color: var(--text-sobre-claro-titulo);
    }
  }

  .card-tag {
    display: block;
    font-size: var(--fs-xs);
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 0.35rem;
  }

  .card-title {
    font-size: var(--fs-h3);
    margin-bottom: 0.9rem;
  }

  @media (max-width: 575.98px) {
    .business-card {
      padding: 1.5rem;
    }
  }
`

/* =========================================================
   SECTION 3: SOFTWARE + CAPACITACIÓN (#003B71 DOMINANTE)
   ========================================================= */
const Section3 = styled(BaseSection)`
  background-color: var(--bg-dominante);
  color: var(--text-sobre-azul-cuerpo);

  /* Heredamos estilos base de la ventana CAD dentro de esta sección */
  .cad-window {
    background-color: var(--bg-dominante-elevado);
    border: 1px solid var(--borde-sobre-azul);
    border-radius: var(--radius-lg);
    overflow: hidden;
    box-shadow: 0 18px 40px rgba(12, 25, 41, 0.35);
  }

  .cad-window__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.7rem 1rem;
    background-color: rgba(21, 35, 52, 0.65);
    border-bottom: 1px solid var(--borde-sobre-azul);
    font-size: var(--fs-xs);
    color: var(--text-sobre-azul-acento);
    font-weight: 600;
  }

  .cad-window__dots {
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

  .cad-window__workspace {
    display: grid;
    grid-template-columns: 36px 1fr 44px;
    gap: 0.75rem;
    padding: 1rem;
    min-height: 255px;
    align-items: center;
  }

  .cad-window__tools {
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
    span {
      height: 28px;
      border-radius: 4px;
      border: 1px solid rgba(124, 196, 250, 0.32);
      background-color: rgba(21, 35, 52, 0.45);
    }
  }

  .cad-window__canvas {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    background-color: rgba(12, 25, 41, 0.45);
    border-radius: var(--radius-sm);
    border: 1px dashed rgba(124, 196, 250, 0.3);
  }

  .cad-window__rulers {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
    align-self: start;
    padding-top: 0.5rem;
    span {
      height: 2px;
      background-color: rgba(124, 196, 250, 0.45);
    }
  }

  .sec3-title {
    color: var(--text-sobre-azul-titulo);
    margin-bottom: 1rem;
  }

  .sec3-desc {
    color: var(--text-sobre-azul-cuerpo);
    font-size: var(--fs-lead);
    margin-bottom: 1.5rem;
  }

  .feature-row {
    display: flex;
    align-items: flex-start;
    gap: 0.95rem;
    padding: 0.65rem;
    border-radius: var(--radius-md);
    margin-bottom: 0.65rem;
    transition: var(--transition-base);

    &:hover {
      background-color: var(--bg-dominante-elevado);
    }

    h3 {
      color: var(--text-sobre-azul-titulo);
      font-size: 1.05rem;
      margin-bottom: 0.2rem;
    }

    p {
      color: var(--text-sobre-azul-cuerpo);
      font-size: var(--fs-sm);
      margin: 0;
    }
  }

  .sec3-disclaimer {
    margin-top: 1.15rem;
    font-size: var(--fs-xs);
    color: var(--text-sobre-azul-acento);
    opacity: 0.9;
  }
`

/* =========================================================
   SECTION 4: ¿POR QUÉ ELEGIRNOS? (HR) + BANNER FINAL WHATSAPP
   ========================================================= */
const Section4 = styled(BaseSection)`
  background-color: var(--bg-blanco);

  .sec4-sticky {
    @media (min-width: 992px) {
      position: sticky;
      top: 6.5rem;
    }
  }

  .sec4-title {
    color: var(--text-sobre-claro-titulo);
    margin-bottom: 0.9rem;
  }

  .sec4-desc {
    color: var(--text-sobre-claro-cuerpo);
    font-size: var(--fs-lead);
    margin-bottom: 1.5rem;
  }

  .benefit-item {
    display: flex;
    align-items: flex-start;
    gap: 0.95rem;
    padding: 0.35rem 0;

    &:hover .benefit-icon {
      background-color: var(--bg-dominante);
      color: var(--text-sobre-azul-titulo);
    }

    h3 {
      color: var(--text-sobre-claro-titulo);
      font-size: 1.05rem;
      margin-bottom: 0.25rem;
    }

    p {
      color: var(--text-sobre-claro-cuerpo);
      font-size: var(--fs-sm);
      margin: 0;
    }
  }

  .benefit-hr {
    border: 0;
    border-top: 1px solid var(--borde-sobre-claro);
    margin: 1.15rem 0;
    opacity: 1;
  }

  /* Banner inferior de cierre con 64px de separación arriba */
  .cta-banner {
    margin-top: 64px;
    background: linear-gradient(125deg, var(--bg-dominante) 0%, var(--bg-dominante-elevado) 100%);
    border: 1px solid var(--borde-sobre-azul);
    border-radius: var(--radius-lg);
    padding: 2.35rem 2.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
    box-shadow: var(--shadow-card-hover);

    h3 {
      color: var(--text-sobre-azul-titulo);
      font-size: var(--fs-h3);
      margin-bottom: 0.35rem;
    }

    p {
      color: var(--text-sobre-azul-cuerpo);
      margin: 0;
    }

    @media (max-width: 991.98px) {
      flex-direction: column;
      align-items: flex-start;
      padding: 1.85rem 1.5rem;
      margin-top: 48px;
    }
  }
`

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false)

  const whatsappCapacitacion =
    'https://wa.me/51931807782?text=' +
    encodeURIComponent(
      'Hola DIGIMODA 360 ACADEMY, deseo consultar sobre las capacitaciones y programas en patronaje digital con Audaces.'
    )

  const whatsappGeneral =
    'https://wa.me/51931807782?text=' +
    encodeURIComponent(
      'Hola Jacks Business Pro, busco orientación sobre especialización académica o tecnología Audaces para mi empresa.'
    )

  const beneficios = [
    {
      icon: <MapPin size={21} />,
      titulo: 'Presencia local en Perú',
      desc: 'Atención en español y soporte pensado para el mercado peruano.',
    },
    {
      icon: <Headphones size={21} />,
      titulo: 'Atención profesional',
      desc: 'Respondemos consultas comerciales y académicas con información clara.',
    },
    {
      icon: <Scissors size={21} />,
      titulo: 'Conocimiento del sector confección',
      desc: 'Trabajamos con talleres, confeccionistas, patronistas e instituciones.',
    },
    {
      icon: <Sparkles size={21} />,
      titulo: 'Tecnología especializada',
      desc: 'Software Audaces para patronaje, tizado y digitalización.',
    },
    {
      icon: <GraduationCap size={21} />,
      titulo: 'Formación aplicada',
      desc: 'Clases en vivo, práctica y acompañamiento académico.',
    },
    {
      icon: <Building2 size={21} />,
      titulo: 'Oficina en Gamarra',
      desc: 'Golden Plaza, piso 14, La Victoria, Lima.',
    },
  ]

  return (
    <>
      {/* =====================================================
          SECTION 1: HERO PRINCIPAL + FRANJA DE CONFIANZA
          ===================================================== */}
      <Section1>
        <Contenedor>
          <div className="row align-items-center g-4 g-lg-5">
            <div className="col-12 col-lg-7">
              <div className="hero-badge">
                <Sparkles size={16} />
                <span>Tecnología textil y formación especializada en Perú</span>
              </div>

              <h1 className="hero-title">
                Tecnología y formación para transformar la industria de la moda
              </h1>

              <p className="hero-desc">
                En Jacks Business Pro acercamos la tecnología digital y la
                formación especializada a profesionales, emprendedores, empresas
                e instituciones del sector textil y confección. Impulsamos la
                transformación de sus procesos mediante soluciones Audaces y
                programas de especialización de DIGIMODA 360 ACADEMY.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <BtnOnBlue to="/academia">
                  <span>Conoce nuestra academia</span>
                  <ArrowRight size={18} />
                </BtnOnBlue>

                <BtnOutlineOnBlue to="/audaces">
                  <span>Explora las soluciones Audaces</span>
                </BtnOutlineOnBlue>
              </div>
            </div>

            <div className="col-12 col-lg-5">
              <CadPreviewWindow />
            </div>
          </div>
        </Contenedor>

        <div className="trust-bar">
          <Contenedor>
            <div className="row g-3">
              <div className="col-12 col-md-4">
                <div className="trust-item">
                  <Award size={20} />
                  <span>Distribuidor autorizado de Audaces</span>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="trust-item">
                  <GraduationCap size={20} />
                  <span>Formación para aprender a usar el software</span>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="trust-item">
                  <MapPin size={20} />
                  <span>Oficina en Gamarra, Lima</span>
                </div>
              </div>
            </div>
          </Contenedor>
        </div>
      </Section1>

      {/* =====================================================
          SECTION 2: DOS LÍNEAS DE NEGOCIO (DIGIMODA & AUDACES)
          ===================================================== */}
      <Section2>
        <Contenedor>
          <div className="sec2-header">
            <h2 className="sec2-title">Dos líneas de negocio, un mismo propósito</h2>
            <p className="mb-0">
              Integramos la formación técnica especializada con la distribución
              autorizada de software CAD textil en Perú.
            </p>
          </div>

          <div className="row g-4 align-items-stretch">
            {/* Card 1: DIGIMODA 360 ACADEMY */}
            <div className="col-12 col-lg-6">
              <div className="business-card business-card--academia">
                <div>
                  <IconBox
                    $size="50px"
                    $iconSize="26px"
                    className="mb-3"
                    style={{
                      backgroundColor: 'rgba(124, 196, 250, 0.16)',
                      border: '1px solid rgba(124, 196, 250, 0.4)',
                      color: 'var(--text-sobre-azul-acento)',
                    }}
                  >
                    <GraduationCap size={26} />
                  </IconBox>

                  <span className="card-tag">Enfoque Académico</span>
                  <h3 className="card-title">DIGIMODA 360 ACADEMY</h3>
                  <p className="mb-4">
                    Especialízate en herramientas digitales aplicadas a la moda.
                    Aprende con una metodología práctica, acompañamiento
                    académico y acceso a tecnología durante tu formación.
                  </p>
                </div>

                <div>
                  <BtnOnBlue to="/academia">
                    <span>Ver programas de especialización</span>
                    <ArrowRight size={18} />
                  </BtnOnBlue>
                </div>
              </div>
            </div>

            {/* Card 2: Soluciones Audaces B2B */}
            <div className="col-12 col-lg-6">
              <div className="business-card business-card--audaces">
                <div>
                  <IconBox
                    $size="50px"
                    $iconSize="26px"
                    className="mb-3"
                    style={{
                      backgroundColor: 'var(--bg-alterno)',
                      border: '1px solid var(--audaces-borde)',
                      color: 'var(--bg-dominante)',
                    }}
                  >
                    <Layers size={26} />
                  </IconBox>

                  <span className="card-tag">Enfoque B2B Corporativo</span>
                  <h3 className="card-title">
                    Audaces | Distribuidor autorizado en Perú
                  </h3>
                  <p className="mb-4">
                    Digitaliza el desarrollo de prendas, el patronaje y la
                    preparación de la producción con soluciones tecnológicas
                    para el sector moda. Recibe orientación comercial para
                    identificar las herramientas adecuadas para tu operación.
                  </p>
                </div>

                <div>
                  <BtnPrimary to="/audaces">
                    <span>Solicitar asesoría o demostración</span>
                    <ArrowRight size={18} />
                  </BtnPrimary>
                </div>
              </div>
            </div>
          </div>
        </Contenedor>
      </Section2>

      {/* =====================================================
          SECTION 3: SOFTWARE + CAPACITACIÓN + MODAL
          ===================================================== */}
      <Section3>
        <Contenedor>
          <div className="row align-items-center g-4 g-lg-5">
            <div className="col-12 col-lg-5 order-2 order-lg-1">
              <CadPreviewWindow />
            </div>

            <div className="col-12 col-lg-7 order-1 order-lg-2">
              <h2 className="sec3-title">
                Te vendemos el software y te enseñamos a usarlo
              </h2>
              <p className="sec3-desc">
                Una herramienta sin práctica no mejora un proceso. Por eso,
                además de asesorarte en la compra, formamos a quienes van a
                trabajar con ella: patronistas, equipos de taller y estudiantes.
              </p>

              <div className="feature-row">
                <IconBox
                  style={{
                    backgroundColor: 'rgba(124, 196, 250, 0.15)',
                    border: '1px solid rgba(124, 196, 250, 0.35)',
                    color: 'var(--text-sobre-azul-acento)',
                  }}
                >
                  <GraduationCap size={21} />
                </IconBox>
                <div>
                  <h3>Patronistas y profesionales</h3>
                  <p>
                    Programa de especialización con clases en vivo y práctica
                    guiada.
                  </p>
                </div>
              </div>

              <div className="feature-row">
                <IconBox
                  style={{
                    backgroundColor: 'rgba(124, 196, 250, 0.15)',
                    border: '1px solid rgba(124, 196, 250, 0.35)',
                    color: 'var(--text-sobre-azul-acento)',
                  }}
                >
                  <Users size={21} />
                </IconBox>
                <div>
                  <h3>Equipos de talleres y empresas</h3>
                  <p>
                    Capacitación para tu equipo, a coordinar según tu
                    operación.
                  </p>
                </div>
              </div>

              <div className="feature-row">
                <IconBox
                  style={{
                    backgroundColor: 'rgba(124, 196, 250, 0.15)',
                    border: '1px solid rgba(124, 196, 250, 0.35)',
                    color: 'var(--text-sobre-azul-acento)',
                  }}
                >
                  <Building2 size={21} />
                </IconBox>
                <div>
                  <h3>Instituciones educativas</h3>
                  <p>
                    Formación para docentes y estudiantes, a coordinar con tu
                    institución.
                  </p>
                </div>
              </div>

              <div className="d-flex flex-wrap gap-3 mt-4">
                <BtnWhatsapp
                  href={whatsappCapacitacion}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={18} />
                  <span>Consultar capacitación</span>
                </BtnWhatsapp>

                <BtnActionOnBlue type="button" onClick={() => setModalOpen(true)}>
                  <BookOpen size={18} />
                  <span>Ver programas</span>
                </BtnActionOnBlue>
              </div>

              <p className="sec3-disclaimer">
                La formación la imparte DIGIMODA 360 ACADEMY, línea educativa de
                Jacks Business Pro. No es una sede oficial de Audaces.
              </p>
            </div>
          </div>
        </Contenedor>
      </Section3>

      {/* =====================================================
          SECTION 4: ¿POR QUÉ ELEGIRNOS? + BANNER FINAL WHATSAPP
          ===================================================== */}
      <Section4>
        <Contenedor>
          <div className="row g-4 g-lg-5">
            <div className="col-12 col-lg-4">
              <div className="sec4-sticky">
                <h2 className="sec4-title">¿Por qué elegirnos?</h2>
                <p className="sec4-desc">
                  Somos una empresa peruana con oficina en Gamarra. Atendemos de
                  lunes a sábado, en persona o de forma virtual.
                </p>
                <BtnPrimary to="/nosotros">
                  <span>Conocer más sobre nosotros</span>
                </BtnPrimary>
              </div>
            </div>

            <div className="col-12 col-lg-8">
              <div className="row g-4">
                {beneficios.map((item, idx) => (
                  <div className="col-12 col-md-6" key={item.titulo}>
                    <div className="benefit-item">
                      <IconBox
                        className="benefit-icon"
                        style={{
                          backgroundColor: 'var(--bg-alterno)',
                          color: 'var(--bg-dominante)',
                        }}
                      >
                        {item.icon}
                      </IconBox>
                      <div>
                        <h3>{item.titulo}</h3>
                        <p>{item.desc}</p>
                      </div>
                    </div>
                    {idx < beneficios.length - 2 && <hr className="benefit-hr" />}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="cta-banner">
            <div>
              <h3>
                ¿Buscas especializarte o incorporar tecnología a tu empresa?
              </h3>
              <p>Nuestro equipo te orientará según tus objetivos.</p>
            </div>

            <div className="flex-shrink-0 w-100 w-lg-auto">
              <BtnWhatsapp
                href={whatsappGeneral}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={18} />
                <span>Contáctanos por WhatsApp</span>
              </BtnWhatsapp>
            </div>
          </div>
        </Contenedor>
      </Section4>

      {/* =====================================================
          MODAL INFORMATIVO
          ===================================================== */}
      {modalOpen && (
        <>
          <div
            className="modal-backdrop fade show"
            onClick={() => setModalOpen(false)}
          />
          <div
            className="modal fade show d-block"
            tabIndex="-1"
            role="dialog"
            aria-modal="true"
            aria-labelledby="home-info-modal-title"
          >
            <div className="modal-dialog modal-dialog-centered" role="document">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title" id="home-info-modal-title">
                    Hola
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Cerrar"
                    onClick={() => setModalOpen(false)}
                  />
                </div>
                <div className="modal-body">
                  <p className="mb-0">Más adelante se terminará.</p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  )
}