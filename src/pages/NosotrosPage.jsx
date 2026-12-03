import styled from 'styled-components'
import {
  Building2,
  Target,
  Eye,
  Lightbulb,
  Users,
  ShieldCheck,
  BookOpen,
  Award,
  ArrowRight,
  MessageCircle,
} from 'lucide-react'
import { LazyLoadImage } from 'react-lazy-load-image-component'
import { FaWhatsapp } from "react-icons/fa";

import {
  Contenedor,
  BaseSection,
  IconBox,
  BtnPrimary,
  BtnWhatsapp,
} from '@/components/ui/StyledElements'
import MarcoVisualUniversal from '@/components/ui/ImagenInicio'
import NosotrosHero from '@/assets/images/Nosotros-hero.webp'
import placeholderGeneralImg from '@/assets/images/Nosotros-hero.webp'
import gamarra from '@/assets/images/Oficina-gamarra.webp'
import tizado from '@/assets/images/Tizado.webp'
import ambienteCapacitacion from '@/assets/images/Ambiente.webp'

/* =========================================================
   SECTION 1: QUIÉNES SOMOS (Texto + Imagen lateral)
   ========================================================= */
const Section1 = styled(BaseSection)`
  background-color: var(--bg-blanco);
  color: var(--text-sobre-claro-cuerpo);

  .about-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.38rem 0.95rem;
    border-radius: var(--radius-pill);
    background-color: var(--bg-alterno);
    border: 1px solid var(--borde-sobre-claro);
    color: var(--bg-dominante);
    font-size: var(--fs-xs);
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 1.15rem;

    svg {
      width: 15px;
      height: 15px;
      flex-shrink: 0;
    }
  }

  .about-title {
    color: var(--text-sobre-claro-titulo);
    font-size: var(--fs-h1);
    font-weight: 800;
    margin-bottom: 1.15rem;
  }

  .about-lead {
    color: var(--text-sobre-claro-titulo);
    font-size: var(--fs-lead);
    font-weight: 600;
    line-height: 1.55;
    margin-bottom: 1rem;
  }

  .about-desc {
    color: var(--text-sobre-claro-cuerpo);
    font-size: var(--fs-body);
    line-height: 1.7;
    margin-bottom: 1.85rem;
  }

  .about-media-box .cad-frame__media {
    aspect-ratio: 4 / 3;
  }
`

/* =========================================================
   SECTION 2: MISIÓN Y VISIÓN (#003B71 DOMINANTE)
   ========================================================= */
const Section2 = styled(BaseSection)`
  background-color: var(--bg-dominante);
  color: var(--text-sobre-azul-cuerpo);

  .mv-card {
    border-radius: var(--radius-lg);
    padding: 2.35rem;
    height: 100%;
    display: flex;
    align-items: flex-start;
    gap: 1.25rem;
    box-shadow: 0 18px 40px rgba(8, 18, 32, 0.28);
    transition: var(--transition-base);

    &:hover {
      transform: translateY(-4px);
    }

    h2 {
      color: var(--text-sobre-azul-titulo);
      font-size: var(--fs-h3);
      font-weight: 800;
      margin-bottom: 0.6rem;
    }

    p {
      color: var(--text-sobre-azul-titulo);
      font-size: var(--fs-body);
      line-height: 1.65;
      margin: 0;
      opacity: 0.94;
    }

    @media (max-width: 575.98px) {
      flex-direction: column;
      padding: 1.65rem;
      gap: 1rem;
    }
  }

  /* Tarjeta izquierda: Misión (acento celeste vibrante) */
  .mv-card--mision {
    background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
    border: 1px solid rgba(255, 255, 255, 0.25);
  }

  /* Tarjeta derecha: Visión (azul profundo elegante) */
  .mv-card--vision {
    background-color: var(--bg-profundo);
    border: 1px solid var(--borde-sobre-azul);
  }

  .mv-icon-circle {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.14);
    border: 1px solid rgba(255, 255, 255, 0.32);
    color: var(--text-sobre-azul-titulo);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;

    svg {
      width: 24px;
      height: 24px;
    }
  }
`

/* =========================================================
   SECTION 3: NUESTROS VALORES (Contraste nítido sobre blanco)
   ========================================================= */
