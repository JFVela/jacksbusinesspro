import { useState } from 'react'
import styled, { css } from 'styled-components'
import {
  MapPin,
  Clock,
  PhoneCall,
  Mail,
  ExternalLink,
  Send,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react'
import { FaWhatsapp } from "react-icons/fa";


import { Contenedor, IconBox, BtnWhatsapp } from '@/components/ui/StyledElements'

/* =========================================================
   1. CABECERA HERO DE CONTACTO (Identidad Azul Corporativo)
   ========================================================= */
export const ContactHero = styled.header`
  background: linear-gradient(155deg, var(--bg-profundo) 0%, var(--bg-dominante) 75%);
  color: var(--text-sobre-azul-cuerpo);
  padding: 56px 0 48px;
  border-bottom: 1px solid var(--borde-sobre-azul);

  .contact-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.35rem 0.9rem;
    border-radius: var(--radius-pill);
    background-color: rgba(124, 196, 250, 0.14);
    border: 1px solid rgba(124, 196, 250, 0.35);
    color: var(--text-sobre-azul-acento);
    font-size: var(--fs-xs);
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 0.9rem;
  }

  h1 {
    color: var(--text-sobre-azul-titulo);
    font-size: var(--fs-h1);
    font-weight: 800;
    margin-bottom: 0.75rem;
  }

  p {
    color: var(--text-sobre-azul-cuerpo);
    font-size: var(--fs-lead);
    max-width: 62ch;
    margin: 0;
  }

  @media (max-width: 767.98px) {
    padding: 40px 0 36px;
  }
`

/* =========================================================
   2. TARJETA DE INFORMACIÓN (Ubicación, Horario, WSSP, Correo)
   ========================================================= */
const InfoCardWrapper = styled.div`
  background: linear-gradient(165deg, var(--bg-dominante) 0%, var(--bg-dominante-elevado) 100%);
  border: 1px solid var(--borde-sobre-azul);
  border-radius: var(--radius-lg);
  padding: 1.85rem;
  color: var(--text-sobre-azul-cuerpo);
  box-shadow: var(--shadow-card);

  .info-header {
    margin-bottom: 1.35rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--borde-sobre-azul);

    h2 {
      color: var(--text-sobre-azul-titulo);
      font-size: var(--fs-h3);
      margin-bottom: 0.25rem;
    }

    p {
      color: var(--text-sobre-azul-acento);
      font-size: var(--fs-sm);
      margin: 0;
    }
  }

  .info-list {
    display: flex;
    flex-direction: column;
    gap: 1.1rem;
    margin-bottom: 1.5rem;
  }

  .info-row {
    display: flex;
    align-items: flex-start;
    gap: 0.9rem;
  }

  .info-label {
    display: block;
    font-size: var(--fs-xs);
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--text-sobre-azul-acento);
    margin-bottom: 0.15rem;
  }

  .info-value {
    color: var(--text-sobre-azul-titulo);
    font-size: var(--fs-sm);
    line-height: 1.5;
    margin: 0;
    text-decoration: none;
    transition: var(--transition-base);
  }

  a.info-value:hover {
    color: var(--text-sobre-azul-acento);
    text-decoration: underline;
  }

  @media (max-width: 575.98px) {
    padding: 1.45rem;
  }
`

export function ContactInfoCard() {
  const whatsappDirecto =
    'https://wa.me/51931807782?text=' +
    encodeURIComponent(
      'Hola Jacks Business Pro / DIGIMODA 360 ACADEMY, deseo recibir información.'
    )

  const iconStyle = {
    backgroundColor: 'rgba(124, 196, 250, 0.15)',
    border: '1px solid rgba(124, 196, 250, 0.35)',
    color: 'var(--text-sobre-azul-acento)',
  }

  return (
    <InfoCardWrapper>
      <div className="info-header">
        <h2>Canales de atención</h2>
        <p>Atención presencial en Gamarra y asesoría virtual a todo el Perú.</p>
      </div>

      <div className="info-list">
        <div className="info-row">
          <IconBox $size="40px" $iconSize="19px" style={iconStyle}>
            <MapPin size={19} />
          </IconBox>
          <div>
            <span className="info-label">Oficina Principal</span>
            <p className="info-value">
              Golden Plaza, piso 14, Gamarra, La Victoria, Lima, Perú.
            </p>
          </div>
        </div>

        <div className="info-row">
          <IconBox $size="40px" $iconSize="19px" style={iconStyle}>
            <Clock size={19} />
          </IconBox>
          <div>
            <span className="info-label">Horario de atención</span>
            <p className="info-value">
              Lunes a viernes de 10:00 a 18:00; sábados de 10:00 a 14:00
              (reuniones en oficina o virtuales previa coordinación).
            </p>
          </div>
        </div>

        <div className="info-row">
          <IconBox $size="40px" $iconSize="19px" style={iconStyle}>
            <PhoneCall size={19} />
          </IconBox>
          <div>
            <span className="info-label">WhatsApp directo</span>
            <a
              href={whatsappDirecto}
              target="_blank"
              rel="noopener noreferrer"
              className="info-value fw-semibold"
            >
              +51 931 807 782
            </a>
          </div>
        </div>

        <div className="info-row">
          <IconBox $size="40px" $iconSize="19px" style={iconStyle}>
            <Mail size={19} />
          </IconBox>
          <div>
            <span className="info-label">Correo electrónico</span>
            <a
              href="mailto:Info@digimoda360.com"
              className="info-value fw-semibold"
            >
              Info@digimoda360.com
            </a>
          </div>
        </div>
      </div>

      <BtnWhatsapp
        href={whatsappDirecto}
        target="_blank"
        rel="noopener noreferrer"
        className="w-100"
      >
        <FaWhatsapp size={18} />
        <span>Escribir por WhatsApp ahora</span>
      </BtnWhatsapp>
    </InfoCardWrapper>
  )
}

/* =========================================================
   3. TARJETA DE GOOGLE MAPS (Renderizado responsivo limpio)
   ========================================================= */
const MapCardWrapper = styled.div`
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1.5px solid var(--borde-sobre-claro);
  background-color: var(--bg-blanco);
  box-shadow: var(--shadow-card);
  height: 260px;

  iframe {
    width: 100%;
    height: 100%;
    border: 0;
    display: block;
  }

  .map-floating-btn {
    position: absolute;
    top: 0.85rem;
    left: 0.85rem;
    z-index: 2;
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    background-color: var(--bg-blanco);
    color: var(--bg-dominante);
    border: 1px solid var(--borde-sobre-claro);
    border-radius: var(--radius-sm);
    padding: 0.5rem 0.9rem;
    font-size: var(--fs-xs);
    font-weight: 700;
    text-decoration: none;
    box-shadow: 0 6px 18px rgba(12, 25, 41, 0.16);
    transition: var(--transition-base);

    svg {
      width: 15px;
      height: 15px;
      flex-shrink: 0;
    }

    &:hover {
      background-color: var(--bg-dominante);
      color: var(--text-sobre-azul-titulo);
      border-color: var(--bg-dominante);
      transform: translateY(-1px);
    }
  }

  @media (max-width: 575.98px) {
    height: 230px;
  }
`

export function ContactMapCard() {
  const mapsExternalUrl =
    'https://www.google.com/maps/search/?api=1&query=Golden+Plaza+Gamarra+La+Victoria+Lima+Peru'

  const mapsEmbedUrl =
    'https://maps.google.com/maps?q=Golden%20Plaza%20Gamarra%20La%20Victoria%20Lima%20Peru&t=&z=16&ie=UTF8&iwloc=&output=embed'

  return (
    <MapCardWrapper>
      <a
        href={mapsExternalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="map-floating-btn"
      >
        <span>Abrir en Google Maps</span>
        <ExternalLink size={15} />
      </a>

      <iframe
        title="Ubicación Jacks Business Pro - Golden Plaza Gamarra, Lima"
        src={mapsEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </MapCardWrapper>
  )
}

/* =========================================================
   4. TARJETA DE REDES SOCIALES (Reemplaza Ruta Educativa)
   ========================================================= */
const SocialCardWrapper = styled.div`
  background-color: var(--bg-blanco);
  border: 1.5px solid var(--borde-sobre-claro);
  border-radius: var(--radius-lg);
  padding: 1.75rem;
  box-shadow: var(--shadow-card);

  .social-header {
    margin-bottom: 1.15rem;

    h3 {
      color: var(--text-sobre-claro-titulo);
      font-size: 1.15rem;
      margin-bottom: 0.25rem;
    }

    p {
      color: var(--text-sobre-claro-cuerpo);
      font-size: var(--fs-sm);
      margin: 0;
    }
  }

  .social-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.75rem;

    @media (max-width: 420px) {
      grid-template-columns: 1fr;
    }
  }

  .social-tile {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.65rem;
    padding: 0.75rem 0.95rem;
    border-radius: var(--radius-md);
    background-color: var(--bg-alterno);
    border: 1px solid transparent;
    color: var(--text-sobre-claro-titulo);
    text-decoration: none;
    transition: var(--transition-base);

    &:hover {
      background-color: var(--bg-dominante);
      color: var(--text-sobre-azul-titulo);
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(0, 59, 113, 0.18);

      .social-tile__icon {
        background-color: rgba(124, 196, 250, 0.18);
        color: var(--text-sobre-azul-acento);
      }

      .social-tile__sub {
        color: var(--text-sobre-azul-acento);
      }

      .social-tile__arrow {
        color: var(--text-sobre-azul-titulo);
        transform: translate(2px, -2px);
      }
    }
  }

  .social-tile__left {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    min-width: 0;
  }

  .social-tile__icon {
    width: 36px;
    height: 36px;
    border-radius: var(--radius-sm);
    background-color: var(--bg-blanco);
    color: var(--bg-dominante);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: var(--transition-base);

    svg {
      width: 18px;
      height: 18px;
    }
  }

  .social-tile__name {
    display: block;
    font-size: var(--fs-sm);
    font-weight: 700;
    line-height: 1.2;
  }

  .social-tile__sub {
    display: block;
    font-size: 0.75rem;
    color: var(--text-sobre-claro-cuerpo);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: var(--transition-base);
  }

  .social-tile__arrow {
    color: var(--bg-dominante);
    flex-shrink: 0;
    transition: var(--transition-base);
  }
`

export function ContactSocialCard() {
  const redes = [
    {
      nombre: 'Facebook',
      usuario: '@digimoda360',
      url: 'https://www.facebook.com/digimoda360',
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.5H7.5v3.2h2.7V22h3.3z" />
        </svg>
      ),
    },
    {
      nombre: 'Instagram',
      usuario: '@digimoda360.pe',
      url: 'https://www.instagram.com/digimoda_360',
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      nombre: 'TikTok',
      usuario: '@digimoda360',
      url: 'https://www.tiktok.com/@digimoda360',
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9.1a7.3 7.3 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6z" />
        </svg>
      ),
    },
    {
      nombre: 'YouTube',
      usuario: 'Digimoda 360 TV',
      url: 'https://www.youtube.com',
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9A28.4 28.4 0 0 0 2 12a28.4 28.4 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28.4 28.4 0 0 0 22 12a28.4 28.4 0 0 0-.4-4.8zM10 15V9l5.2 3-5.2 3z" />
        </svg>
      ),
    },
  ]

  return (
    <SocialCardWrapper>
      <div className="social-header">
        <h3>Conecta con nosotros</h3>
        <p>
          Sigue nuestras clases demostrativas, tips de patronaje CAD y
          novedades del sector textil.
        </p>
      </div>

      <div className="social-grid">
        {redes.map((red) => (
          <a
            key={red.nombre}
            href={red.url}
            target="_blank"
            rel="noopener noreferrer"
            className="social-tile"
          >
            <div className="social-tile__left">
              <span className="social-tile__icon">{red.svg}</span>
              <div className="min-w-0">
                <span className="social-tile__name">{red.nombre}</span>
                <span className="social-tile__sub">{red.usuario}</span>
              </div>
            </div>
            <ArrowUpRight size={16} className="social-tile__arrow" />
          </a>
        ))}
      </div>
    </SocialCardWrapper>
  )
}

