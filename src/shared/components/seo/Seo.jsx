import { Helmet } from 'react-helmet-async';

export function Seo({
  title,
  description,
  image,
  url,
  type = 'website',
  siteName = 'Shop Aleena',
  structuredData,
}) {
  const fullTitle = title ? `${title} | ${siteName}` : siteName;
  const fullUrl = url || (typeof window !== 'undefined' ? window.location.href : '');
  const ogImage = image || (typeof window !== 'undefined' ? `${window.location.origin}/og-image.jpg` : '');

  return (
    <Helmet>
      {title && <title>{fullTitle}</title>}
      {description && <meta name="description" content={description} />}
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="theme-color" content="#1f1f1f" />
      <link rel="canonical" href={fullUrl} />
      {title && <meta property="og:title" content={title} />}
      {description && <meta property="og:description" content={description} />}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      {ogImage && <meta property="og:image" content={ogImage} />}
      <meta property="og:site_name" content={siteName} />
      <meta name="twitter:card" content="summary_large_image" />
      {title && <meta name="twitter:title" content={title} />}
      {description && <meta name="twitter:description" content={description} />}
      {ogImage && <meta name="twitter:image" content={ogImage} />}
      {structuredData && (
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      )}
    </Helmet>
  );
}


