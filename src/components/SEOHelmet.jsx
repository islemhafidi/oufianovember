import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function SEOHelmet({ lang, settings }) {
  const isRtl = lang === 'ar';
  
  // Dynamic parameters from settings or fallbacks
  const candidateName = isRtl 
    ? (settings?.candidate_name || 'الأستاذ عماد رزايقية') 
    : (settings?.candidate_name_en || 'Imed Rezaikia');
    
  const title = isRtl
    ? `${candidateName} — الموقع الرسمي للمترشح الحر | أوفياء نوفمبر`
    : `${candidateName} — Official Candidate Website | Oufia November`;

  const description = isRtl
    ? `الموقع الرسمي للمحامي والأستاذ عماد رزايقية، مترشح حر للانتخابات البرلمانية والمحلية. تعرّف على البرنامج الانتخابي، آخر الأخبار وشارك في محاكاة التصويت.`
    : `Official campaign website of Imed Rezaikia, independent candidate. Explore the political program, latest news, and participate in the voting simulation.`;

  const siteUrl = window.location.origin;
  const imageUrl = `${siteUrl}${settings?.hero_portrait_url || '/candidate_portrait.webp'}`;
  
  // Structured Data (JSON-LD) for Political Candidate
  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": candidateName,
    "jobTitle": isRtl ? "مترشح حر للمجلس الشعبي الوطني" : "Independent Candidate for the People's National Assembly",
    "description": description,
    "image": imageUrl,
    "url": siteUrl,
    "nationality": {
      "@type": "Country",
      "name": isRtl ? "الجزائر" : "Algeria"
    },
    "knowsLanguage": ["ar", "fr", "en"],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": isRtl ? "خنشلة" : "Khenchela",
      "addressCountry": "DZ"
    },
    "sameAs": [
      settings?.facebook_url || "https://facebook.com",
      settings?.twitter_url || "https://twitter.com",
      settings?.youtube_url || "https://youtube.com"
    ]
  };

  return (
    <Helmet>
      {/* Basic HTML Meta Tags */}
      <html lang={lang} dir={isRtl ? 'rtl' : 'ltr'} />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={isRtl ? "عماد رزايقية, خنشلة, انتخابات, أوفياء نوفمبر, تصويت, محاكاة, قانون" : "Imed Rezaikia, Khenchela, Election, Oufia November, Voting, Law"} />
      <link rel="canonical" href={siteUrl} />

      {/* Open Graph (Facebook / WhatsApp / LinkedIn) */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={siteUrl} />
      <meta property="og:locale" content={isRtl ? 'ar_DZ' : 'en_US'} />
      <meta property="og:site_name" content={isRtl ? 'حملة عماد رزايقية' : 'Imed Rezaikia Campaign'} />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      {settings?.twitter_url && <meta name="twitter:site" content={`@${settings.twitter_url.split('/').pop()}`} />}

      {/* Structured Data injection */}
      <script type="application/ld+json">
        {JSON.stringify(jsonLdSchema)}
      </script>
    </Helmet>
  );
}
