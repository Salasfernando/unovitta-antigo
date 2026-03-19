import React from 'react';
import styled from 'styled-components';
import SEO from '../../components/SEO';

const ContactContainer = styled.div`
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

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-8);
  
  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const ContactInfo = styled.div``;

const ContactInfoTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: var(--spacing-6);
`;

const ContactInfoList = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);
`;

const ContactItem = styled.div`
  display: flex;
  align-items: flex-start;
`;

const ContactIcon = styled.div`
  width: 3rem;
  height: 3rem;
  background-color: var(--color-primary);
  color: var(--color-white);
  border-radius: var(--border-radius);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: var(--spacing-4);
  flex-shrink: 0;
  
  svg {
    width: 1.5rem;
    height: 1.5rem;
  }
`;

const ContactDetails = styled.div``;

const ContactLabel = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  margin-bottom: var(--spacing-2);
`;

const ContactText = styled.p`
  color: var(--color-gray-600);
  margin-bottom: var(--spacing-2);
`;

const ContactLink = styled.a`
  color: var(--color-primary);
  font-weight: 500;
  transition: var(--transition-default);
  
  &:hover {
    color: var(--color-primary);
    text-decoration: underline;
  }
`;

const ContactForm = styled.form`
  background-color: var(--color-white);
  padding: var(--spacing-8);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow);
`;

const FormTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: var(--spacing-6);
`;

const FormGroup = styled.div`
  margin-bottom: var(--spacing-4);
`;

const FormLabel = styled.label`
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  margin-bottom: var(--spacing-2);
  color: var(--color-gray-700);
`;

const FormInput = styled.input`
  width: 100%;
  padding: var(--spacing-3) var(--spacing-4);
  border: 1px solid var(--color-gray-300);
  border-radius: var(--border-radius);
  font-size: 1rem;
  transition: var(--transition-default);
  
  &:focus {
    outline: none;
    border-color: var(--color-primary);
    box-shadow: 0 0 0 2px rgba(0, 86, 179, 0.2);
  }
`;

const FormSelect = styled.select`
  width: 100%;
  padding: var(--spacing-3) var(--spacing-4);
  border: 1px solid var(--color-gray-300);
  border-radius: var(--border-radius);
  font-size: 1rem;
  transition: var(--transition-default);
  background-color: var(--color-white);
  
  &:focus {
    outline: none;
    border-color: var(--color-primary);
    box-shadow: 0 0 0 2px rgba(0, 86, 179, 0.2);
  }
`;

const FormTextarea = styled.textarea`
  width: 100%;
  padding: var(--spacing-3) var(--spacing-4);
  border: 1px solid var(--color-gray-300);
  border-radius: var(--border-radius);
  font-size: 1rem;
  transition: var(--transition-default);
  min-height: 150px;
  resize: vertical;
  
  &:focus {
    outline: none;
    border-color: var(--color-primary);
    box-shadow: 0 0 0 2px rgba(0, 86, 179, 0.2);
  }
`;

const SubmitButton = styled.button`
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
  width: 100%;
  
  &:hover {
    background-color: var(--color-primary);
    opacity: 0.9;
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(0, 86, 179, 0.2);
  }
`;

const MapSection = styled.section`
  margin-top: var(--spacing-16);
`;

const MapTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: var(--spacing-6);
  text-align: center;
`;

const MapContainer = styled.div`
  width: 100%;
  height: 400px;
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  
  iframe {
    width: 100%;
    height: 100%;
    border: 0;
  }
`;

