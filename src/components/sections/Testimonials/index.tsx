import React from 'react';
import styled from 'styled-components';

const TestimonialsContainer = styled.section`
  padding: var(--spacing-20) 0;
  background-color: var(--color-white);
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

const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-8);
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const TestimonialCard = styled.div`
  background-color: var(--color-gray-100);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-6);
  box-shadow: var(--shadow);
  transition: var(--transition-default);
  
  &:hover {
    transform: translateY(-0.25rem);
    box-shadow: var(--shadow-md);
  }
`;

const QuoteIcon = styled.div`
  color: var(--color-primary);
  margin-bottom: var(--spacing-4);
  
  svg {
    width: 2.5rem;
    height: 2.5rem;
    opacity: 0.3;
  }
`;

const TestimonialText = styled.blockquote`
  font-size: 1rem;
  color: var(--color-gray-700);
  margin-bottom: var(--spacing-4);
  font-style: italic;
  line-height: 1.6;
`;

const TestimonialAuthor = styled.div`
  display: flex;
  align-items: center;
`;

const AuthorAvatar = styled.div`
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  background-color: var(--color-gray-300);
  margin-right: var(--spacing-3);
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const AuthorInfo = styled.div``;

const AuthorName = styled.h4`
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
`;

const AuthorRole = styled.p`
  font-size: 0.875rem;
  color: var(--color-gray-500);
`;

const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      text: "Só tenho a agradecer a UnoVitta e toda equipe. Fizemos um processo completo de recuperação e de estética e fiquei muito satisfeito com os resultados. A equipe sempre muito profissional, atenciosa e dedicada para que o resultado final fosse o melhor possível. A clínica e o trabalho foram impecáveis! Recomendo demais!",
      author: "Carlos Silva",
      role: "Paciente desde 2023",
      avatar: "https://randomuser.me/api/portraits/men/1.jpg"
    },
    {
      id: 2,
      text: "Conheci o trabalho impecável da UnoVitta por meio dos meus amigos e fiquei impressionada. Eles deixam o atendimento bonito e muito natural. O atendimento é incrível desde o primeiro contato. Viajei de outra cidade para realizar o procedimento, e tanto os médicos quanto a equipe fizeram todas as acomodações possíveis para me atender. Eles são muito solícitos e profissionais.",
      author: "Ana Oliveira",
      role: "Paciente desde 2022",
      avatar: "https://randomuser.me/api/portraits/women/2.jpg"
    },
    {
      id: 3,
      text: "Gostaria de agradecer à UnoVitta por toda atenção e dedicação, atendimento totalmente humanizado. Ótimos profissionais, atentos aos detalhes e ao bem estar do paciente. Melhor experiência que tive até hoje em uma clínica. Obrigada!",
      author: "Mariana Santos",
      role: "Paciente desde 2024",
      avatar: "https://randomuser.me/api/portraits/women/3.jpg"
    },
    {
      id: 4,
      text: "Recentemente passei por uma situação traumática e a equipe da UnoVitta soube conduzir a situação com muito profissionalismo, passando muita confiança em um momento de incerteza, cuidando além da questão estética. Ah, sempre atentos às inovações do mercado para melhor atender os clientes. Obrigado pelas sugestões, empenho e profissionalismo.",
      author: "Roberto Almeida",
      role: "Paciente desde 2021",
      avatar: "https://randomuser.me/api/portraits/men/4.jpg"
    },
    {
      id: 5,
      text: "Completamente encantada com a Clínica e principalmente com o cuidado, atenção, detalhes e profissionalismo da equipe. Atualizados de tudo que é mais recente no mercado com alto conhecimento. Recomento muito!",
      author: "Juliana Costa",
      role: "Paciente desde 2023",
      avatar: "https://randomuser.me/api/portraits/women/5.jpg"
    },
    {
      id: 6,
      text: "Uma das melhores clínicas da cidade. Provavelmente da região. Profissionais excelentes além de um administrativo super competente. Recomendo para todos que buscam qualidade e excelência no atendimento.",
      author: "Pedro Mendes",
      role: "Paciente desde 2022",
      avatar: "https://randomuser.me/api/portraits/men/6.jpg"
    }
  ];

  return (
    <TestimonialsContainer id="depoimentos">
      <ContentContainer>
        <SectionHeader>
          <SectionTitle>O Que Nossos Pacientes Dizem</SectionTitle>
          <Divider />
          <SectionDescription>
            A satisfação de nossos pacientes é nossa maior recompensa. Confira alguns depoimentos de quem já transformou sua saúde conosco:
          </SectionDescription>
        </SectionHeader>

        <TestimonialsGrid>
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id}>
              <QuoteIcon>
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </QuoteIcon>
              <TestimonialText>
                {testimonial.text}
              </TestimonialText>
              <TestimonialAuthor>
                <AuthorAvatar>
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.author}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://via.placeholder.com/150?text=Paciente';
                    }}
                  />
                </AuthorAvatar>
                <AuthorInfo>
                  <AuthorName>{testimonial.author}</AuthorName>
                  <AuthorRole>{testimonial.role}</AuthorRole>
                </AuthorInfo>
              </TestimonialAuthor>
            </TestimonialCard>
          ))}
        </TestimonialsGrid>
      </ContentContainer>
    </TestimonialsContainer>
  );
};

export default TestimonialsSection;
