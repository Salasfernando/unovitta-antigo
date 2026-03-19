import React from 'react';
import styled from 'styled-components';
import { useParams, Link } from 'react-router-dom';

const BlogPostContainer = styled.div`
  padding: var(--spacing-20) 0;
  background-color: var(--color-white);
`;

const ContentContainer = styled.div`
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  padding: 0 var(--spacing-4);
`;

const BlogHeader = styled.header`
  margin-bottom: var(--spacing-8);
`;

const BlogTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: var(--spacing-6);
  line-height: 1.2;
  
  @media (min-width: 768px) {
    font-size: 3rem;
  }
`;

const BlogMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-6);
  font-size: 1rem;
  color: var(--color-gray-500);
`;

const BlogDate = styled.span`
  display: flex;
  align-items: center;
  
  svg {
    width: 1.25rem;
    height: 1.25rem;
    margin-right: var(--spacing-2);
  }
`;

const BlogAuthor = styled.span`
  display: flex;
  align-items: center;
  
  svg {
    width: 1.25rem;
    height: 1.25rem;
    margin-right: var(--spacing-2);
  }
`;

const BlogCategory = styled.span`
  display: flex;
  align-items: center;
  
  svg {
    width: 1.25rem;
    height: 1.25rem;
    margin-right: var(--spacing-2);
  }
`;

const FeaturedImage = styled.div`
  width: 100%;
  height: 400px;
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  margin-bottom: var(--spacing-8);
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const BlogContent = styled.div`
  font-size: 1.125rem;
  line-height: 1.7;
  color: var(--color-gray-800);
  
  p {
    margin-bottom: var(--spacing-6);
  }
  
  h2 {
    font-size: 1.75rem;
    font-weight: 700;
    margin-top: var(--spacing-10);
    margin-bottom: var(--spacing-4);
  }
  
  h3 {
    font-size: 1.5rem;
    font-weight: 700;
    margin-top: var(--spacing-8);
    margin-bottom: var(--spacing-4);
  }
  
  ul, ol {
    margin-bottom: var(--spacing-6);
    padding-left: var(--spacing-6);
  }
  
  li {
    margin-bottom: var(--spacing-2);
  }
  
  blockquote {
    border-left: 4px solid var(--color-primary);
    padding-left: var(--spacing-4);
    font-style: italic;
    margin: var(--spacing-6) 0;
    color: var(--color-gray-600);
  }
`;

const ShareSection = styled.div`
  margin-top: var(--spacing-10);
  padding-top: var(--spacing-6);
  border-top: 1px solid var(--color-gray-200);
`;

const ShareTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: var(--spacing-4);
`;

const ShareButtons = styled.div`
  display: flex;
  gap: var(--spacing-3);
`;

const ShareButton = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background-color: var(--color-primary);
  color: var(--color-white);
  transition: var(--transition-default);
  
  &:hover {
    opacity: 0.9;
    transform: translateY(-2px);
  }
  
  svg {
    width: 1.25rem;
    height: 1.25rem;
  }
`;

const RelatedPosts = styled.div`
  margin-top: var(--spacing-16);
  padding-top: var(--spacing-8);
  border-top: 1px solid var(--color-gray-200);
`;

const RelatedTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: var(--spacing-6);
  text-align: center;
`;

const RelatedGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-6);
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const RelatedCard = styled.article`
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

const RelatedImageContainer = styled.div`
  width: 100%;
  height: 150px;
  overflow: hidden;
`;

const RelatedImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
  
  ${RelatedCard}:hover & {
    transform: scale(1.05);
  }
`;

const RelatedContent = styled.div`
  padding: var(--spacing-4);
`;

const RelatedPostTitle = styled.h4`
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: var(--spacing-2);
  line-height: 1.4;
`;

const RelatedPostLink = styled(Link)`
  color: var(--color-primary);
  font-weight: 500;
  font-size: 0.875rem;
  
  &:hover {
    text-decoration: underline;
  }
`;

const BackToButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  margin-bottom: var(--spacing-6);
  color: var(--color-primary);
  font-weight: 500;
  
  &:hover {
    text-decoration: underline;
  }
  
  svg {
    width: 1.25rem;
    height: 1.25rem;
    margin-right: var(--spacing-2);
  }
