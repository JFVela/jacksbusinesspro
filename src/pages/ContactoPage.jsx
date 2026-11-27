import styled from 'styled-components'
import { Contenedor, BaseSection } from '@/components/ui/StyledElements'
import {
  ContactHeaderSection,
  ContactInfoCard,
  ContactMapCard,
  ContactSocialCard,
  ContactFormCard,
} from '@/components/ui/ContactComponents'

const ContactBodySection = styled(BaseSection)`
  background-color: var(--bg-alterno);

  .left-stack {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
`

export default function ContactoPage() {
  return (
    <>
      <ContactHeaderSection />

      <ContactBodySection>
        <Contenedor>
          <div className="row g-4 g-lg-5 align-items-stretch">
            {/* Columna Izquierda: Info + Google Maps + Redes Sociales */}
            <div className="col-12 col-lg-5">
              <div className="left-stack">
                <ContactInfoCard />
                <ContactMapCard />
                <ContactSocialCard />
              </div>
            </div>

            {/* Columna Derecha: Formulario funcional */}
            <div className="col-12 col-lg-7">
              <ContactFormCard />
            </div>
          </div>
        </Contenedor>
      </ContactBodySection>
    </>
  )
}