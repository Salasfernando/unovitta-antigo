import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const HeroContainer = styled.section`
  position: relative;
  background-color: var(--color-primary);
  color: var(--color-white);
  padding: var(--spacing-20) 0;
`;

const BackgroundPattern = styled.div`
  position: absolute;
  inset: 0;
  opacity: 0.1;
  
  svg {
    width: 100%;
    height: 100%;
  }
`;

const ContentContainer = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-4);
  position: relative;
  z-index: 10;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-12);
  align-items: center;
  
  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const HeroTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: var(--spacing-6);
  
  @media (min-width: 768px) {
    font-size: 3rem;
  }
  
  @media (min-width: 1024px) {
    font-size: 3.5rem;
  }
`;

const HeroText = styled.p`
  font-size: 1.125rem;
  margin-bottom: var(--spacing-8);
  color: var(--color-gray-200);
  
  @media (min-width: 768px) {
    font-size: 1.25rem;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  
  @media (min-width: 640px) {
    flex-direction: row;
  }
`;

const PrimaryButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-3) var(--spacing-6);
  background-color: var(--color-accent);
  color: var(--color-white);
  font-weight: 500;
  border-radius: var(--border-radius);
  transition: var(--transition-default);
  
  &:hover {
    background-color: var(--color-accent);
    opacity: 0.9;
    color: var(--color-white);
  }
`;

const SecondaryButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-3) var(--spacing-6);
  background-color: var(--color-white);
  color: var(--color-primary);
  font-weight: 500;
  border-radius: var(--border-radius);
  transition: var(--transition-default);
  
  &:hover {
    background-color: var(--color-gray-100);
    color: var(--color-primary);
  }
`;

const ImageContainer = styled.div`
  display: none;
  
  @media (min-width: 768px) {
    display: block;
    background-color: rgba(255, 255, 255, 0.1);
    padding: var(--spacing-6);
    border-radius: var(--border-radius-lg);
    backdrop-filter: blur(4px);
  }
`;

const HeroImage = styled.img`
  width: 100%;
  height: auto;
  border-radius: var(--border-radius-lg);
`;

const HeroSection: React.FC = () => {
  return (
    <HeroContainer>
      {/* Background pattern */}
      <BackgroundPattern>
        <svg width="100%" height="100%" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </BackgroundPattern>
      
      <ContentContainer>
        <Grid>
          <div>
            <HeroTitle>
              Juntos, para cuidar melhor de você
            </HeroTitle>
            <HeroText>
              Na UnoVitta, oferecemos serviços de saúde de alta qualidade com foco no bem-estar e na satisfação dos nossos pacientes. Agende sua consulta hoje mesmo!
            </HeroText>
            <ButtonGroup>
              <PrimaryButton to="/contato">
                Agende sua consulta
              </PrimaryButton>
              <SecondaryButton to="/servicos">
                Conheça nossos serviços
              </SecondaryButton>
            </ButtonGroup>
          </div>
          <ImageContainer>
            <HeroImage 
              src="/src/assets/images/placeholder-doctor.svg" 
              alt="Profissionais de saúde UnoVitta" 
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = 'https://via.placeholder.com/500x400?text=UnoVitta+Saúde';
              }}
            />
          </ImageContainer>
        </Grid>
      </ContentContainer>
    </HeroContainer>
  );
};

export default HeroSection;
