import { useState } from 'react'
import styled, { keyframes } from 'styled-components'
import {
    Clock,
    Calendar,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    MessageCircle,
    ArrowRight,
    Cpu,
} from 'lucide-react'
import { BtnPrimary, BtnWhatsapp } from '@/components/ui/StyledElements'
import { FaWhatsapp } from "react-icons/fa";


/* ============================================================================
   DATA OFICIAL EXTRAÍDA DEL BROCHURE (DIGIMODA 360 ACADEMY)
   ============================================================================ */
export const PROGRAMA_ACADEMIA_DATA = {
    titulo: 'Especialización en Patronaje Digital con Audaces',
    academia: 'DIGIMODA 360 ACADEMY • Malla Curricular',
    resumen: 'Tres módulos de 30 horas, cada uno con 12 sesiones de 2 h 30 min.',
    badges: ['3 módulos', '90 horas', '3 meses', '100% Virtual en vivo'],
    herramientas: [
        'Audaces Patrones v26',
        'Audaces Tizada v26',
        'Audaces LooksMaker IA',
        'Audaces DigiFlash',
        'Audaces 3D',
    ],
    modulos: [
        {
            id: 1,
            numero: '01',
            etiqueta: 'HITO 01 • BASE DIGITAL',
            titulo: 'Patronaje digital esencial con Audaces',
            subtitulo:
                'Domina las herramientas digitales y transforma tu manera de desarrollar patrones.',
            horas: '30 horas',
            sesiones: '12 sesiones (2h 30m c/u)',
            temas: [
                'Entorno digital y herramientas de construcción de patrones.',
                'Desarrollo, edición y transformación de patrones.',
                'Industrialización de patrones y aplicación de costuras.',
                'Desarrollo y manipulación de pinzas y pliegues.',
                'Marcaciones, piquetes y referencias de producción.',
                'Fundamentos y configuración del escalado digital.',
                'Técnicas de escalado y manipulación de tallas.',
                'Control de medidas y validación de patrones.',
                'Gestión de modelos y preparación para la producción.',
                'Fundamentos de tizada digital y configuración de telas.',
                'Tizada automática y optimización del consumo textil.',
                'Técnicas complementarias de tizada e informes de producción.',
            ],
        },
        {
            id: 2,
            numero: '02',
            etiqueta: 'HITO 02 • APLICACIÓN PRÁCTICA',
            titulo: 'Especialización en patronaje digital de polos',
            subtitulo:
                'Del conocimiento de las herramientas al desarrollo de prendas reales.',
            horas: '30 horas',
            sesiones: '12 sesiones (2h 30m c/u)',
            temas: [
                'Fundamentos del patronaje en tejido de punto.',
                'Características textiles, elasticidad y encogimiento.',
                'Interpretación de diseños y tablas de medidas.',
                'Construcción del patrón base de polo femenino.',
                'Construcción del patrón base de polo masculino.',
                'Desarrollo de mangas y control de sisas.',
                'Desarrollo de escotes y cuellos básicos.',
                'Transformación de patrones y variaciones de siluetas.',
                'Control de medidas, proporciones y holguras.',
                'Industrialización de patrones para la confección.',
                'Escalado industrial de polos básicos.',
                'Desarrollo de un proyecto integrador de patronaje digital.',
            ],
        },
        {
            id: 3,
            numero: '03',
            etiqueta: 'HITO 03 • PRODUCCIÓN INDUSTRIAL',
            titulo: 'Especialización avanzada en patronaje digital de polos',
            subtitulo:
                'Transforma tus diseños en productos preparados para la producción industrial.',
            horas: '30 horas',
            sesiones: '12 sesiones (2h 30m c/u)',
            temas: [
                'Interpretación técnica de diseños y tendencias.',
                'Transformación avanzada de patrones base.',
                'Desarrollo de polos oversize.',
                'Desarrollo de polos con mangas raglán.',
                'Desarrollo de polos con cuello camisero y pechera.',
                'Desarrollo de cortes, combinaciones y variantes de diseño.',
                'Técnicas de escalado de modelos especiales.',
                'Industrialización avanzada de patrones.',
                'Simulación y validación virtual con Audaces 3D.',
                'Elaboración de fichas técnicas de producción.',
                'Optimización de tizadas y consumo textil.',
                'Desarrollo y presentación del proyecto final de especialización.',
            ],
        },
    ],
}

