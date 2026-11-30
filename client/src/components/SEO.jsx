import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function SEO({ title, description, name, type }) {
  return (
    <Helmet>
      {/* Standard metadata tags */}
      <title>{title} | GobalShop.com</title>
      <meta name='description' content={description} />
      <link rel="canonical" href="https://gobalshop.com" />

      {/* Facebook Open Graph tags */}
      <meta property="og:type" content={type || 'website'} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:site_name" content={name || 'GobalShop'} />
      <meta property="og:url" content="https://gobalshop.com" />
      <meta property="og:image" content="https://gobalshop.com" />

      {/* Twitter Card tags */}
      <meta name="twitter:creator" content={name || 'GobalShop'} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content="https://gobalshop.com" />
    </Helmet>
  );
}