/* =========================================================
   5. FORMULARIO FUNCIONAL DE ASESORÍA (Envío a correo)
   ========================================================= */
const fieldBaseCss = css`
  width: 100%;
  background-color: var(--bg-alterno);
  border: 1.5px solid var(--borde-sobre-claro);
  border-radius: var(--radius-sm);
  padding: 0.72rem 0.95rem;
  font-family: var(--font-body);
  font-size: var(--fs-body);
  color: var(--text-sobre-claro-titulo);
  transition: var(--transition-base);

  &::placeholder {
    color: #6c7a89;
    opacity: 0.85;
  }

  &:focus {
    outline: none;
    background-color: var(--bg-blanco);
    border-color: var(--bg-dominante);
    box-shadow: 0 0 0 3px rgba(0, 59, 113, 0.14);
  }
`

const FormCardWrapper = styled.div`
  background-color: var(--bg-blanco);
  border: 1.5px solid var(--borde-sobre-claro);
  border-top: 4px solid var(--bg-dominante);
  border-radius: var(--radius-lg);
  padding: 2.35rem;
  height: 100%;
  box-shadow: var(--shadow-card);

  .form-header {
    margin-bottom: 1.75rem;

    h2 {
      color: var(--text-sobre-claro-titulo);
      font-size: var(--fs-h2);
      margin-bottom: 0.4rem;
    }

    p {
      color: var(--text-sobre-claro-cuerpo);
      font-size: var(--fs-body);
      margin: 0;
    }
  }

  .form-label {
    display: block;
    color: var(--text-sobre-claro-titulo);
    font-size: var(--fs-sm);
    font-weight: 700;
    margin-bottom: 0.4rem;

    span {
      color: #c92a2a;
    }
  }

  .form-input {
    ${fieldBaseCss}
  }

  .form-select {
    ${fieldBaseCss}
    cursor: pointer;
  }

  .form-textarea {
    ${fieldBaseCss}
    min-height: 120px;
    resize: vertical;
  }

  .privacy-check {
    display: flex;
    align-items: flex-start;
    gap: 0.65rem;
    font-size: var(--fs-sm);
    color: var(--text-sobre-claro-cuerpo);
    cursor: pointer;
    user-select: none;

    input[type='checkbox'] {
      width: 18px;
      height: 18px;
      margin-top: 0.15rem;
      accent-color: var(--bg-dominante);
      flex-shrink: 0;
      cursor: pointer;
    }
  }

  .form-feedback {
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
    padding: 1rem 1.15rem;
    border-radius: var(--radius-md);
    font-size: var(--fs-sm);
    margin-bottom: 1.25rem;

    svg {
      width: 20px;
      height: 20px;
      flex-shrink: 0;
      margin-top: 0.1rem;
    }
  }

  .form-feedback--success {
    background-color: #ebfbee;
    border: 1px solid #8ce99a;
    color: #1b5e20;
  }

  .form-feedback--error {
    background-color: #fff5f5;
    border: 1px solid #ffa8a8;
    color: #c92a2a;
  }

  @media (max-width: 575.98px) {
    padding: 1.5rem;
  }
`

