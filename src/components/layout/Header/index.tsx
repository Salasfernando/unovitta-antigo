import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import Logo from '../../ui/Logo/index';

const HeaderContainer = styled.header`
  background-color: var(--color-white);
  box-shadow: var(--shadow);
  position: sticky;
  top: 0;
  z-index: 50;
`;

const HeaderContent = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--spacing-4);
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
`;

const LogoText = styled.span`
  margin-left: var(--spacing-2);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-primary);
`;

const DesktopNav = styled.nav`
  display: none;
  
  @media (min-width: 768px) {
    display: flex;
    gap: var(--spacing-8);
  }
`;

const NavLink = styled(Link)`
  color: var(--color-dark);
  transition: var(--transition-default);
  
  &:hover {
    color: var(--color-primary);
  }
`;

const CTAButton = styled(Link)`
  display: none;
  
  @media (min-width: 768px) {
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
  }
`;

const MobileMenuButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  color: var(--color-dark);
  
  @media (min-width: 768px) {
    display: none;
  }
`;

const MobileMenu = styled.div`
  display: flex;
  flex-direction: column;
  padding-bottom: var(--spacing-4);
  margin-top: var(--spacing-4);
  
  @media (min-width: 768px) {
    display: none;
  }
`;

const MobileNavLink = styled(Link)`
  color: var(--color-dark);
  padding: var(--spacing-2) 0;
  transition: var(--transition-default);
  
  &:hover {
    color: var(--color-primary);
  }
`;

const MobileCTAButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  text-align: center;
  padding: var(--spacing-3) var(--spacing-6);
  margin-top: var(--spacing-4);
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

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <HeaderContainer>
      <HeaderContent>
        {/* Logo */}
        <LogoContainer>
          <Link to="/" style={{ display: 'flex', alignItems: 'center' }}>
            <Logo />
            <LogoText>UnoVitta</LogoText>
          </Link>
        </LogoContainer>

        {/* Desktop Navigation */}
        <DesktopNav>
          <NavLink to="/">Início</NavLink>
          <NavLink to="/sobre">Sobre</NavLink>
          <NavLink to="/servicos">Serviços</NavLink>
          <NavLink to="/blog">Blog</NavLink>
          <NavLink to="/contato">Contato</NavLink>
        </DesktopNav>

        {/* CTA Button - Desktop */}
        <CTAButton to="/contato">
          Agende sua consulta
        </CTAButton>

        {/* Mobile Menu Button */}
        <MobileMenuButton
          onClick={toggleMenu}
          aria-label="Menu"
        >
          <svg
            width="24"
            height="24"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {isMenuOpen ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </MobileMenuButton>
      </HeaderContent>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <MobileMenu>
          <MobileNavLink to="/" onClick={() => setIsMenuOpen(false)}>
            Início
          </MobileNavLink>
          <MobileNavLink to="/sobre" onClick={() => setIsMenuOpen(false)}>
            Sobre
          </MobileNavLink>
          <MobileNavLink to="/servicos" onClick={() => setIsMenuOpen(false)}>
            Serviços
          </MobileNavLink>
          <MobileNavLink to="/blog" onClick={() => setIsMenuOpen(false)}>
            Blog
          </MobileNavLink>
          <MobileNavLink to="/contato" onClick={() => setIsMenuOpen(false)}>
            Contato
          </MobileNavLink>
          <MobileCTAButton to="/contato" onClick={() => setIsMenuOpen(false)}>
            Agende sua consulta
          </MobileCTAButton>
        </MobileMenu>
      )}
    </HeaderContainer>
  );
};

export default Header;
