import styled from 'styled-components'
import {
  Sparkles,
  ArrowRight,
  Scissors,
  Layers,
  Scan,
  Box,
  FolderKanban,
  Check,
  MessageCircle,
  Factory,
  PenTool,
  TrendingUp,
  GraduationCap,
} from 'lucide-react'
import { FaWhatsapp } from "react-icons/fa";

import {
  Contenedor,
  BaseSection,
  IconBox,
  BtnOnBlue,
  BtnOutlineOnBlue,
  BtnWhatsapp,
} from '@/components/ui/StyledElements'
import ImagenInicio from '@/components/ui/ImagenInicio'
import ImagenHeroAudaces from '@/assets/images/audaces-hero.webp'
import ImagenAcademia from '@/assets/images/audaces-capacitacion.webp'

/* Helper para generar enlaces directos de WhatsApp por cada necesidad */
const WHATSAPP_NUMBER = '51931807782'
const buildWhatsappUrl = (mensaje) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`

/* =========================================================
   SECTION 1: HERO AUDACES (Imagen más ancha y grande)
   ========================================================= */
const Section1 = styled(BaseSection)`
  background: linear-gradient(160deg, var(--bg-profundo) 0%, var(--bg-dominante) 72%);
  color: var(--text-sobre-azul-cuerpo);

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
    margin-bottom: 1.15rem;
  }

  .hero-desc {
    color: var(--text-sobre-azul-cuerpo);
    font-size: var(--fs-lead);
    line-height: 1.65;
    margin-bottom: 2rem;
    max-width: 54ch;
  }

  /* Hace la ventana de imagen más panorámica y amplia que en Home */
  .audaces-wide-media .cad-frame__media {
    aspect-ratio: 16 / 10;
  }
`

/* =========================================================
   SECTION 2: SOLUCIONES AUDACES (Lista + Botón WhatsApp)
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
    margin-bottom: 0;
  }

  .solution-list {
    display: flex;
    flex-direction: column;
  }

  .solution-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.25rem;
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

    @media (max-width: 575.98px) {
      flex-direction: column;
      align-items: flex-start;
      padding: 1.25rem 0.75rem;
    }
  }

  .solution-row__info {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    flex: 1;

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

/* Botón outline sobre claro para solicitar info de cada solución */
const BtnInfoOutline = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.62rem 1.15rem;
  border-radius: var(--radius-sm);
  background-color: var(--bg-blanco);
  color: var(--bg-dominante);
  border: 1.5px solid var(--borde-sobre-claro);
  font-family: var(--font-body);
  font-size: var(--fs-sm);
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  flex-shrink: 0;
  transition: var(--transition-base);

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }

  &:hover {
    background-color: var(--bg-dominante);
    border-color: var(--bg-dominante);
    color: var(--text-sobre-azul-titulo);
    transform: translateY(-2px);
  }

  @media (max-width: 575.98px) {
    width: 100%;
  }
`

/* =========================================================
   SECTION 3: CAPACITACIÓN EN EL USO DEL SOFTWARE (#003B71)
   ========================================================= */
const Section3 = styled(BaseSection)`
  background-color: var(--bg-dominante);
  color: var(--text-sobre-azul-cuerpo);

  .sec3-title {
    color: var(--text-sobre-azul-titulo);
    font-size: var(--fs-h2);
    margin-bottom: 1rem;
  }

  .sec3-desc {
    color: var(--text-sobre-azul-cuerpo);
    font-size: var(--fs-lead);
    line-height: 1.65;
    margin-bottom: 1.5rem;
  }

  .check-list {
    list-style: none;
    padding: 0;
    margin: 0 0 1.85rem;
    display: flex;
    flex-direction: column;
    gap: 0.85rem;

    li {
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      color: var(--text-sobre-azul-titulo);
      font-size: var(--fs-body);

      svg {
        color: var(--text-sobre-azul-acento);
        width: 20px;
        height: 20px;
        flex-shrink: 0;
        margin-top: 0.15rem;
      }
    }
  }

  /* Imagen panorámica en la columna derecha */
  .sec3-wide-media .cad-frame__media {
    aspect-ratio: 16 / 10;
  }
`

