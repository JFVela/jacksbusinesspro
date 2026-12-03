import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import styled from 'styled-components';
import { ShieldCheck, FileText, BookOpen, Building2 } from 'lucide-react';
import { LEGAL_CONFIG } from '../../config/legalConfig';

const Wrapper = styled.main`
  background-color: var(--bg-alterno);
  min-height: 85vh;
`;

const HeroHeader = styled.header`
  background: linear-gradient(135deg, var(--bg-profundo) 0%, var(--bg-dominante) 100%);
  color: var(--text-sobre-azul-titulo);
  padding: clamp(2.75rem, 5vw, 4rem) 0 clamp(3.5rem, 6vw, 4.75rem);
  border-bottom: 1px solid var(--borde-sobre-azul);
`;

const EyebrowBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  background-color: var(--bg-dominante-elevado);
  color: var(--text-sobre-azul-acento);
  border: 1px solid var(--borde-sobre-azul);
  font-size: var(--fs-xs);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0.4rem 0.9rem;
  border-radius: var(--radius-pill);
  margin-bottom: 1rem;
`;

const HeroTitle = styled.h1`
  color: var(--text-sobre-azul-titulo);
  margin: 0 0 0.65rem 0;
`;

const HeroLead = styled.p`
  color: var(--text-sobre-azul-cuerpo);
  font-size: var(--fs-lead);
  max-width: 720px;
  margin: 0;
`;

const ContentArea = styled.div`
  margin-top: -2.25rem;
  padding-bottom: var(--section-py);
`;

const LegalNav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 1.5rem;

  @media print {
    display: none;
  }
`;

const TabLink = styled(NavLink)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 1.1rem;
  border-radius: var(--radius-sm);
  font-size: var(--fs-sm);
  font-weight: 600;
  text-decoration: none;
  background-color: var(--bg-blanco);
  color: var(--text-sobre-claro-cuerpo);
  border: 1px solid var(--borde-sobre-claro);
  box-shadow: var(--shadow-card);
  transition: var(--transition-base);

  &:hover {
    border-color: var(--bg-dominante);
    color: var(--bg-dominante);
  }

  &.active {
    background-color: var(--bg-dominante);
    color: var(--text-sobre-azul-titulo);
    border-color: var(--bg-dominante);
  }
`;

const PaperCard = styled.article`
  background-color: var(--bg-blanco);
  border-radius: var(--radius-lg);
  border: 1px solid var(--borde-sobre-claro);
  box-shadow: var(--shadow-card);
  padding: clamp(1.5rem, 4vw, 3rem);

  @media print {
    box-shadow: none;
    border: none;
    padding: 0;
  }
`;

const SunatStrip = styled.aside`
  background-color: var(--bg-alterno);
  border: 1px solid var(--borde-sobre-claro);
  border-left: 4px solid var(--bg-dominante);
  border-radius: var(--radius-md);
  padding: 1.15rem 1.35rem;
  margin-bottom: 2rem;
  font-size: var(--fs-sm);
  color: var(--text-sobre-claro-cuerpo);

  strong {
    color: var(--text-sobre-claro-titulo);
  }
`;

export default function LegalLayout({
  title,
  metaDescription,
  badgeText,
  subtitle,
  children,
}) {
  useEffect(() => {
    document.title = `${title} | ${LEGAL_CONFIG.razonSocial}`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && metaDescription) {
      metaDesc.setAttribute('content', metaDescription);
    }
    window.scrollTo(0, 0);
  }, [title, metaDescription]);

  return (
    <Wrapper>
      <HeroHeader>
        <div className="container">
          <EyebrowBadge>
            <Building2 size={15} /> {badgeText}
          </EyebrowBadge>
          <HeroTitle>{title}</HeroTitle>
          <HeroLead>{subtitle}</HeroLead>
        </div>
      </HeroHeader>

      <ContentArea className="container">
        <LegalNav aria-label="Navegación de documentos legales">
          <TabLink to="/politicas-de-privacidad">
            <ShieldCheck size={16} /> Políticas de Privacidad
          </TabLink>
          <TabLink to="/terminos-y-condiciones">
            <FileText size={16} /> Términos y Condiciones
          </TabLink>
          <TabLink to="/libro-de-reclamaciones">
            <BookOpen size={16} /> Libro de Reclamaciones
          </TabLink>
        </LegalNav>

        <PaperCard>
          <SunatStrip>
            <div className="row g-2">
              <div className="col-12">
                <strong>Razón Social:</strong> {LEGAL_CONFIG.razonSocial}
              </div>
              <div className="col-12">
                <strong>RUC:</strong> {LEGAL_CONFIG.ruc} (Activo / Habido)
              </div>
              <div className="col-12">
                <strong>Domicilio Fiscal:</strong> {LEGAL_CONFIG.domicilioFiscal}
              </div>
            </div>
          </SunatStrip>
          {children}
        </PaperCard>
      </ContentArea>
    </Wrapper>
  );
}