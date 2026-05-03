import React, { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  author?: string;
  image?: string;
  url?: string;
  type?: string;
  twitterCard?: string;
  twitterHandle?: string;
}

const SEO: React.FC<SEOProps> = ({
  title = 'Modern Portfolio - Born Pheakkorny | Frontend Developer & Designer',
  description = 'A modern, responsive portfolio showcasing my work, skills, and experience in web development.',
  keywords = 'portfolio, web developer, react, typescript, frontend developer',
  author = 'Born Pheakkorny',
  image = '/favicon.svg',
  url = 'https://yourportfolio.com',
  type = 'website',
  twitterCard = 'summary_large_image',
  twitterHandle = '@yourhandle'
}) => {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Construct full image URL
    const fullImageUrl = image.startsWith('http') ? image : `${url}${image}`;

    // Helper function to update or create meta tags
    const updateMetaTag = (attribute: string, attributeValue: string, content: string) => {
      let element = document.querySelector(`meta[${attribute}="${attributeValue}"]`);

      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, attributeValue);
        document.head.appendChild(element);
      }

      element.setAttribute('content', content);
    };

    // Standard meta tags
    updateMetaTag('name', 'description', description);
    updateMetaTag('name', 'keywords', keywords);
    updateMetaTag('name', 'author', author);

    // Open Graph meta tags
    updateMetaTag('property', 'og:title', title);
    updateMetaTag('property', 'og:description', description);
    updateMetaTag('property', 'og:image', fullImageUrl);
    updateMetaTag('property', 'og:url', url);
    updateMetaTag('property', 'og:type', type);
    updateMetaTag('property', 'og:site_name', title);

    // Twitter Card meta tags
    updateMetaTag('name', 'twitter:card', twitterCard);
    updateMetaTag('name', 'twitter:title', title);
    updateMetaTag('name', 'twitter:description', description);
    updateMetaTag('name', 'twitter:image', fullImageUrl);
    updateMetaTag('name', 'twitter:creator', twitterHandle);

    // Additional useful meta tags
    updateMetaTag('name', 'viewport', 'width=device-width, initial-scale=1.0');
    updateMetaTag('name', 'robots', 'index, follow');
    updateMetaTag('http-equiv', 'Content-Type', 'text/html; charset=utf-8');
  }, [title, description, keywords, author, image, url, type, twitterCard, twitterHandle]);

  return null; // This component doesn't render anything
};

export default SEO;