const Section3 = styled(BaseSection)`
  background-color: var(--bg-blanco);
  color: var(--text-sobre-claro-cuerpo);

  .sec3-sticky {
    @media (min-width: 992px) {
      position: sticky;
      top: 6.5rem;
    }
  }

  .sec3-eyebrow {
    display: inline-block;
    color: var(--bg-dominante);
    font-size: var(--fs-xs);
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin-bottom: 0.5rem;
  }

  .sec3-title {
    color: var(--text-sobre-claro-titulo);
    font-size: var(--fs-h2);
    margin-bottom: 0.85rem;
  }

  .sec3-desc {
    color: var(--text-sobre-claro-cuerpo);
    font-size: var(--fs-lead);
    line-height: 1.65;
    margin: 0;
  }

  .value-item {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    padding: 1.25rem;
    height: 100%;
    border-radius: var(--radius-md);
    border: 1px solid var(--borde-sobre-claro);
    background-color: var(--bg-blanco);
    transition: var(--transition-base);

    &:hover {
      background-color: var(--bg-alterno);
      border-color: var(--bg-dominante);
      transform: translateY(-2px);
    }

    h3 {
      color: var(--text-sobre-claro-titulo);
      font-size: 1.06rem;
      font-weight: 700;
      margin-bottom: 0.3rem;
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
   SECTION 4: RESPALDO INSTITUCIONAL + GALERÍA DE 3 ESPACIOS
   ========================================================= */
const Section4 = styled(BaseSection)`
  background-color: var(--bg-dominante);
  color: var(--text-sobre-azul-cuerpo);

  .sec4-header {
    text-align: center;
    max-width: 760px;
    margin: 0 auto 2.5rem;

    h2 {
      color: var(--text-sobre-azul-titulo);
      font-size: var(--fs-h2);
      font-weight: 800;
      margin-bottom: 1.5rem;
    }
  }

  .client-pills {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.75rem;
    margin-bottom: 1rem;
  }

  .client-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.6rem 1.15rem;
    border-radius: var(--radius-sm);
    background-color: var(--bg-profundo);
    border: 1px solid var(--borde-sobre-azul);
    color: var(--text-sobre-azul-titulo);
    font-size: var(--fs-sm);
    font-weight: 600;

    svg {
      width: 16px;
      height: 16px;
      color: var(--text-sobre-azul-acento);
      flex-shrink: 0;
    }

    @media (max-width: 575.98px) {
      width: 100%;
      justify-content: center;
    }
  }

  .client-disclaimer {
    color: var(--text-sobre-azul-acento);
    font-size: var(--fs-xs);
    opacity: 0.9;
    margin: 0;
  }

  /* Tarjetas de las 3 fotografías */
  .gallery-card {
    background-color: var(--bg-dominante-elevado);
    border: 1px solid var(--borde-sobre-azul);
    border-radius: var(--radius-md);
    overflow: hidden;
    height: 100%;
    display: flex;
    flex-direction: column;
    box-shadow: 0 14px 32px rgba(8, 18, 32, 0.28);
    transition: var(--transition-base);

    &:hover {
      transform: translateY(-4px);
      border-color: var(--text-sobre-azul-acento);

      .gallery-card__media img {
        transform: scale(1.04);
      }
    }
  }

  .gallery-card__media {
    width: 100%;
    aspect-ratio: 16 / 10;
    background-color: var(--bg-profundo);
    overflow: hidden;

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

  .gallery-card__body {
    padding: 1.15rem 1.25rem;

    h3 {
      color: var(--text-sobre-azul-titulo);
      font-size: 1.02rem;
      font-weight: 700;
      margin-bottom: 0.25rem;
    }

    p {
      color: var(--text-sobre-azul-cuerpo);
      font-size: var(--fs-sm);
      line-height: 1.5;
      margin: 0;
    }
  }
`

export default function NosotrosPage() {
  const valores = [
    {
      icon: <Lightbulb size={21} />,
      titulo: 'Innovación aplicada',
      desc: 'Acercamos herramientas digitales modernas que optimizan los procesos reales de diseño, patronaje y corte.',
    },
    {
      icon: <Users size={21} />,
      titulo: 'Cercanía y acompañamiento',
      desc: 'Escuchamos las necesidades de cada taller, empresa o estudiante para ofrecer orientación clara y práctica.',
    },
    {
      icon: <ShieldCheck size={21} />,
      titulo: 'Respaldo y compromiso',
      desc: 'Trabajamos con transparencia como distribuidor autorizado de Audaces y soporte presencial en Perú.',
    },
    {
      icon: <BookOpen size={21} />,
      titulo: 'Excelencia formativa',
      desc: 'Impulsamos el aprendizaje continuo mediante práctica guiada y actualización constante del sector textil.',
    },
  ]

  const instituciones = [
    'Fe y Alegría',
    'ITP (Instituto Tecnológico de la Producción)',
    'UNE (Universidad Nacional de Educación)',
  ]

  const galeriaEspacios = [
    {
      imagen: gamarra,
      titulo: 'Oficina en Gamarra',
      desc: 'Atención comercial y asesoría personalizada en Golden Plaza, piso 14, La Victoria.',
    },
    {
      imagen: tizado,
      titulo: 'Tizado en software',
      desc: 'Optimización digital de corte y aprovechamiento textil mediante soluciones Audaces.',
    },
    {
      imagen: ambienteCapacitacion,
      titulo: 'Ambiente de capacitación',
      desc: 'Formación práctica guiada para patronistas, equipos de taller y estudiantes.',
    },
  ]

  const whatsappContacto =
    'https://wa.me/51931807782?text=' +
    encodeURIComponent(
      'Hola Jacks Business Pro, me gustaría conocer más sobre sus soluciones Audaces y programas en DIGIMODA 360 ACADEMY.'
    )

  return (
    <>
      {/* =====================================================
          SECTION 1: QUIÉNES SOMOS (Texto + Imagen al lado)
          ===================================================== */}
      <Section1>
        <Contenedor>
          <div className="row align-items-center g-4 g-lg-5">
            <div className="col-12 col-lg-6">
              <div className="about-eyebrow">
                <Building2 />
                <span>Jacks Business Pro • Perú</span>
              </div>

              <h1 className="about-title">Quiénes somos</h1>

              <p className="about-lead">
                Conectamos la tecnología digital y la formación especializada
                con el corazón de la industria textil y de confección en Perú.
              </p>

              <p className="about-desc">
                Somos una empresa peruana con oficina en Gamarra dedicada a
                modernizar los procesos de desarrollo de prendas. Como
                distribuidor autorizado de Audaces y a través de nuestra línea
                educativa DIGIMODA 360 ACADEMY, acompañamos a patronistas,
                talleres, marcas e instituciones educativas desde la adquisición
                del software hasta su dominio práctico en producción.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <BtnPrimary to="/contacto">
                  <span>Contáctanos</span>
                  <ArrowRight size={18} />
                </BtnPrimary>

                <BtnWhatsapp
                  href={whatsappContacto}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaWhatsapp size={18} />
                  <span>Hablar por WhatsApp</span>
                </BtnWhatsapp>
              </div>
            </div>

            <div className="col-12 col-lg-6 about-media-box">
              <MarcoVisualUniversal
                image={NosotrosHero}
                alt="Jacks Business Pro • Tecnología y Formación Textil"
                caption="Jacks Business Pro • Tecnología y Formación Textil"
                eager
              />
            </div>
          </div>
        </Contenedor>
      </Section1>

      {/* =====================================================
          SECTION 2: MISIÓN Y VISIÓN
          ===================================================== */}
      <Section2>
        <Contenedor>
          <div className="row g-4 align-items-stretch">
            <div className="col-12 col-lg-6">
              <article className="mv-card mv-card--mision">
                <div className="mv-icon-circle" aria-hidden="true">
                  <Target />
                </div>
                <div>
                  <h2>Misión</h2>
                  <p>
                    Impulsar la competitividad del sector moda y confección
                    mediante el acceso a tecnología especializada, asesoría
                    comercial y formación práctica de calidad[cite: 18].
                  </p>
                </div>
              </article>
            </div>

            <div className="col-12 col-lg-6">
              <article className="mv-card mv-card--vision">
                <div className="mv-icon-circle" aria-hidden="true">
                  <Eye />
                </div>
                <div>
                  <h2>Visión</h2>
                  <p>
                    Consolidarnos como una empresa referente en Perú en la
                    integración de tecnología y formación especializada para la
                    industria de la moda[cite: 18].
                  </p>
                </div>
              </article>
            </div>
          </div>
        </Contenedor>
      </Section2>

      {/* =====================================================
          SECTION 3: NUESTROS VALORES
          ===================================================== */}
      <Section3>
        <Contenedor>
          <div className="row g-4 g-lg-5">
            <div className="col-12 col-lg-4">
              <div className="sec3-sticky">
                <span className="sec3-eyebrow">Nuestra Cultura</span>
                <h2 className="sec3-title">Nuestros valores</h2>
                <p className="sec3-desc">
                  Cada proyecto comercial y programa académico se sostiene en
                  principios claros orientados a generar resultados reales en tu
                  taller o carrera profesional.
                </p>
              </div>
            </div>

            <div className="col-12 col-lg-8">
              <div className="row g-3 g-md-4 align-items-stretch">
                {valores.map((valor) => (
                  <div className="col-12 col-md-6" key={valor.titulo}>
                    <div className="value-item">
                      <IconBox
                        $size="46px"
                        $iconSize="22px"
                        style={{
                          backgroundColor: 'var(--bg-dominante)',
                          color: 'var(--text-sobre-azul-titulo)',
                        }}
                      >
                        {valor.icon}
                      </IconBox>
                      <div>
                        <h3>{valor.titulo}</h3>
                        <p>{valor.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Contenedor>
      </Section3>

      {/* =====================================================
          SECTION 4: INSTITUCIONES + 3 IMÁGENES CON DESCRIPCIÓN
          ===================================================== */}
      <Section4>
        <Contenedor>
          <div className="sec4-header">
            <h2>Instituciones y empresas que confían en nuestras soluciones</h2>

            <div className="client-pills">
              {instituciones.map((nombre) => (
                <span className="client-pill" key={nombre}>
                  <Award />
                  <span>{nombre}</span>
                </span>
              ))}
            </div>

            <p className="client-disclaimer">
              Referencia institucional: clientes directos de Jacks Business Pro.
              Esta sección no hace referencia a usuarios globales de Audaces[cite: 18].
            </p>
          </div>

          <div className="row g-4 align-items-stretch">
            {galeriaEspacios.map((item) => (
              <div className="col-12 col-md-4" key={item.titulo}>
                <article className="gallery-card">
                  <div className="gallery-card__media">
                    <LazyLoadImage
                      src={item.imagen}
                      alt={item.titulo}
                      effect="opacity"
                      decoding="async"
                    />
                  </div>
                  <div className="gallery-card__body">
                    <h3>{item.titulo}</h3>
                    <p>{item.desc}</p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </Contenedor>
      </Section4>
    </>
  )
}