const BtnSubmit = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  width: 100%;
  background-color: var(--bg-dominante);
  color: var(--text-sobre-azul-titulo);
  border: 1.5px solid var(--bg-dominante);
  border-radius: var(--radius-sm);
  padding: 0.85rem 1.5rem;
  font-family: var(--font-body);
  font-size: var(--fs-body);
  font-weight: 700;
  cursor: pointer;
  transition: var(--transition-base);

  svg {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
  }

  &:hover:not(:disabled) {
    background-color: var(--btn-primario-hover);
    border-color: var(--btn-primario-hover);
    transform: translateY(-2px);
    box-shadow: 0 10px 22px rgba(0, 59, 113, 0.22);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`

const INITIAL_FORM = {
  nombre: '',
  empresa: '',
  telefono: '',
  email: '',
  ciudad: '',
  necesidad: 'Demostración general',
  mensaje: '',
  aceptaPolitica: false,
}

export function ContactFormCard() {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'success' | 'error'

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const response = await fetch(
        'https://formsubmit.co/ajax/Info@digimoda360.com',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `Nueva solicitud de asesoría: ${formData.necesidad} - ${formData.nombre}`,
            _template: 'table',
            Nombre: formData.nombre,
            Empresa: formData.empresa || 'No especificada',
            Telefono_WhatsApp: formData.telefono,
            Correo: formData.email,
            Ciudad: formData.ciudad,
            Necesidad_Principal: formData.necesidad,
            Mensaje: formData.mensaje || 'Sin mensaje adicional',
          }),
        }
      )

      if (!response.ok) throw new Error('Error en el envío')

      setStatus('success')
      setFormData(INITIAL_FORM)
    } catch {
      setStatus('error')
    }
  }

  return (
    <FormCardWrapper>
      <div className="form-header">
        <h2>Asesoría comercial y académica</h2>
        <p>
          Completa el formulario y nuestro equipo se pondrá en contacto contigo
          a la brevedad.
        </p>
      </div>

      {status === 'success' && (
        <div className="form-feedback form-feedback--success" role="status">
          <CheckCircle2 />
          <div>
            <strong>¡Solicitud enviada con éxito!</strong>
            <p className="mb-0">
              Hemos recibido tus datos. Un asesor de Jacks Business Pro te
              responderá pronto al correo o WhatsApp registrado.
            </p>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div className="form-feedback form-feedback--error" role="alert">
          <AlertCircle />
          <div>
            <strong>No se pudo completar el envío automático.</strong>
            <p className="mb-0">
              Por favor intenta nuevamente o escríbenos directo a{' '}
              <a
                href={`mailto:Info@digimoda360.com?subject=${encodeURIComponent(
                  formData.necesidad
                )}&body=${encodeURIComponent(
                  `Nombre: ${formData.nombre}\nTeléfono: ${formData.telefono}\nCiudad: ${formData.ciudad}\n\n${formData.mensaje}`
                )}`}
                className="fw-bold text-decoration-underline"
              >
                Info@digimoda360.com
              </a>
              .
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          {/* Nombre y apellidos */}
          <div className="col-12">
            <label htmlFor="contact-nombre" className="form-label">
              Nombre y apellidos <span>*</span>
            </label>
            <input
              id="contact-nombre"
              type="text"
              name="nombre"
              className="form-input"
              placeholder="Ej. María Fernanda Torres"
              value={formData.nombre}
              onChange={handleChange}
              required
            />
          </div>

          {/* Empresa */}
          <div className="col-12">
            <label htmlFor="contact-empresa" className="form-label">
              Empresa o taller (opcional)
            </label>
            <input
              id="contact-empresa"
              type="text"
              name="empresa"
              className="form-input"
              placeholder="Nombre de tu empresa, taller o institución"
              value={formData.empresa}
              onChange={handleChange}
            />
          </div>

          {/* Teléfono y Correo en 2 columnas */}
          <div className="col-12 col-md-6">
            <label htmlFor="contact-telefono" className="form-label">
              Teléfono / WhatsApp <span>*</span>
            </label>
            <input
              id="contact-telefono"
              type="tel"
              name="telefono"
              className="form-input"
              placeholder="Ej. +51 999 888 777"
              value={formData.telefono}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-12 col-md-6">
            <label htmlFor="contact-email" className="form-label">
              Correo electrónico <span>*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              className="form-input"
              placeholder="correo@ejemplo.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Ciudad y Necesidad principal */}
          <div className="col-12 col-md-5">
            <label htmlFor="contact-ciudad" className="form-label">
              Ciudad <span>*</span>
            </label>
            <input
              id="contact-ciudad"
              type="text"
              name="ciudad"
              className="form-input"
              placeholder="Ej. Lima, Arequipa, Trujillo..."
              value={formData.ciudad}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-12 col-md-7">
            <label htmlFor="contact-necesidad" className="form-label">
              Necesidad principal
            </label>
            <select
              id="contact-necesidad"
              name="necesidad"
              className="form-select"
              value={formData.necesidad}
              onChange={handleChange}
            >
              <option value="Demostración general">Demostración general</option>
              <option value="Licencias y software Audaces">
                Licencias y software Audaces
              </option>
              <option value="Programas DIGIMODA 360 ACADEMY">
                Programas DIGIMODA 360 ACADEMY
              </option>
              <option value="Capacitación para talleres o empresas">
                Capacitación para talleres o empresas
              </option>
              <option value="Convenio con institución educativa">
                Convenio con institución educativa
              </option>
            </select>
          </div>

          {/* Mensaje */}
          <div className="col-12">
            <label htmlFor="contact-mensaje" className="form-label">
              Mensaje
            </label>
            <textarea
              id="contact-mensaje"
              name="mensaje"
              className="form-textarea"
              placeholder="Cuéntanos brevemente qué software, curso o solución estás buscando..."
              value={formData.mensaje}
              onChange={handleChange}
            />
          </div>

          {/* Política de privacidad */}
          <div className="col-12 mt-3">
            <label className="privacy-check">
              <input
                type="checkbox"
                name="aceptaPolitica"
                checked={formData.aceptaPolitica}
                onChange={handleChange}
                required
              />
              <span>
                Acepto la Política de Privacidad y autorizo el tratamiento de
                mis datos personales para recibir asesoría comercial.
              </span>
            </label>
          </div>

          {/* Botón Submit */}
          <div className="col-12 mt-4">
            <BtnSubmit type="submit" disabled={status === 'sending'}>
              <Send size={18} />
              <span>
                {status === 'sending'
                  ? 'Enviando solicitud...'
                  : 'Solicitar asesoría'}
              </span>
            </BtnSubmit>
          </div>
        </div>
      </form>
    </FormCardWrapper>
  )
}

/* =========================================================
   HEADER REUTILIZABLE LISTO PARA IMPORTAR
   ========================================================= */
export function ContactHeaderSection() {
  return (
    <ContactHero>
      <Contenedor>
        <div className="contact-eyebrow">
          <Sparkles size={14} />
          <span>Estamos para ayudarte</span>
        </div>
        <h1>Contacto</h1>
        <p>
          Resuelve tus dudas sobre licencias oficiales Audaces, programas de
          especialización en DIGIMODA 360 ACADEMY o capacitaciones a medida.
        </p>
      </Contenedor>
    </ContactHero>
  )
}