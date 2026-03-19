import React from 'react';
import styled from 'styled-components';
import SEO from '../../components/SEO';

const ServicesContainer = styled.div`
  padding: var(--spacing-20) 0;
`;

const ContentContainer = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-4);
`;

const PageHeader = styled.header`
  text-align: center;
  margin-bottom: var(--spacing-12);
`;

const PageTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: var(--spacing-4);
  
  @media (min-width: 768px) {
    font-size: 3rem;
  }
`;

const Divider = styled.div`
  width: 5rem;
  height: 0.25rem;
  background-color: var(--color-accent);
  margin: 0 auto var(--spacing-6) auto;
`;

const PageDescription = styled.p`
  font-size: 1.125rem;
  color: var(--color-gray-600);
  max-width: 48rem;
  margin: 0 auto;
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-8);
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const ServiceCard = styled.div`
  background-color: var(--color-white);
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: var(--transition-default);
  
  &:hover {
    transform: translateY(-0.25rem);
    box-shadow: var(--shadow-md);
  }
`;

const ServiceImage = styled.div`
  width: 100%;
  height: 250px;
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
    
    ${ServiceCard}:hover & {
      transform: scale(1.05);
    }
  }
`;

const ServiceContent = styled.div`
  padding: var(--spacing-6);
`;

const ServiceTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: var(--spacing-3);
`;

const ServiceDescription = styled.p`
  color: var(--color-gray-700);
  margin-bottom: var(--spacing-4);
`;

const ServiceFeatures = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 var(--spacing-4) 0;
`;

const ServiceFeatureItem = styled.li`
  display: flex;
  align-items: flex-start;
  margin-bottom: var(--spacing-2);
  
  svg {
    width: 1.25rem;
    height: 1.25rem;
    color: var(--color-accent);
    margin-right: var(--spacing-2);
    flex-shrink: 0;
  }
`;

const ServiceCTA = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-3) var(--spacing-6);
  background-color: var(--color-primary);
  color: var(--color-white);
  font-weight: 500;
  border-radius: var(--border-radius);
  transition: var(--transition-default);
  border: none;
  cursor: pointer;
  
  &:hover {
    background-color: var(--color-primary);
    opacity: 0.9;
  }
`;

const Services: React.FC = () => {
  const services = [
    {
      id: 1,
      title: 'Consultas Médicas',
      description: 'Atendimento médico personalizado com profissionais qualificados em diversas especialidades.',
      features: [
        'Clínica Médica',
        'Cardiologia',
        'Dermatologia',
        'Ortopedia',
        'Ginecologia',
        'Pediatria'
      ],
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 2,
      title: 'Exames Laboratoriais',
      description: 'Realizamos diversos tipos de exames com tecnologia de ponta e resultados rápidos e precisos.',
      features: [
        'Exames de sangue',
        'Exames de urina',
        'Exames hormonais',
        'Exames bioquímicos',
        'Exames de imagem',
        'Resultados online'
      ],
      image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 3,
      title: 'Telemedicina',
      description: 'Consultas online com a mesma qualidade do atendimento presencial, no conforto da sua casa.',
      features: [
        'Consultas por vídeo',
        'Renovação de receitas',
        'Orientações médicas',
        'Acompanhamento de tratamentos',
        'Plataforma segura',
        'Disponível 24/7'
      ],
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 4,
      title: 'Check-up Completo',
      description: 'Avaliação completa da sua saúde com exames e consultas para prevenção e diagnóstico precoce.',
      features: [
        'Avaliação clínica',
        'Exames laboratoriais',
        'Exames de imagem',
        'Avaliação cardiológica',
        'Relatório completo',
        'Orientações personalizadas'
      ],
      image: 'https://images.unsplash.com/photo-1530026186672-2cd00ffc50fe?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    }
  ];

  const handleSchedule = (serviceId: number, serviceTitle: string) => {
    // Google Ads conversion tracking
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'conversion', {
        'send_to': 'AW-CONVERSION_ID/CONVERSION_LABEL',
        'event_category': 'Services',
        'event_label': `Schedule_${serviceTitle}`,
        'value': 1
      });
    }
    
    // Redirecionar para página de contato
    window.location.href = '/contato?service=' + serviceId;
  };

  return (
    <ServicesContainer>
      <SEO 
        title="Nossos Serviços"
        description="Conheça os serviços de saúde oferecidos pela UnoVitta, com foco em qualidade, conforto e resultados duradouros."
        keywords="consultas médicas, exames laboratoriais, telemedicina, check-up, especialidades médicas"
        canonical="/servicos"
      />
      
      <ContentContainer>
        <PageHeader>
          <PageTitle>Nossos Serviços</PageTitle>
          <Divider />
          <PageDescription>
            Oferecemos uma ampla gama de serviços médicos com foco em qualidade, conforto e resultados duradouros. Conheça nossas especialidades:
          </PageDescription>
        </PageHeader>
        
        <ServicesGrid>
          {services.map(service => (
            <ServiceCard key={service.id}>
              <ServiceImage>
                <img 
                  src={service.image} 
                  alt={service.title}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://via.placeholder.com/800x400?text=Serviço+UnoVitta';
                  }}
                />
              </ServiceImage>
              <ServiceContent>
                <ServiceTitle>{service.title}</ServiceTitle>
                <ServiceDescription>{service.description}</ServiceDescription>
                <ServiceFeatures>
                  {service.features.map((feature, index) => (
                    <ServiceFeatureItem key={index}>
                      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </ServiceFeatureItem>
                  ))}
                </ServiceFeatures>
                <ServiceCTA onClick={() => handleSchedule(service.id, service.title)}>
                  Agendar Consulta
                </ServiceCTA>
              </ServiceContent>
            </ServiceCard>
          ))}
        </ServicesGrid>
      </ContentContainer>
    </ServicesContainer>
  );
};

export default Services;
