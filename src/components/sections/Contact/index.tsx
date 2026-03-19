import React from 'react';
import styled from 'styled-components';

const ContactContainer = styled.section`
  padding: var(--spacing-20) 0;
  background-color: var(--color-gray-100);
`;

const ContentContainer = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-4);
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: var(--spacing-12);
`;

const SectionTitle = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: var(--spacing-4);
  
  @media (min-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Divider = styled.div`
  width: 5rem;
  height: 0.25rem;
  background-color: var(--color-accent);
  margin: 0 auto var(--spacing-6) auto;
`;

const SectionDescription = styled.p`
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

const ContactInfoTitle = styled.h3`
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

const ContactLabel = styled.h4`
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

const FormTitle = styled.h3`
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

const ContactSection: React.FC = () => {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Google Ads conversion tracking
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'conversion', {
        'send_to': 'AW-CONVERSION_ID/CONVERSION_LABEL',
        'event_category': 'Contact',
        'event_label': 'Form Submission',
        'value': 1
      });
    }
    
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
    
    // Show success message (in a real app, you'd use a proper notification system)
    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
  };

  return (
    <ContactContainer id="contato">
      <ContentContainer>
        <SectionHeader>
          <SectionTitle>Entre em Contato Conosco</SectionTitle>
          <Divider />
          <SectionDescription>
            Estamos prontos para atender você e responder todas as suas dúvidas. Entre em contato conosco pelos canais abaixo ou preencha o formulário.
          </SectionDescription>
        </SectionHeader>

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
              <FormLabel htmlFor="subject">Assunto</FormLabel>
              <FormInput 
                type="text" 
                id="subject" 
                name="subject" 
                value={formData.subject}
                onChange={handleChange}
                required 
              />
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
          </ContactForm>
        </ContactGrid>
      </ContentContainer>
    </ContactContainer>
  );
};

export default ContactSection;
