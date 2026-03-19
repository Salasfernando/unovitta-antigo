import React from 'react';
import styled from 'styled-components';
import SEO from '../../components/SEO';

const BlogContainer = styled.div`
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

const BlogTitle = styled.h2`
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

const ReadMoreLink = styled.a`
  display: inline-flex;
  align-items: center;
  color: var(--color-primary);
  font-weight: 500;
  cursor: pointer;
  
  &:hover {
    text-decoration: underline;
  }
  
  svg {
    width: 1.25rem;
    height: 1.25rem;
    margin-left: var(--spacing-1);
  }
`;

const Pagination = styled.div`
  display: flex;
  justify-content: center;
  margin-top: var(--spacing-12);
  gap: var(--spacing-2);
`;

const PaginationButton = styled.button<{ active?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: var(--border-radius);
  background-color: ${props => props.active ? 'var(--color-primary)' : 'var(--color-white)'};
  color: ${props => props.active ? 'var(--color-white)' : 'var(--color-gray-700)'};
  border: 1px solid ${props => props.active ? 'var(--color-primary)' : 'var(--color-gray-300)'};
  transition: var(--transition-default);
  cursor: pointer;
  
  &:hover {
    background-color: ${props => props.active ? 'var(--color-primary)' : 'var(--color-gray-100)'};
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const Blog: React.FC = () => {
  const [currentPage, setCurrentPage] = React.useState(1);
  const postsPerPage = 6;
  
  // Mock blog posts data - in a real app, you would fetch this from an API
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
    },
    {
      id: 4,
      title: "Alimentação saudável: dicas práticas para o dia a dia",
      excerpt: "Aprenda como incorporar hábitos alimentares saudáveis na sua rotina diária sem complicações, com sugestões práticas e acessíveis.",
      date: "25 de março de 2025",
      author: "Dra. Mariana Santos",
      category: "Nutrição",
      image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 5,
      title: "A importância do sono para a saúde física e mental",
      excerpt: "Descubra por que dormir bem é fundamental para o seu bem-estar e como melhorar a qualidade do seu sono com técnicas simples e eficazes.",
      date: "15 de março de 2025",
      author: "Dr. Carlos Silva",
      category: "Bem-estar",
      image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 6,
      title: "Exercícios físicos: como começar e manter a rotina",
      excerpt: "Confira dicas para iniciar e manter uma rotina de exercícios físicos, adaptando as atividades ao seu perfil e objetivos de saúde.",
      date: "28 de fevereiro de 2025",
      author: "Dra. Ana Oliveira",
      category: "Atividade Física",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 7,
      title: "Saúde mental: como cuidar do seu bem-estar emocional",
      excerpt: "Entenda a importância de cuidar da saúde mental e conheça estratégias para gerenciar o estresse, a ansiedade e outros desafios emocionais.",
      date: "15 de fevereiro de 2025",
      author: "Dr. Roberto Almeida",
      category: "Saúde Mental",
      image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 8,
      title: "Cuidados com a pele: rotina básica para todas as idades",
      excerpt: "Aprenda os cuidados essenciais para manter a pele saudável em qualquer idade, com dicas de produtos e hábitos recomendados por dermatologistas.",
      date: "28 de janeiro de 2025",
      author: "Dra. Mariana Santos",
      category: "Dermatologia",
      image: "https://images.unsplash.com/photo-1513786722788-4b1de50e56a7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 9,
      title: "Hipertensão: como prevenir e controlar a pressão alta",
      excerpt: "Conheça os fatores de risco para hipertensão e as medidas preventivas e de controle para manter a pressão arterial em níveis saudáveis.",
      date: "15 de janeiro de 2025",
      author: "Dr. Carlos Silva",
      category: "Cardiologia",
      image: "https://images.unsplash.com/photo-1576671414121-aa2d80c2d090?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];
  
  // Pagination logic
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = blogPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(blogPosts.length / postsPerPage);
  
  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const handleReadMore = (postId: number) => {
    // Google Analytics event tracking
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'view_item', {
        'event_category': 'Blog',
        'event_label': `Read_Post_${postId}`,
        'value': 1
      });
    }
    
    // Navigate to blog post
    window.location.href = `/blog/${postId}`;
  };

  return (
    <BlogContainer>
      <SEO 
        title="Blog e Artigos"
        description="Artigos e dicas de saúde da UnoVitta. Compartilhamos conhecimento e informações relevantes sobre saúde, procedimentos médicos e cuidados preventivos."
        keywords="blog médico, artigos de saúde, dicas de saúde, bem-estar, prevenção"
        canonical="/blog"
        type="article"
      />
      
      <ContentContainer>
        <PageHeader>
          <PageTitle>Blog e Artigos</PageTitle>
          <Divider />
          <PageDescription>
            Compartilhamos conhecimento e informações relevantes sobre saúde, procedimentos médicos e cuidados preventivos.
          </PageDescription>
        </PageHeader>
        
        <BlogGrid>
          {currentPosts.map(post => (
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
                <ReadMoreLink onClick={() => handleReadMore(post.id)}>
                  Ler mais
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </ReadMoreLink>
              </BlogContent>
            </BlogCard>
          ))}
        </BlogGrid>
        
        {totalPages > 1 && (
          <Pagination>
            <PaginationButton 
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </PaginationButton>
            
            {Array.from({ length: totalPages }).map((_, index) => (
              <PaginationButton
                key={index}
                active={currentPage === index + 1}
                onClick={() => handlePageChange(index + 1)}
              >
                {index + 1}
              </PaginationButton>
            ))}
            
            <PaginationButton 
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </PaginationButton>
          </Pagination>
        )}
      </ContentContainer>
    </BlogContainer>
  );
};

export default Blog;