/* =========================================================
   SECTION 4: ¿A QUIÉNES ATENDEMOS? + BANNER DEMOSTRACIÓN
   ========================================================= */
const Section4 = styled(BaseSection)`
  background-color: var(--bg-alterno);

  .sec4-header {
    text-align: center;
    max-width: 680px;
    margin: 0 auto 2.75rem;

    span {
      display: inline-block;
      color: var(--bg-dominante);
      font-size: var(--fs-xs);
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      margin-bottom: 0.45rem;
    }

    h2 {
      color: var(--text-sobre-claro-titulo);
      font-size: var(--fs-h2);
      margin-bottom: 0.65rem;
    }

    p {
      color: var(--text-sobre-claro-cuerpo);
      font-size: var(--fs-lead);
      margin: 0;
    }
  }

  /* Tarjetas limpias de perfiles atendidos */
  .audience-card {
    background-color: var(--bg-blanco);
    border: 1.5px solid var(--borde-sobre-claro);
    border-radius: var(--radius-md);
    padding: 1.45rem;
    height: 100%;
    display: flex;
    align-items: flex-start;
    gap: 0.95rem;
    box-shadow: var(--shadow-card);
    transition: var(--transition-base);

    &:hover {
      transform: translateY(-3px);
      border-color: var(--bg-dominante);
      box-shadow: var(--shadow-card-hover);

      .audience-icon {
        background-color: var(--bg-dominante);
        color: var(--text-sobre-azul-titulo);
      }
    }

    h3 {
      color: var(--text-sobre-claro-titulo);
      font-size: 1.02rem;
      font-weight: 700;
      margin-bottom: 0.25rem;
    }

    p {
      color: var(--text-sobre-claro-cuerpo);
      font-size: var(--fs-sm);
      line-height: 1.5;
      margin: 0;
    }
  }

  /* Banner final de solicitud de demostración */
  .demo-banner {
    margin-top: 64px;
    background: linear-gradient(
      135deg,
      var(--bg-profundo) 0%,
      var(--bg-dominante) 55%,
      #0284c7 100%
    );
    border: 1px solid var(--borde-sobre-azul);
    border-radius: var(--radius-lg);
    padding: 3rem 2.25rem;
    text-align: center;
    box-shadow: var(--shadow-card-hover);

    h3 {
      color: var(--text-sobre-azul-titulo);
      font-size: var(--fs-h2);
      font-weight: 800;
      margin-bottom: 0.5rem;
    }

    p {
      color: var(--text-sobre-azul-cuerpo);
      font-size: var(--fs-lead);
      max-width: 54ch;
      margin: 0 auto 1.85rem;
    }

    .demo-banner__actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.9rem;
    }

    @media (max-width: 767.98px) {
      margin-top: 48px;
      padding: 2.25rem 1.35rem;
    }
  }
`

