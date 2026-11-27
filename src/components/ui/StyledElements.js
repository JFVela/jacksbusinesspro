import { Link } from 'react-router-dom'
import styled, { css } from 'styled-components'

/* =========================================================
   1. CONTENEDOR MAESTRO (Alineado con Topbar y Footer)
   ========================================================= */
export const Contenedor = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
`

/* =========================================================
   2. SECCIÓN BASE (Separación estándar de 64px)
   Cada sección de tus páginas extiende de aquí: styled(BaseSection)
   ========================================================= */
export const BaseSection = styled.section`
  padding: 64px 0;
  position: relative;

  @media (max-width: 767.98px) {
    padding: 48px 0;
  }
`

/* =========================================================
   3. CAJA ESTÁNDAR DE ÍCONOS (Evita deformaciones)
   ========================================================= */
export const IconBox = styled.div`
  width: ${({ $size }) => $size || '44px'};
  height: ${({ $size }) => $size || '44px'};
  border-radius: var(--radius-sm);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: var(--transition-base);

  svg {
    width: ${({ $iconSize }) => $iconSize || '22px'};
    height: ${({ $iconSize }) => $iconSize || '22px'};
  }
`

/* =========================================================
   4. SISTEMA GLOBAL DE BOTONES (Comparten estructura y responsive)
   ========================================================= */
const buttonBaseStyles = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  font-family: var(--font-body);
  font-size: var(--fs-body);
  line-height: 1.2;
  padding: 0.75rem 1.45rem;
  border-radius: var(--radius-sm);
  text-decoration: none;
  cursor: pointer;
  white-space: nowrap;
  transition: var(--transition-base);

  /* Fuerza tamaño uniforme en cualquier ícono interno */
  svg {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
  }

  &:hover {
    transform: translateY(-2px);
  }

  @media (max-width: 575.98px) {
    width: 100%;
    white-space: normal;
    text-align: center;
  }
`

/* Botón azul #003B71 (para usar sobre fondos blancos o #EAF0F6) */
export const BtnPrimary = styled(Link)`
  ${buttonBaseStyles}
  background-color: var(--bg-dominante);
  color: var(--text-sobre-azul-titulo);
  border: 1.5px solid var(--bg-dominante);
  font-weight: 700;

  &:hover {
    background-color: var(--btn-primario-hover);
    border-color: var(--btn-primario-hover);
    color: var(--text-sobre-azul-titulo);
  }
`

/* Botón blanco (para usar encima de secciones #003B71) */
export const BtnOnBlue = styled(Link)`
  ${buttonBaseStyles}
  background-color: var(--bg-blanco);
  color: var(--bg-dominante);
  border: 1.5px solid var(--bg-blanco);
  font-weight: 700;

  &:hover {
    background-color: var(--bg-alterno);
    color: var(--btn-primario-hover);
  }
`

/* Botón borde celeste (secundario encima de secciones #003B71) */
export const BtnOutlineOnBlue = styled(Link)`
  ${buttonBaseStyles}
  background-color: transparent;
  color: var(--text-sobre-azul-titulo);
  border: 1.5px solid var(--text-sobre-azul-acento);
  font-weight: 600;

  &:hover {
    background-color: var(--bg-dominante-elevado);
    border-color: var(--bg-blanco);
    color: var(--text-sobre-azul-titulo);
  }
`

/* Botón <button> para acciones internas (abrir modales) sobre azul */
export const BtnActionOnBlue = styled.button`
  ${buttonBaseStyles}
  background-color: var(--bg-dominante-elevado);
  color: var(--text-sobre-azul-titulo);
  border: 1.5px solid var(--text-sobre-azul-acento);
  font-weight: 600;

  &:hover {
    background-color: var(--bg-blanco);
    border-color: var(--bg-blanco);
    color: var(--bg-dominante);
  }
`

/* Botón oficial de WhatsApp */
export const BtnWhatsapp = styled.a`
  ${buttonBaseStyles}
  background-color: var(--btn-whatsapp);
  color: var(--text-sobre-azul-titulo);
  border: 1.5px solid var(--btn-whatsapp);
  font-weight: 700;

  &:hover {
    background-color: var(--btn-whatsapp-hover);
    border-color: var(--btn-whatsapp-hover);
    color: var(--text-sobre-azul-titulo);
  }
`