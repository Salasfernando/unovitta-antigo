import React from 'react';
import styled from 'styled-components';
import SEO from '../../components/SEO';
import HeroSection from '../../components/sections/Hero';
import AboutSection from '../../components/sections/About';
import ServicesSection from '../../components/sections/Services';
import TestimonialsSection from '../../components/sections/Testimonials';
import ContactSection from '../../components/sections/Contact';
import BlogSection from '../../components/sections/Blog';

const HomeContainer = styled.div``;

const Home: React.FC = () => {
  return (
    <HomeContainer>
      <SEO 
        title="Juntos, pra cuidar melhor de você!"
        description="A UnoVitta oferece serviços de saúde de alta qualidade com foco no bem-estar e na satisfação dos nossos pacientes. Agende sua consulta hoje mesmo!"
        keywords="clínica médica, saúde, consultas, exames, telemedicina, bem-estar"
        canonical="/"
      />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <TestimonialsSection />
      <BlogSection />
      <ContactSection />
    </HomeContainer>
  );
};

export default Home;