export default function AudacesPage() {
  const soluciones = [
    {
      icon: <Scissors size={21} />,
      titulo: 'Audaces Patrones (Patronaje Digital)',
      desc: 'Creación, modificación y escalado multi-talla de moldes con precisión industrial y ahorro de tiempo en desarrollo.',
      wsspMsg:
        'Hola Jacks Business Pro, deseo solicitar información sobre Audaces Patrones (Patronaje Digital).',
    },
    {
      icon: <Layers size={21} />,
      titulo: 'Audaces Tizada (Optimización de Corte)',
      desc: 'Acomodo automático e inteligente de piezas para maximizar el aprovechamiento de tela y reducir mermas.',
      wsspMsg:
        'Hola Jacks Business Pro, deseo solicitar información sobre Audaces Tizada para optimización de corte.',
    },
    {
      icon: <Scan size={21} />,
      titulo: 'Audaces Digiflash (Digitalización Rápida)',
      desc: 'Captura y digitalización de moldes físicos en segundos mediante fotografía calibrada sin mesas digitadoras.',
      wsspMsg:
        'Hola Jacks Business Pro, deseo solicitar información sobre Audaces Digiflash para digitalización de moldes.',
    },
    {
      icon: <Box size={21} />,
      titulo: 'Audaces 3D (Simulación Virtual)',
      desc: 'Visualización realista de caída, texturas y prototipos virtuales antes de cortar tela o confeccionar muestras.',
      wsspMsg:
        'Hola Jacks Business Pro, deseo solicitar información sobre Audaces 3D para simulación virtual de prendas.',
    },
    {
      icon: <FolderKanban size={21} />,
      titulo: 'Audaces Idea (Fichas Técnicas y Costos)',
      desc: 'Estandarización del desarrollo de colecciones, fichas técnicas integradas y cálculo exacto de consumo de insumos.',
      wsspMsg:
        'Hola Jacks Business Pro, deseo solicitar información sobre Audaces Idea y gestión de colecciones.',
    },
  ]

  const perfilesAtendidos = [
    {
      icon: <Factory size={21} />,
      titulo: 'Empresas de confección',
      desc: 'Estandarización de moldería y reducción de merma textil en producción continua.',
    },
    {
      icon: <Scissors size={21} />,
      titulo: 'Talleres de producción',
      desc: 'Tizados rápidos y mayor precisión para cumplir entregas sin retrabajos.',
    },
    {
      icon: <Sparkles size={21} />,
      titulo: 'Marcas de moda',
      desc: 'Desarrollo ágil de colecciones, fichas técnicas y prototipado virtual.',
    },
    {
      icon: <PenTool size={21} />,
      titulo: 'Patronistas independientes',
      desc: 'Velocidad en escalado multi-talla y entrega profesional de archivos CAD.',
    },
    {
      icon: <TrendingUp size={21} />,
      titulo: 'Emprendedores textiles',
      desc: 'Base tecnológica escalable para lanzar y producir tus primeras colecciones.',
    },
    {
      icon: <GraduationCap size={21} />,
      titulo: 'Instituciones educativas',
      desc: 'Equipamiento de laboratorios y actualización docente con software de industria.',
    },
  ]

  const wsspCapacitacionEquipo = buildWhatsappUrl(
    'Hola DIGIMODA 360 ACADEMY, deseo consultar sobre la capacitación en el uso del software Audaces para mi equipo.'
  )

  const wsspAsesorAudaces = buildWhatsappUrl(
    'Hola Jacks Business Pro, me gustaría hablar con un asesor comercial sobre las soluciones Audaces.'
  )

  return (
    <>
      {/* =====================================================
          SECTION 1: HERO SOLUCIONES AUDACES
          ===================================================== */}
      <Section1>
        <Contenedor>
          <div className="row align-items-center g-4 g-lg-5">
            <div className="col-12 col-lg-6">
              <div className="hero-badge">
                <Sparkles size={16} />
                <span>Distribuidor autorizado de Audaces en Perú</span>
              </div>

              <h1 className="hero-title">
                Tecnología especializada para tu empresa
              </h1>

              <p className="hero-desc">
                Ayudamos a profesionales, empresas de confección e instituciones
                educativas a identificar soluciones digitales adecuadas para sus
                procesos y objetivos. Digitaliza el patronaje, optimiza la
                preparación del corte y explora herramientas para el desarrollo
                y visualización de prendas.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <BtnOnBlue to="/contacto">
                  <span>Solicitar demostración</span>
                  <ArrowRight size={18} />
                </BtnOnBlue>
              </div>
            </div>

            {/* Columna derecha más amplia (col-lg-6) con aspecto panorámico */}
            <div className="col-12 col-lg-6 audaces-wide-media">
              <ImagenInicio
                src={ImagenHeroAudaces}
                eager
                caption="Suite CAD Audaces • Patronaje, Tizado y 3D"
              />
            </div>
          </div>
        </Contenedor>
      </Section1>

      {/* =====================================================
          SECTION 2: SOLUCIONES QUE OFRECE + WHATSAPP POR ITEM
          ===================================================== */}
      <Section2>
        <Contenedor>
          <div className="row g-4 g-lg-5">
            {/* Columna izquierda con introducción clara */}
            <div className="col-12 col-lg-4">
              <div className="sec2-sticky">
                <span className="sec2-eyebrow">Ecosistema Digital</span>
                <h2 className="sec2-title">
                  Soluciones Audaces para cada etapa
                </h2>
                <p className="sec2-desc">
                  Integra herramientas diseñadas para agilizar el desarrollo de
                  prendas y aprovechar mejor cada metro de tela. Elige la
                  herramienta de tu interés para recibir asesoría directa.
                </p>
              </div>
            </div>

            {/* Columna derecha: Lista de 5 soluciones con botón a WhatsApp */}
            <div className="col-12 col-lg-8">
              <div className="solution-list">
                {soluciones.map((item) => (
                  <div className="solution-row" key={item.titulo}>
                    <div className="solution-row__info">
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

                    <BtnInfoOutline
                      href={buildWhatsappUrl(item.wsspMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>Solicitar información</span>
                      <ArrowRight size={16} />
                    </BtnInfoOutline>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Contenedor>
      </Section2>

      {/* =====================================================
          SECTION 3: CAPACITACIÓN EN EL USO DEL SOFTWARE
          ===================================================== */}
      <Section3>
        <Contenedor>
          <div className="row align-items-center g-4 g-lg-5">
            <div className="col-12 col-lg-6">
              <h2 className="sec3-title">
                Capacitación en el uso del software
              </h2>
              <p className="sec3-desc">
                Un software rinde cuando el equipo sabe usarlo. A través de
                DIGIMODA 360 ACADEMY formamos a patronistas, equipos de
                producción y estudiantes en el manejo de las herramientas.
              </p>

              <ul className="check-list">
                <li>
                  <Check />
                  <span>Clases en vivo con profesionales del sector.</span>
                </li>
                <li>
                  <Check />
                  <span>Práctica guiada sobre los programas habilitados.</span>
                </li>
                <li>
                  <Check />
                  <span>
                    Capacitaciones para equipos e instituciones, a coordinar.
                  </span>
                </li>
              </ul>

              <div className="d-flex flex-wrap gap-3">
                <BtnWhatsapp
                  href={wsspCapacitacionEquipo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaWhatsapp size={18} />
                  <span>Consultar capacitación para mi equipo</span>
                </BtnWhatsapp>

                <BtnOutlineOnBlue to="/academia">
                  <span>Ver la academia</span>
                </BtnOutlineOnBlue>
              </div>
            </div>

            <div className="col-12 col-lg-6 sec3-wide-media">
              <ImagenInicio
                src={ImagenAcademia}
                floating={false}
                caption="Formación Práctica • DIGIMODA 360 ACADEMY"
              />
            </div>
          </div>
        </Contenedor>
      </Section3>

      {/* =====================================================
          SECTION 4: ¿A QUIÉNES ATENDEMOS? + BANNER DEMOSTRACIÓN
          ===================================================== */}
      <Section4>
        <Contenedor>
          <div className="sec4-header">
            <span>Alcance Comercial y Académico</span>
            <h2>¿A quiénes acompañamos?</h2>
            <p>
              Adaptamos la configuración de licencias y el plan de capacitación
              según el tamaño y ritmo de tu operación.
            </p>
          </div>

          <div className="row g-3 g-md-4">
            {perfilesAtendidos.map((perfil) => (
              <div className="col-12 col-sm-6 col-lg-4" key={perfil.titulo}>
                <div className="audience-card">
                  <IconBox
                    className="audience-icon"
                    style={{
                      backgroundColor: 'var(--bg-alterno)',
                      color: 'var(--bg-dominante)',
                    }}
                  >
                    {perfil.icon}
                  </IconBox>
                  <div>
                    <h3>{perfil.titulo}</h3>
                    <p>{perfil.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Banner final de solicitud de demostración */}
          <div className="demo-banner">
            <h3>Solicita una demostración</h3>
            <p>
              Te orientamos para elegir la solución adecuada para tu operación.
            </p>

            <div className="demo-banner__actions">
              <BtnOnBlue to="/contacto">
                <span>Solicitar demostración</span>
              </BtnOnBlue>

              <BtnOutlineOnBlue to="/contacto">
                <span>Solicitar cotización</span>
              </BtnOutlineOnBlue>

              <BtnWhatsapp
                href={wsspAsesorAudaces}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp size={18} />
                <span>Hablar con un asesor</span>
              </BtnWhatsapp>
            </div>
          </div>
        </Contenedor>
      </Section4>
    </>
  )
}