/* ============================================================================
   STYLED COMPONENTS
   ============================================================================ */
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
`

const pulseRing = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(2, 132, 199, 0.45); }
  70% { box-shadow: 0 0 0 11px rgba(2, 132, 199, 0); }
  100% { box-shadow: 0 0 0 0 rgba(2, 132, 199, 0); }
`

const RoadmapSection = styled.div`
  background-color: var(--bg-alterno, #eaf0f6);
  padding: 1.5rem 1.75rem 1.35rem;
  border-bottom: 1px solid var(--borde-sobre-claro, #cbd5e1);

  @media (max-width: 767.98px) {
    padding: 1.15rem;
  }
`

const DesktopTrack = styled.div`
  position: relative;
  height: 210px;
  width: 100%;
  max-width: 920px;
  margin: 0 auto;

  @media (max-width: 767.98px) {
    display: none;
  }
`

const SvgRoad = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
`

const EndpointNode = styled.div`
  position: absolute;
  top: ${(props) => props.$top};
  left: ${(props) => props.$left};
  transform: translate(-50%, -50%);
  background-color: ${(props) =>
        props.$isGoal ? 'var(--estado-exito, #0d9488)' : 'var(--bg-profundo, #152334)'};
  color: #ffffff;
  font-family: var(--font-heading, 'Archivo', sans-serif);
  font-weight: 700;
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  width: 66px;
  height: 66px;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  line-height: 1.15;
  border: 4px solid #ffffff;
  box-shadow: var(--shadow-card);
  z-index: 2;
`

const MilestoneNodeBtn = styled.button`
  position: absolute;
  top: ${(props) => props.$top};
  left: ${(props) => props.$left};
  transform: translate(-50%, -50%);
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 195px;
  text-align: center;
  transition: transform 0.2s ease;

  &:hover {
    transform: translate(-50%, -53%);
  }
`

const NodeCircle = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background-color: ${(props) =>
        props.$active ? 'var(--academia-acento, #0284c7)' : 'var(--bg-dominante, #003b71)'};
  color: #ffffff;
  font-family: var(--font-heading, 'Archivo', sans-serif);
  font-weight: 800;
  font-size: 1.15rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 4px solid #ffffff;
  box-shadow: 0 6px 16px rgba(0, 59, 113, 0.22);
  transition: var(--transition-base);
  animation: ${(props) => (props.$active ? pulseRing : 'none')} 2s infinite;

  ${MilestoneNodeBtn}:hover & {
    background-color: var(--academia-acento, #0284c7);
  }
`

const NodeLabelBox = styled.div`
  margin-top: 0.45rem;
  background-color: ${(props) =>
        props.$active ? 'var(--bg-dominante, #003b71)' : 'var(--bg-blanco, #ffffff)'};
  color: ${(props) =>
        props.$active
            ? 'var(--text-sobre-azul-titulo, #ffffff)'
            : 'var(--text-sobre-claro-titulo, #152334)'};
  border: 1.5px solid
    ${(props) =>
        props.$active ? 'var(--bg-dominante, #003b71)' : 'var(--borde-sobre-claro, #cbd5e1)'};
  border-radius: var(--radius-sm, 0.5rem);
  padding: 0.35rem 0.6rem;
  box-shadow: var(--shadow-card);
  transition: var(--transition-base);
  width: 100%;

  .node-mod {
    display: block;
    font-size: 0.68rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: ${(props) =>
        props.$active ? 'var(--text-sobre-azul-acento, #7cc4fa)' : 'var(--academia-acento, #0284c7)'};
  }

  .node-title {
    display: block;
    font-size: 0.77rem;
    font-weight: 700;
    line-height: 1.2;
    margin-top: 2px;
  }
`

