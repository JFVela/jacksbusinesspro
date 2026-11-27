import styled from "styled-components";

export const BannerCtaEmpresaWrapper = styled.section`
  width: 100%;
  margin-top: 2rem;
  background: linear-gradient(135deg, #003b73 0%, #004b93 100%);
  border-radius: 16px;
  padding: 2.5rem 3rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2.5rem;
  box-shadow: 0 10px 25px rgba(0, 59, 115, 0.18);

  @media (max-width: 992px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 2rem;
    gap: 1.5rem;
  }
`;

export const BannerCtaEmpresaInfo = styled.div`
  flex: 1;
  max-width: 640px;

  h3 {
    color: #ffffff;
    font-size: clamp(1.35rem, 2.2vw, 1.75rem);
    font-weight: 700;
    line-height: 1.25;
    margin: 0 0 0.6rem 0;
  }

  p {
    color: rgba(255, 255, 255, 0.88);
    font-size: 1.05rem;
    line-height: 1.5;
    margin: 0;
  }
`;

export const BannerCtaEmpresaAccion = styled.div`
  flex-shrink: 0;

  @media (max-width: 576px) {
    width: 100%;

    a,
    button {
      width: 100%;
      justify-content: center;
    }
  }
`;