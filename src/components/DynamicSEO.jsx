import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function DynamicSEO({ title, description, image, schemaType, urlPath = '', candidateSettings }) {
  const siteUrl = window.location.origin;
  const canonicalUrl = `${siteUrl}${urlPath}`;
  
  // Format the title with the candidate branding fallback
  const candidateName = candidateSettings?.candidate_name || 'الأستاذ عماد رزايقية';
  const fullTitle = title.includes(candidateName) ? title : `${title} | ${candidateName}`;
  const metaImage = image ? (image.startsWith('http') ? image : `${siteUrl}${image}`) : `${siteUrl}${candidateSettings?.hero_portrait_url || '/candidate_portrait.webp'}`;

  // Generate dynamic schema based on schemaType
  let jsonLdSchema = null;

  if (schemaType === 'ProfilePage') {
    jsonLdSchema = {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      "mainEntity": {
        "@type": "Person",
        "name": candidateName,
        "jobTitle": "مترشح حر للمجلس الشعبي الوطني",
        "image": metaImage,
        "description": description,
        "sameAs": [
          candidateSettings?.facebook_url || "https://facebook.com",
          candidateSettings?.twitter_url || "https://twitter.com",
          candidateSettings?.youtube_url || "https://youtube.com"
        ]
      }
    };
  } else if (schemaType === 'ItemPage') {
    // Electoral Program specific schema
    jsonLdSchema = {
      "@context": "https://schema.org",
      "@type": "ItemPage",
      "name": title,
      "description": description,
      "url": canonicalUrl,
      "mainEntity": {
        "@type": "CreativeWork",
        "name": "البرنامج الانتخابي لقائمة أوفياء نوفمبر",
        "author": {
          "@type": "Person",
          "name": candidateName
        }
      }
    };
  } else {
    // WebPage default fallback schema
    jsonLdSchema = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": fullTitle,
      "description": description,
      "url": canonicalUrl
    };
  }

  return (
    <Helmet>
      {/* Dynamic titles & basic headers */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Dynamic Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:url" content={canonicalUrl} />

      {/* Dynamic Twitter Cards */}
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={metaImage} />

      {/* Injected structured JSON-LD */}
      {jsonLdSchema && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLdSchema)}
        </script>
      )}
    </Helmet>
  );
}