const MobileTrack = styled.div`
  display: none;

  @media (max-width: 767.98px) {
    display: flex;
    flex-direction: column;
    gap: 0.7rem;
    position: relative;
    padding-left: 1.75rem;

    &::before {
      content: '';
      position: absolute;
      left: 13px;
      top: 16px;
      bottom: 16px;
      width: 4px;
      background-image: linear-gradient(
        to bottom,
        var(--bg-dominante) 55%,
        transparent 55%
      );
      background-size: 4px 14px;
    }
  }
`

const MobileStepBtn = styled.button`
  position: relative;
  text-align: left;
  background-color: ${(props) =>
        props.$active ? 'var(--bg-dominante, #003b71)' : 'var(--bg-blanco, #ffffff)'};
  color: ${(props) =>
        props.$active
            ? 'var(--text-sobre-azul-titulo, #ffffff)'
            : 'var(--text-sobre-claro-titulo, #152334)'};
  border: 1.5px solid
    ${(props) =>
        props.$active ? 'var(--bg-dominante, #003b71)' : 'var(--borde-sobre-claro, #cbd5e1)'};
  border-radius: var(--radius-md, 0.75rem);
  padding: 0.7rem 0.95rem;
  cursor: pointer;
  transition: var(--transition-base);
  box-shadow: var(--shadow-card);

  &::before {
    content: '${(props) => props.$num}';
    position: absolute;
    left: -1.75rem;
    top: 50%;
    transform: translateY(-50%);
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background-color: ${(props) =>
        props.$active ? 'var(--academia-acento, #0284c7)' : 'var(--bg-dominante, #003b71)'};
    color: #ffffff;
    font-size: 0.75rem;
    font-weight: 800;
    display: grid;
    place-items: center;
    border: 2px solid #ffffff;
  }
`

const DetailBody = styled.div`
  padding: 1.5rem 1.75rem;
  animation: ${fadeIn} 0.22s ease;

  @media (max-width: 575.98px) {
    padding: 1.15rem;
  }
`

const ModuleHeroBox = styled.div`
  background-color: var(--bg-alterno, #eaf0f6);
  border-left: 5px solid var(--academia-acento, #0284c7);
  border-radius: var(--radius-md, 0.75rem);
  padding: 1.1rem 1.3rem;
  margin-bottom: 1.25rem;
`

