import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const FooterContainer = styled.footer`
  background-color: var(--color-primary);
  color: var(--color-white);
  padding-top: var(--spacing-12);
  padding-bottom: var(--spacing-6);
`;

const FooterContent = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-4);
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-8);
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const FooterColumn = styled.div``;

const FooterTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: var(--spacing-4);
`;

const FooterText = styled.p`
  margin-bottom: var(--spacing-4);
`;

const SocialLinks = styled.div`
  display: flex;
  gap: var(--spacing-4);
`;

const SocialLink = styled.a`
  color: var(--color-white);
  
  &:hover {
    color: var(--color-gray-300);
  }
`;

const SocialIcon = styled.svg`
  width: 1.5rem;
  height: 1.5rem;
  fill: currentColor;
`;

const FooterLinksList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
`;

const FooterLinkItem = styled.li``;

const FooterLink = styled(Link)`
  color: var(--color-white);
  transition: var(--transition-default);
  
  &:hover {
    color: var(--color-gray-300);
  }
`;

const ContactItem = styled.div`
  display: flex;
  align-items: flex-start;
  margin-bottom: var(--spacing-3);
`;

const ContactIcon = styled.svg`
  width: 1.25rem;
  height: 1.25rem;
  margin-right: var(--spacing-2);
  margin-top: var(--spacing-1);
  flex-shrink: 0;
`;

const ContactText = styled.span``;

const Copyright = styled.div`
  border-top: 1px solid var(--color-gray-700);
  margin-top: var(--spacing-8);
  padding-top: var(--spacing-6);
  text-align: center;
`;

const Footer: React.FC = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterGrid>
          {/* Coluna 1 - Informações da empresa */}
          <FooterColumn>
            <FooterTitle>UnoVitta</FooterTitle>
            <FooterText>
              Juntos, para cuidar melhor de você. Oferecemos serviços de saúde de alta qualidade com foco no bem-estar e na satisfação dos nossos pacientes.
            </FooterText>
            <SocialLinks>
              <SocialLink href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <SocialIcon viewBox="0 0 24 24">
                  <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
                </SocialIcon>
              </SocialLink>
              <SocialLink href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <SocialIcon viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </SocialIcon>
              </SocialLink>
              <SocialLink href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <SocialIcon viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </SocialIcon>
              </SocialLink>
            </SocialLinks>
          </FooterColumn>

          {/* Coluna 2 - Links rápidos */}
          <FooterColumn>
            <FooterTitle>Links Rápidos</FooterTitle>
            <FooterLinksList>
              <FooterLinkItem>
                <FooterLink to="/">Início</FooterLink>
              </FooterLinkItem>
              <FooterLinkItem>
                <FooterLink to="/sobre">Sobre Nós</FooterLink>
              </FooterLinkItem>
              <FooterLinkItem>
                <FooterLink to="/servicos">Serviços</FooterLink>
              </FooterLinkItem>
              <FooterLinkItem>
                <FooterLink to="/blog">Blog</FooterLink>
              </FooterLinkItem>
              <FooterLinkItem>
                <FooterLink to="/contato">Contato</FooterLink>
              </FooterLinkItem>
            </FooterLinksList>
          </FooterColumn>

          {/* Coluna 3 - Serviços */}
          <FooterColumn>
            <FooterTitle>Nossos Serviços</FooterTitle>
            <FooterLinksList>
              <FooterLinkItem>
                <FooterLink to="/servicos">Consultas Médicas</FooterLink>
              </FooterLinkItem>
              <FooterLinkItem>
                <FooterLink to="/servicos">Exames Laboratoriais</FooterLink>
              </FooterLinkItem>
              <FooterLinkItem>
                <FooterLink to="/servicos">Telemedicina</FooterLink>
              </FooterLinkItem>
              <FooterLinkItem>
                <FooterLink to="/servicos">Especialidades</FooterLink>
              </FooterLinkItem>
              <FooterLinkItem>
                <FooterLink to="/servicos">Programas de Saúde</FooterLink>
              </FooterLinkItem>
            </FooterLinksList>
          </FooterColumn>

          {/* Coluna 4 - Contato */}
          <FooterColumn>
            <FooterTitle>Contato</FooterTitle>
            <ContactItem>
              <ContactIcon fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </ContactIcon>
              <ContactText>
                Av. Principal, 123<br />
                Centro, Cidade - Estado
              </ContactText>
            </ContactItem>
            <ContactItem>
              <ContactIcon fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </ContactIcon>
              <ContactText>(11) 9999-9999</ContactText>
            </ContactItem>
            <ContactItem>
              <ContactIcon fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </ContactIcon>
              <ContactText>contato@unovitta.com.br</ContactText>
            </ContactItem>
          </FooterColumn>
        </FooterGrid>

        {/* Copyright */}
        <Copyright>
          <p>&copy; {new Date().getFullYear()} UnoVitta. Todos os direitos reservados.</p>
        </Copyright>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;
