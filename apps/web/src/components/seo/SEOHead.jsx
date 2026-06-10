import { Helmet } from 'react-helmet-async'

export default function SEOHead({
  title,
  description,
  ogImage = 'https://tekagility.com/og-image.jpg',
  url,
  type = 'website',
  schema,
  noIndex = false,
}) {
  const fullTitle = title
    ? `${title} | TekAgility Systems`
    : 'TekAgility Systems | Intelligent. Scalable. Secure.'

  const canonical = url || (typeof window !== 'undefined' ? window.location.href : 'https://tekagility.com')

  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      <link rel="canonical" href={canonical} />

      {/* OpenGraph */}
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="TekAgility Systems" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={ogImage} />

      {/* Structured data */}
      {schema && (
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      )}
    </Helmet>
  )
}
