import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const BlogContainer = styled.section`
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

const BlogGrid = styled.div`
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

const BlogCard = styled.article`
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

const BlogImageContainer = styled.div`
  width: 100%;
  height: 200px;
  overflow: hidden;
`;

const BlogImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
  
  ${BlogCard}:hover & {
    transform: scale(1.05);
  }
`;

const BlogContent = styled.div`
  padding: var(--spacing-6);
`;

const BlogMeta = styled.div`
  display: flex;
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-3);
  font-size: 0.875rem;
  color: var(--color-gray-500);
`;

const BlogDate = styled.span``;

const BlogAuthor = styled.span``;

const BlogCategory = styled.span``;

const BlogTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: var(--spacing-3);
  line-height: 1.4;
`;

const BlogExcerpt = styled.p`
  color: var(--color-gray-600);
  margin-bottom: var(--spacing-4);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const ReadMoreLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  color: var(--color-primary);
  font-weight: 500;
  
  &:hover {
    text-decoration: underline;
  }
  
  svg {
    width: 1.25rem;
    height: 1.25rem;
    margin-left: var(--spacing-1);
  }
`;

const ViewAllButton = styled(Link)`
  display: block;
  text-align: center;
  margin-top: var(--spacing-12);
  padding: var(--spacing-3) var(--spacing-6);
  background-color: transparent;
  color: var(--color-primary);
  font-weight: 500;
  border: 2px solid var(--color-primary);
  border-radius: var(--border-radius);
  transition: var(--transition-default);
  width: fit-content;
  margin-left: auto;
  margin-right: auto;
  
  &:hover {
    background-color: var(--color-primary);
    color: var(--color-white);
  }
`;

const BlogSection: React.FC = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Como manter uma boa saúde durante o ano todo",
      excerpt: "Descubra dicas práticas e eficazes para manter sua saúde em dia durante todas as estações do ano, com hábitos simples que fazem toda a diferença.",
      date: "15 de maio de 2025",
      author: "Dr. Carlos Silva",
      category: "Saúde Preventiva",
      image: "https://images.unsplash.com/photo-1511688878353-3a2f5be94cd7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      title: "Os benefícios da telemedicina para pacientes e médicos",
      excerpt: "A telemedicina revolucionou o acesso à saúde. Conheça as vantagens dessa modalidade de atendimento tanto para pacientes quanto para profissionais de saúde.",
      date: "28 de abril de 2025",
      author: "Dra. Ana Oliveira",
      category: "Telemedicina",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "Exames preventivos: quais você deve fazer regularmente",
      excerpt: "Saiba quais são os exames preventivos essenciais para cada faixa etária e como eles podem ajudar a detectar problemas de saúde precocemente.",
      date: "10 de abril de 2025",
      author: "Dr. Roberto Almeida",
      category: "Prevenção",
      image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <BlogContainer id="blog">
      <ContentContainer>
        <SectionHeader>
          <SectionTitle>Artigos e Dicas de Saúde</SectionTitle>
          <Divider />
          <SectionDescription>
            Compartilhamos conhecimento e informações relevantes sobre saúde, procedimentos médicos e cuidados preventivos.
          </SectionDescription>
        </SectionHeader>

        <BlogGrid>
          {blogPosts.map((post) => (
            <BlogCard key={post.id}>
              <BlogImageContainer>
                <BlogImage 
                  src={post.image} 
                  alt={post.title}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://via.placeholder.com/800x400?text=UnoVitta+Blog';
                  }}
                />
              </BlogImageContainer>
              <BlogContent>
                <BlogMeta>
                  <BlogDate>{post.date}</BlogDate>
                  <BlogAuthor>{post.author}</BlogAuthor>
                  <BlogCategory>{post.category}</BlogCategory>
                </BlogMeta>
                <BlogTitle>{post.title}</BlogTitle>
                <BlogExcerpt>{post.excerpt}</BlogExcerpt>
                <ReadMoreLink to={`/blog/${post.id}`}>
                  Ler mais
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </ReadMoreLink>
              </BlogContent>
            </BlogCard>
          ))}
        </BlogGrid>

        <ViewAllButton to="/blog">
          Ver todos os artigos
        </ViewAllButton>
      </ContentContainer>
    </BlogContainer>
  );
};

export default BlogSection;