`;

const BlogPost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  
  // Mock data - in a real app, you would fetch this from an API
  const post = {
    id: id || '1',
    title: "Como manter uma boa saúde durante o ano todo",
    content: `
      <p>A manutenção da saúde é um compromisso diário que requer atenção e cuidados constantes. Neste artigo, vamos explorar estratégias eficazes para manter o bem-estar físico e mental ao longo de todo o ano, independentemente da estação.</p>
      
      <h2>A importância da alimentação balanceada</h2>
      
      <p>Uma alimentação equilibrada é a base para uma boa saúde. Inclua em sua dieta diária:</p>
      
      <ul>
        <li>Frutas e vegetais frescos, que fornecem vitaminas e minerais essenciais</li>
        <li>Proteínas magras, como peixes, aves e leguminosas</li>
        <li>Grãos integrais, que são ricos em fibras</li>
        <li>Gorduras saudáveis, presentes em alimentos como abacate, azeite e castanhas</li>
      </ul>
      
      <p>Evite o consumo excessivo de alimentos processados, açúcares refinados e gorduras trans, que podem contribuir para o desenvolvimento de doenças crônicas.</p>
      
      <h2>Atividade física regular</h2>
      
      <p>O exercício físico regular é fundamental para manter a saúde cardiovascular, fortalecer os músculos e ossos, além de melhorar o humor e reduzir o estresse. Recomenda-se pelo menos 150 minutos de atividade moderada por semana, distribuídos ao longo dos dias.</p>
      
      <p>Escolha atividades que você goste, como caminhada, natação, ciclismo ou dança, para tornar o exercício uma parte prazerosa da sua rotina.</p>
      
      <h2>Hidratação adequada</h2>
      
      <p>Beber água suficiente é essencial para o funcionamento adequado do organismo. A água ajuda na digestão, na absorção de nutrientes, na regulação da temperatura corporal e na eliminação de toxinas.</p>
      
      <p>A quantidade ideal varia de pessoa para pessoa, mas uma boa referência é consumir cerca de 2 litros de água por dia, ajustando conforme seu nível de atividade física e as condições climáticas.</p>
      
      <h2>Sono de qualidade</h2>
      
      <p>O sono é um período de restauração para o corpo e a mente. Durante o sono, ocorrem processos importantes como a consolidação da memória, a reparação de tecidos e a regulação hormonal.</p>
      
      <p>Adultos devem dormir entre 7 e 9 horas por noite. Para melhorar a qualidade do sono:</p>
      
      <ul>
        <li>Mantenha um horário regular para dormir e acordar</li>
        <li>Crie um ambiente propício ao sono: escuro, silencioso e com temperatura agradável</li>
        <li>Evite telas (celular, computador, TV) pelo menos uma hora antes de dormir</li>
        <li>Limite o consumo de cafeína e álcool, especialmente à noite</li>
      </ul>
      
      <h2>Gerenciamento do estresse</h2>
      
      <p>O estresse crônico pode ter efeitos negativos significativos sobre a saúde física e mental. Encontre estratégias que funcionem para você, como:</p>
      
      <ul>
        <li>Meditação e técnicas de respiração</li>
        <li>Atividades físicas</li>
        <li>Hobbies e momentos de lazer</li>
        <li>Convívio social</li>
        <li>Terapia, quando necessário</li>
      </ul>
      
      <h2>Exames preventivos</h2>
      
      <p>Consultas médicas regulares e exames preventivos são fundamentais para detectar problemas de saúde precocemente, quando as chances de tratamento bem-sucedido são maiores.</p>
      
      <p>A frequência e os tipos de exames variam conforme idade, sexo, histórico familiar e fatores de risco individuais. Consulte seu médico para estabelecer um cronograma adequado às suas necessidades.</p>
      
      <blockquote>
        "A prevenção é o melhor remédio. Investir tempo e esforço em hábitos saudáveis hoje significa colher os benefícios de uma vida com mais qualidade no futuro."
      </blockquote>
      
      <h2>Conclusão</h2>
      
      <p>Manter uma boa saúde durante todo o ano não é uma tarefa complicada, mas requer consistência e atenção aos hábitos diários. Alimentação balanceada, exercícios regulares, hidratação adequada, sono de qualidade, gerenciamento do estresse e exames preventivos formam a base para uma vida saudável e plena.</p>
      
      <p>Lembre-se de que pequenas mudanças, quando mantidas ao longo do tempo, podem trazer grandes benefícios para sua saúde e bem-estar geral.</p>
    `,
    date: "15 de maio de 2025",
    author: "Dr. Carlos Silva",
    category: "Saúde Preventiva",
    image: "https://images.unsplash.com/photo-1511688878353-3a2f5be94cd7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  };
  
  // Mock related posts
  const relatedPosts = [
    {
      id: 2,
      title: "Os benefícios da telemedicina para pacientes e médicos",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "Exames preventivos: quais você deve fazer regularmente",
      image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      title: "Alimentação saudável: dicas práticas para o dia a dia",
      image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];

  // Update document title for SEO
  React.useEffect(() => {
    document.title = `${post.title} | UnoVitta`;
  }, [post.title]);

  return (
    <BlogPostContainer>
      <ContentContainer>
        <BackToButton to="/blog">
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Voltar para o Blog
        </BackToButton>
        
        <BlogHeader>
          <BlogTitle>{post.title}</BlogTitle>
          <BlogMeta>
            <BlogDate>
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {post.date}
            </BlogDate>
            <BlogAuthor>
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              {post.author}
            </BlogAuthor>
            <BlogCategory>
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              {post.category}
            </BlogCategory>
          </BlogMeta>
        </BlogHeader>
        
        <FeaturedImage>
          <img 
            src={post.image} 
            alt={post.title}
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = 'https://via.placeholder.com/800x400?text=UnoVitta+Blog';
            }}
          />
        </FeaturedImage>
        
        <BlogContent dangerouslySetInnerHTML={{ __html: post.content }} />
        
        <ShareSection>
          <ShareTitle>Compartilhe este artigo</ShareTitle>
          <ShareButtons>
            <ShareButton href={`https://facebook.com/sharer/sharer.php?u=${window.location.href}`} target="_blank" rel="noopener noreferrer" aria-label="Compartilhar no Facebook">
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z" />
              </svg>
            </ShareButton>
            <ShareButton href={`https://twitter.com/intent/tweet?text=${post.title}&url=${window.location.href}`} target="_blank" rel="noopener noreferrer" aria-label="Compartilhar no Twitter">
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.44 4.83c-.8.37-1.5.38-2.22.02.93-.56.98-.96 1.32-2.02-.88.52-1.86.9-2.9 1.1-.82-.88-2-1.43-3.3-1.43-2.5 0-4.55 2.04-4.55 4.54 0 .36.03.7.1 1.04-3.77-.2-7.12-2-9.36-4.75-.4.67-.6 1.45-.6 2.3 0 1.56.8 2.95 2 3.77-.74-.03-1.44-.23-2.05-.57v.06c0 2.2 1.56 4.03 3.64 4.44-.67.2-1.37.2-2.06.08.58 1.8 2.26 3.12 4.25 3.16C5.78 18.1 3.37 18.74 1 18.46c2 1.3 4.4 2.04 6.97 2.04 8.35 0 12.92-6.92 12.92-12.93 0-.2 0-.4-.02-.6.9-.63 1.96-1.22 2.56-2.14z" />
              </svg>
            </ShareButton>
            <ShareButton href={`https://www.linkedin.com/shareArticle?mini=true&url=${window.location.href}&title=${post.title}`} target="_blank" rel="noopener noreferrer" aria-label="Compartilhar no LinkedIn">
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </ShareButton>
            <ShareButton href={`mailto:?subject=${post.title}&body=Confira este artigo: ${window.location.href}`} aria-label="Compartilhar por Email">
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
            </ShareButton>
          </ShareButtons>
        </ShareSection>
        
        <RelatedPosts>
          <RelatedTitle>Artigos Relacionados</RelatedTitle>
          <RelatedGrid>
            {relatedPosts.map((relatedPost) => (
              <RelatedCard key={relatedPost.id}>
                <RelatedImageContainer>
                  <RelatedImage 
                    src={relatedPost.image} 
                    alt={relatedPost.title}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://via.placeholder.com/400x200?text=UnoVitta+Blog';
                    }}
                  />
                </RelatedImageContainer>
                <RelatedContent>
                  <RelatedPostTitle>{relatedPost.title}</RelatedPostTitle>
                  <RelatedPostLink to={`/blog/${relatedPost.id}`}>
                    Ler artigo
                  </RelatedPostLink>
                </RelatedContent>
              </RelatedCard>
            ))}
          </RelatedGrid>
        </RelatedPosts>
      </ContentContainer>
    </BlogPostContainer>
  );
};

export default BlogPost;
