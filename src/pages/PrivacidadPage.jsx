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

export default function PrivacidadPage() {
    return (
        <LegalLayout
            title="Políticas de Privacidad"
            metaDescription="Política de privacidad y tratamiento de datos personales de JACKS BUSINESS PRO E.I.R.L. (RUC 20613726692) conforme a la Ley N° 29733."
            badgeText="Ley N° 29733 · Protección de Datos Personales"
            subtitle="Transparencia sobre cómo recopilamos, protegemos y utilizamos los datos de contacto proporcionados en nuestro portal web."
        >
            <MetaDate>Última actualización: {LEGAL_CONFIG.ultimaActualizacion}</MetaDate>

            <Section>
                <h2>1. Identidad del Responsable del Tratamiento</h2>
                <p>
                    De conformidad con lo establecido en la <strong>Ley N° 29733, Ley de Protección de Datos Personales</strong> de la República del Perú y su Reglamento (D.S. N° 003-2013-JUS), informamos a nuestros usuarios que los datos personales ingresados voluntariamente en este sitio web son administrados por <strong>{LEGAL_CONFIG.razonSocial}</strong>, identificada con <strong>RUC N° {LEGAL_CONFIG.ruc}</strong> y domicilio fiscal en <strong>{LEGAL_CONFIG.domicilioFiscal}</strong>, operadora de las líneas comerciales <strong>{LEGAL_CONFIG.marcasOperativas}</strong>.
                </p>
            </Section>

            <Section>
                <h2>2. Naturaleza del Portal y Datos Recopilados</h2>
                <p>
                    Este portal web tiene carácter informativo y de contacto comercial. No realizamos cobros automatizados con tarjeta ni almacenamos información bancaria o financiera en nuestros servidores. Únicamente recopilamos los datos de identificación y contacto (nombres y apellidos, correo electrónico, número telefónico, documento de identidad en caso de reclamos y consulta comercial) que el usuario proporciona de manera libre y voluntaria a través de:
                </p>
                <ul>
                    <li>El formulario de contacto y solicitud de asesoría comercial.</li>
                    <li>Los canales directos de atención vía WhatsApp Business.</li>
                    <li>El Libro de Reclamaciones Virtual alojado en este portal.</li>
                </ul>
            </Section>

            <Section>
                <h2>3. Finalidad del Tratamiento de Datos</h2>
                <p>Los datos recopilados se utilizan exclusivamente para:</p>
                <ul>
                    <li>
                        Atender consultas y elaborar cotizaciones formales sobre licencias de software CAD <strong>Audaces</strong> y consultoría tecnológica (CIIU 6202).
                    </li>
                    <li>
                        Brindar información académica, cronogramas y procesos de inscripción en los programas técnicos de <strong>DIGIMODA 360 ACADEMY</strong> (CIIU 8549).
                    </li>
                    <li>
                        Emitir comprobantes de pago electrónicos (<strong>{LEGAL_CONFIG.comprobantesAutorizados}</strong>) cuando se concrete una operación comercial.
                    </li>
                    <li>
                        Gestionar y dar respuesta formal dentro del plazo legal a las hojas ingresadas en el Libro de Reclamaciones Virtual.
                    </li>
                </ul>
            </Section>

            <Section>
                <h2>4. Plazo de Conservación y Seguridad</h2>
                <p>
                    Los datos personales serán conservados únicamente durante el tiempo necesario para cumplir con las finalidades descritas o mientras subsista una relación comercial, académica o de atención posventa, respetando los plazos legales exigidos por la normativa tributaria (SUNAT) y de protección al consumidor (INDECOPI). Implementamos protocolos de cifrado HTTPS y acceso restringido para evitar la pérdida o uso no autorizado de la información.
                </p>
            </Section>

            <Section>
                <h2>5. Ejercicio de los Derechos ARCO</h2>
                <p>
                    El titular de los datos personales puede ejercer en cualquier momento sus derechos de <strong>Acceso, Rectificación, Cancelación y Oposición (ARCO)</strong> enviando una comunicación gratuita al correo electrónico <strong>{LEGAL_CONFIG.correoLegal}</strong> con el asunto <em>&ldquo;Solicitud Derechos ARCO&rdquo;</em>, adjuntando su nombre completo, copia de su documento de identidad y el detalle de su requerimiento.
                </p>
            </Section>

            <Section>
                <h2>6. Enlaces a Servicios de Terceros</h2>
                <p>
                    Este sitio web contiene enlaces externos hacia plataformas operadas por terceros (como WhatsApp, Google Maps y el Aula Virtual Q10). El tratamiento de datos dentro de dichas plataformas se rige por sus propias políticas de privacidad y términos de servicio.
                </p>
            </Section>
        </LegalLayout>
    );
}