import React from 'react';
import styled from 'styled-components';
import LegalLayout from '../components/legal/LegalLayout';
import { LEGAL_CONFIG } from '../config/legalConfig';

const Section = styled.section`
  margin-bottom: 2rem;

  &:last-child {
    margin-bottom: 0;
  }

  h2 {
    color: var(--text-sobre-claro-titulo);
    font-size: var(--fs-h3);
    margin-bottom: 0.75rem;
    padding-bottom: 0.4rem;
    border-bottom: 1px solid var(--borde-sobre-claro);
  }

  p,
  li {
    color: var(--text-sobre-claro-cuerpo);
    font-size: var(--fs-body);
    line-height: 1.7;
  }

  ul {
    padding-left: 1.25rem;
    margin-top: 0.5rem;
  }
`;

const MetaDate = styled.p`
  color: var(--text-sobre-claro-suave);
  font-size: var(--fs-sm);
  margin-bottom: 1.75rem;
`;

export default function TerminosPage() {
    return (
        <LegalLayout
            title="Términos y Condiciones"
            metaDescription="Términos y condiciones de uso del sitio web oficial de JACKS BUSINESS PRO E.I.R.L. y DIGIMODA 360 ACADEMY en Perú."
            badgeText="Condiciones de Uso y Contratación"
            subtitle="Lineamientos legales que regulan el acceso, navegación y solicitud de servicios a través de nuestro portal oficial."
        >
            <MetaDate>Última actualización: {LEGAL_CONFIG.ultimaActualizacion}</MetaDate>

            <Section>
                <h2>1. Información General del Titular</h2>
                <p>
                    El presente sitio web (<strong>{LEGAL_CONFIG.sitioWeb}</strong>) es propiedad de <strong>{LEGAL_CONFIG.razonSocial}</strong>, con <strong>RUC N° {LEGAL_CONFIG.ruc}</strong>, contribuyente en estado Activo y Habido ante la SUNAT, con domicilio fiscal en <strong>{LEGAL_CONFIG.domicilioFiscal}</strong>. El acceso y uso de esta plataforma atribuye la condición de usuario e implica la aceptación plena de estas condiciones.
                </p>
            </Section>

            <Section>
                <h2>2. Objeto y Alcance Comercial</h2>
                <p>
                    A través de este portal difundimos información técnica, académica y comercial vinculada a nuestras actividades registradas:
                </p>
                <ul>
                    {LEGAL_CONFIG.actividadesEconomicas.map((act) => (
                        <li key={act}>{act}</li>
                    ))}
                </ul>
                <p className="mt-2">
                    La información sobre soluciones de software CAD <strong>Audaces</strong> (Patrones, Tizada, Digiflash, 3D, Idea) y programas de capacitación de <strong>DIGIMODA 360 ACADEMY</strong> tiene carácter referencial. Toda contratación de licencias, soporte o matrícula académica se formaliza mediante cotización directa con nuestros asesores autorizados.
                </p>
            </Section>

            <Section>
                <h2>3. Facturación y Comprobantes de Pago (SUNAT)</h2>
                <p>
                    Por toda venta de licencias, servicio de consultoría o matrícula académica concretada con <strong>{LEGAL_CONFIG.razonSocial}</strong>, emitimos el comprobante de pago correspondiente mediante el Sistema de Emisión Electrónica autorizado por SUNAT (<strong>{LEGAL_CONFIG.comprobantesAutorizados}</strong>), previa entrega de los datos fiscales o de identidad del cliente.
                </p>
            </Section>

            <Section>
                <h2>4. Propiedad Intelectual e Industrial</h2>
                <ul>
                    <li>
                        El diseño del sitio web, textos, material gráfico, logotipos y brochures informativos de <strong>Jacks Business Pro</strong> y <strong>DIGIMODA 360 ACADEMY</strong> están protegidos por la Ley sobre el Derecho de Autor del Perú (Decreto Legislativo N° 822).
                    </li>
                    <li>
                        La marca <strong>Audaces</strong> y las denominaciones de sus módulos pertenecen a sus respectivos titulares y se utilizan en este sitio en calidad de distribuidor autorizado para el mercado peruano.
                    </li>
                    <li>
                        Se autoriza la descarga del brochure académico en formato PDF únicamente para evaluación personal o empresarial, quedando prohibida su alteración o redistribución comercial sin consentimiento expreso.
                    </li>
                </ul>
            </Section>

            <Section>
                <h2>5. Protección al Consumidor y Jurisdicción</h2>
                <p>
                    En cumplimiento del <strong>Código de Protección y Defensa del Consumidor (Ley N° 29571)</strong>, ponemos a disposición de todos nuestros clientes y visitantes el <strong>Libro de Reclamaciones Virtual</strong> accesible desde el pie de página de este portal. Cualquier controversia se somete a la legislación de la República del Perú y a la jurisdicción de los jueces y tribunales de Lima Cercado, sin perjuicio de las competencias administrativas del <strong>INDECOPI</strong>.
                </p>
            </Section>
        </LegalLayout>
    );
}