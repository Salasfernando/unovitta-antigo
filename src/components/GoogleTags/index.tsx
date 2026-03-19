import React from 'react';

interface GoogleTagsProps {
  googleAnalyticsId?: string;
  googleAdsId?: string;
}

const GoogleTags: React.FC<GoogleTagsProps> = ({
  googleAnalyticsId = 'G-XXXXXXXXXX', // Substitua pelo ID real do GA4
  googleAdsId = 'AW-XXXXXXXXXX'       // Substitua pelo ID real do Google Ads
}) => {
  React.useEffect(() => {
    // Adicionar script do Google Analytics (GA4)
    const gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`;
    document.head.appendChild(gaScript);

    // Configurar o objeto gtag
    window.dataLayer = window.dataLayer || [];
    function gtag(...args: any[]) {
      window.dataLayer.push(args);
    }
    gtag('js', new Date());
    gtag('config', googleAnalyticsId);
    
    // Configurar Google Ads se fornecido
    if (googleAdsId) {
      gtag('config', googleAdsId);
    }

    // Expor gtag globalmente para uso em eventos de conversão
    window.gtag = gtag;

    // Limpeza ao desmontar
    return () => {
      document.head.removeChild(gaScript);
    };
  }, [googleAnalyticsId, googleAdsId]);

  return null; // Este componente não renderiza nada visível
};

// Adicionar tipos para o objeto window
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

export default GoogleTags;