const TopicCard = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  padding: 0.55rem 0.75rem;
  border-radius: var(--radius-sm, 0.5rem);
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  height: 100%;
  transition: var(--transition-base);

  &:hover {
    border-color: var(--audaces-borde, #bae6fd);
    background-color: #f0f9ff;
  }
`

const TopicNum = styled.span`
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  border-radius: 6px;
  background-color: var(--bg-dominante, #003b71);
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 700;
  display: grid;
  place-items: center;
  margin-top: 2px;
`

const BottomBar = styled.div`
  background-color: #f8fafc;
  border-top: 1px solid var(--borde-sobre-claro, #cbd5e1);
  padding: 1rem 1.75rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;

  @media (max-width: 575.98px) {
    padding: 0.9rem 1.15rem;
  }
`

export default function RutaModulosAcademia({ onCloseModal }) {
    const [activeModuloId, setActiveModuloId] = useState(1)

    const moduloActual =
        PROGRAMA_ACADEMIA_DATA.modulos.find((m) => m.id === activeModuloId) ||
        PROGRAMA_ACADEMIA_DATA.modulos[0]

    const posicionesDesktop = [
        { top: '58%', left: '26%' },
        { top: '38%', left: '51%' },
        { top: '58%', left: '75%' },
    ]

    const whatsappPrograma =
        'https://wa.me/51931807782?text=' +
        encodeURIComponent(
            `Hola DIGIMODA 360 ACADEMY, deseo más información sobre la Especialización en Patronaje Digital con Audaces (me interesa el Módulo ${moduloActual.numero}).`
        )

    return (
        <div>
            {/* 1. ROADMAP INTERACTIVO */}
            <RoadmapSection>
                <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
                    <p
                        className="mb-0"
                        style={{
                            fontSize: 'var(--fs-sm)',
                            color: 'var(--text-sobre-claro-suave)',
                        }}
                    >
                        <strong>Trayectoria profesional:</strong> Selecciona un hito de la
                        ruta para revisar sus temas.
                    </p>
                    <span className="badge text-bg-light border">
                        Módulo {moduloActual.numero} de 03
                    </span>
                </div>

                {/* Vista Escritorio: Carretera Curva SVG */}
                <DesktopTrack>
                    <SvgRoad
                        viewBox="0 0 920 210"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                    >
                        <path
                            d="M 65 108 C 150 182, 290 182, 365 108 C 440 34, 550 34, 625 108 C 700 182, 795 158, 860 93"
                            fill="none"
                            stroke="#CBD5E1"
                            strokeWidth="34"
                            strokeLinecap="round"
                        />
                        <path
                            d="M 65 108 C 150 182, 290 182, 365 108 C 440 34, 550 34, 625 108 C 700 182, 795 158, 860 93"
                            fill="none"
                            stroke="#FFFFFF"
                            strokeWidth="28"
                            strokeLinecap="round"
                        />
                        <path
                            d="M 65 108 C 150 182, 290 182, 365 108 C 440 34, 550 34, 625 108 C 700 182, 795 158, 860 93"
                            fill="none"
                            stroke="#003B71"
                            strokeWidth="3"
                            strokeDasharray="10 10"
                            strokeLinecap="round"
                        />
                    </SvgRoad>

                    <EndpointNode $top="51%" $left="7%">
                        <span>INICIO</span>
                    </EndpointNode>

                    {PROGRAMA_ACADEMIA_DATA.modulos.map((mod, idx) => {
                        const isActive = mod.id === activeModuloId
                        const pos = posicionesDesktop[idx]
                        return (
                            <MilestoneNodeBtn
                                key={mod.id}
                                type="button"
                                $top={pos.top}
                                $left={pos.left}
                                onClick={() => setActiveModuloId(mod.id)}
                                aria-pressed={isActive}
                            >
                                <NodeCircle $active={isActive}>{mod.numero}</NodeCircle>
                                <NodeLabelBox $active={isActive}>
                                    <span className="node-mod">
                                        Módulo {mod.numero} • {mod.horas}
                                    </span>
                                    <span className="node-title">{mod.titulo}</span>
                                </NodeLabelBox>
                            </MilestoneNodeBtn>
                        )
                    })}

                    <EndpointNode $top="44%" $left="93.5%" $isGoal>
                        <CheckCircle2 size={15} className="mb-1" />
                        <span>META</span>
                    </EndpointNode>
                </DesktopTrack>

                {/* Vista Celular: Timeline Vertical */}
                <MobileTrack>
                    {PROGRAMA_ACADEMIA_DATA.modulos.map((mod) => {
                        const isActive = mod.id === activeModuloId
                        return (
                            <MobileStepBtn
                                key={mod.id}
                                type="button"
                                $num={mod.numero}
                                $active={isActive}
                                onClick={() => setActiveModuloId(mod.id)}
                            >
                                <div className="d-flex justify-content-between align-items-center mb-1">
                                    <small
                                        style={{
                                            fontWeight: 700,
                                            fontSize: '0.72rem',
                                            color: isActive
                                                ? 'var(--text-sobre-azul-acento)'
                                                : 'var(--academia-acento)',
                                        }}
                                    >
                                        MÓDULO {mod.numero}
                                    </small>
                                    <span
                                        className="badge"
                                        style={{
                                            backgroundColor: isActive
                                                ? 'rgba(255,255,255,0.18)'
                                                : 'var(--bg-alterno)',
                                            color: isActive
                                                ? '#FFFFFF'
                                                : 'var(--text-sobre-claro-titulo)',
                                        }}
                                    >
                                        {mod.horas}
                                    </span>
                                </div>
                                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                                    {mod.titulo}
                                </div>
                            </MobileStepBtn>
                        )
                    })}
                </MobileTrack>
            </RoadmapSection>

            {/* 2. DETALLE DEL MÓDULO SELECCIONADO */}
            <DetailBody key={moduloActual.id}>
                <ModuleHeroBox>
                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2">
                        <div>
                            <span
                                style={{
                                    fontSize: 'var(--fs-xs)',
                                    fontWeight: 700,
                                    color: 'var(--academia-acento)',
                                    letterSpacing: '0.05em',
                                }}
                            >
                                {moduloActual.etiqueta}
                            </span>
                            <h3
                                className="h4 mb-1 mt-1"
                                style={{ color: 'var(--text-sobre-claro-titulo)' }}
                            >
                                Módulo {moduloActual.numero}: {moduloActual.titulo}
                            </h3>
                            <p
                                className="mb-0 fst-italic"
                                style={{
                                    color: 'var(--text-sobre-claro-cuerpo)',
                                    fontSize: '0.95rem',
                                }}
                            >
                                {moduloActual.subtitulo}
                            </p>
                        </div>

                        <div className="d-flex flex-md-column align-items-start align-items-md-end gap-1 flex-shrink-0">
                            <span
                                className="badge rounded-pill d-inline-flex align-items-center gap-1"
                                style={{
                                    backgroundColor: 'var(--bg-dominante)',
                                    fontSize: '0.84rem',
                                    padding: '0.45rem 0.9rem',
                                }}
                            >
                                <Clock size={14} />
                                <span>{moduloActual.horas}</span>
                            </span>
                            <small
                                className="d-inline-flex align-items-center gap-1"
                                style={{ color: 'var(--text-sobre-claro-suave)' }}
                            >
                                <Calendar size={13} />
                                <span>{moduloActual.sesiones}</span>
                            </small>
                        </div>
                    </div>
                </ModuleHeroBox>

                {/* Grid de los 12 temas */}
                <div className="row g-2 mb-3">
                    {moduloActual.temas.map((tema, idx) => (
                        <div className="col-12 col-md-6" key={idx}>
                            <TopicCard>
                                <TopicNum>{idx + 1}</TopicNum>
                                <span
                                    style={{
                                        fontSize: '0.91rem',
                                        color: 'var(--text-sobre-claro-titulo)',
                                        lineHeight: 1.4,
                                    }}
                                >
                                    {tema}
                                </span>
                            </TopicCard>
                        </div>
                    ))}
                </div>

                {/* Software incluido */}
                <div className="pt-2 border-top d-flex flex-wrap align-items-center gap-2">
                    <small
                        className="fw-bold d-inline-flex align-items-center gap-1 me-1"
                        style={{ color: 'var(--text-sobre-claro-suave)' }}
                    >
                        <Cpu size={15} />
                        <span>Herramientas Audaces:</span>
                    </small>
                    {PROGRAMA_ACADEMIA_DATA.herramientas.map((tool) => (
                        <span
                            key={tool}
                            className="badge rounded-pill"
                            style={{
                                backgroundColor: '#E0F2FE',
                                color: 'var(--bg-dominante)',
                                border: '1px solid var(--audaces-borde)',
                                fontWeight: 600,
                                padding: '0.35rem 0.75rem',
                            }}
                        >
                            {tool}
                        </span>
                    ))}
                </div>
            </DetailBody>

            {/* 3. BARRA INFERIOR DE NAVEGACIÓN Y ACCIÓN */}
            <BottomBar>
                <div className="d-flex gap-2">
                    <button
                        type="button"
                        className="btn btn-outline-secondary btn-sm fw-semibold d-inline-flex align-items-center gap-1"
                        onClick={() =>
                            setActiveModuloId((prev) => (prev > 1 ? prev - 1 : 3))
                        }
                    >
                        <ChevronLeft size={16} />
                        <span>Anterior</span>
                    </button>
                    <button
                        type="button"
                        className="btn btn-outline-primary btn-sm fw-semibold d-inline-flex align-items-center gap-1"
                        onClick={() =>
                            setActiveModuloId((prev) => (prev < 3 ? prev + 1 : 1))
                        }
                    >
                        <span>Siguiente hito</span>
                        <ChevronRight size={16} />
                    </button>
                </div>

                <div className="d-flex flex-wrap gap-2">
                    <BtnWhatsapp
                        href={whatsappPrograma}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaWhatsapp size={17} />
                        <span>Consultar por WhatsApp</span>
                    </BtnWhatsapp>

                    <BtnPrimary to="/academia" onClick={onCloseModal}>
                        <span>Ir a DIGIMODA 360</span>
                        <ArrowRight size={17} />
                    </BtnPrimary>
                </div>
            </BottomBar>
        </div>
    )
}