const Contact: React.FC = () => {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  
  const [formSubmitted, setFormSubmitted] = React.useState(false);
  
  React.useEffect(() => {
    // Check if there's a service parameter in the URL
    const params = new URLSearchParams(window.location.search);
    const serviceId = params.get('service');
    
    if (serviceId) {
      setFormData(prev => ({
        ...prev,
        service: serviceId
      }));
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Google Ads conversion tracking
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'conversion', {
        'send_to': 'AW-CONVERSION_ID/CONVERSION_LABEL',
        'event_category': 'Contact',
        'event_label': 'Form Submission',
        'value': 1
      });
    }
    
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    
    // Show success message
    setFormSubmitted(true);
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
  };

  return (
    <ContactContainer>
      <SEO 
        title="Contato"
        description="Entre em contato com a UnoVitta. Estamos prontos para atender você e responder todas as suas dúvidas sobre nossos serviços de saúde."
        keywords="contato, agendar consulta, localização, telefone, email, formulário de contato"
        canonical="/contato"
      />
      
      <ContentContainer>
        <PageHeader>
          <PageTitle>Entre em Contato</PageTitle>
          <Divider />
          <PageDescription>
            Estamos prontos para atender você e responder todas as suas dúvidas. Entre em contato conosco pelos canais abaixo ou preencha o formulário.
          </PageDescription>
        </PageHeader>
        
        <ContactGrid>
          <ContactInfo>
            <ContactInfoTitle>Informações de Contato</ContactInfoTitle>
            <ContactInfoList>
              <ContactItem>
                <ContactIcon>
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </ContactIcon>
                <ContactDetails>
                  <ContactLabel>Endereço</ContactLabel>
                  <ContactText>
                    Av. Principal, 123<br />
                    Centro, Cidade - Estado<br />
                    CEP: 00000-000
                  </ContactText>
                  <ContactLink href="https://maps.google.com" target="_blank" rel="noopener noreferrer">
                    Ver no mapa
                  </ContactLink>
                </ContactDetails>
              </ContactItem>

              <ContactItem>
                <ContactIcon>
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </ContactIcon>
                <ContactDetails>
                  <ContactLabel>Telefone</ContactLabel>
                  <ContactText>(11) 9999-9999</ContactText>
                  <ContactLink href="tel:+551199999999">
                    Ligar agora
                  </ContactLink>
                </ContactDetails>
              </ContactItem>

              <ContactItem>
                <ContactIcon>
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </ContactIcon>
                <ContactDetails>
                  <ContactLabel>Email</ContactLabel>
                  <ContactText>contato@unovitta.com.br</ContactText>
                  <ContactLink href="mailto:contato@unovitta.com.br">
                    Enviar email
                  </ContactLink>
                </ContactDetails>
              </ContactItem>

              <ContactItem>
                <ContactIcon>
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </ContactIcon>
                <ContactDetails>
                  <ContactLabel>Horário de Atendimento</ContactLabel>
                  <ContactText>
                    Segunda a Sexta: 8h às 18h<br />
                    Sábado: 8h às 12h
                  </ContactText>
                </ContactDetails>
              </ContactItem>
            </ContactInfoList>
          </ContactInfo>

          <ContactForm onSubmit={handleSubmit}>
            <FormTitle>Envie uma Mensagem</FormTitle>
            
            {formSubmitted ? (
              <div>
                <p style={{ color: 'var(--color-accent)', marginBottom: 'var(--spacing-4)' }}>
                  Mensagem enviada com sucesso! Entraremos em contato em breve.
                </p>
                <SubmitButton type="button" onClick={() => setFormSubmitted(false)}>
                  Enviar nova mensagem
                </SubmitButton>
              </div>
            ) : (
              <>
                <FormGroup>
                  <FormLabel htmlFor="name">Nome Completo</FormLabel>
                  <FormInput 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name}
                    onChange={handleChange}
                    required 
                  />
                </FormGroup>
                
                <FormGroup>
                  <FormLabel htmlFor="email">Email</FormLabel>
                  <FormInput 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleChange}
                    required 
                  />
                </FormGroup>
                
                <FormGroup>
                  <FormLabel htmlFor="phone">Telefone</FormLabel>
                  <FormInput 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    value={formData.phone}
                    onChange={handleChange}
                    required 
                  />
                </FormGroup>
                
                <FormGroup>
                  <FormLabel htmlFor="service">Serviço de Interesse</FormLabel>
                  <FormSelect 
                    id="service" 
                    name="service" 
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Selecione um serviço</option>
                    <option value="1">Consultas Médicas</option>
                    <option value="2">Exames Laboratoriais</option>
                    <option value="3">Telemedicina</option>
                    <option value="4">Check-up Completo</option>
                    <option value="5">Outros</option>
                  </FormSelect>
                </FormGroup>
                
                <FormGroup>
                  <FormLabel htmlFor="message">Mensagem</FormLabel>
                  <FormTextarea 
                    id="message" 
                    name="message" 
                    value={formData.message}
                    onChange={handleChange}
                    required 
                  />
                </FormGroup>
                
                <SubmitButton type="submit">
                  Enviar Mensagem
                </SubmitButton>
              </>
            )}
          </ContactForm>
        </ContactGrid>
        
        <MapSection>
          <MapTitle>Nossa Localização</MapTitle>
          <MapContainer>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1976900292297!2d-46.65390548502406!3d-23.56507478468041!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1621436689867!5m2!1spt-BR!2sbr" 
              allowFullScreen 
              loading="lazy" 
              title="Localização UnoVitta"
            />
          </MapContainer>
        </MapSection>
      </ContentContainer>
    </ContactContainer>
  );
};

export default Contact;
