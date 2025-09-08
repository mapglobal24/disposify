import Head from 'next/head'

interface SEOProps {
  title: string
  description: string
  canonical?: string
  ogImage?: string
  ogType?: 'website' | 'article' | 'product'
  twitterCard?: 'summary' | 'summary_large_image'
  keywords?: string[]
  author?: string
  publishedTime?: string
  modifiedTime?: string
  structuredData?: object
  noindex?: boolean
  nofollow?: boolean
  preloadImages?: string[]
  preloadFonts?: string[]
}

export default function SEO({
  title,
  description,
  canonical,
  ogImage = '/homepage/hs.jpg',
  ogType = 'website',
  twitterCard = 'summary_large_image',
  keywords = [],
  author = 'Disposify',
  publishedTime,
  modifiedTime,
  structuredData,
  noindex = false,
  nofollow = false,
  preloadImages = [],
  preloadFonts = []
}: SEOProps) {
  const baseUrl = 'https://disposify.co.uk' // Replace with your actual domain
  const fullCanonical = canonical ? `${baseUrl}${canonical}` : baseUrl
  const fullOgImage = ogImage.startsWith('http') ? ogImage : `${baseUrl}${ogImage}`

  const defaultKeywords = [
    'eco-friendly packaging',
    'sustainable packaging',
    'UK packaging supplier',
    'disposable food containers',
    'paper cups',
    'food packaging solutions',
    'custom branding',
    'wholesale packaging',
    'restaurant packaging',
    'cafe packaging',
    'takeaway packaging',
    'biodegradable packaging'
  ]

  const allKeywords = [...defaultKeywords, ...keywords].join(', ')

  return (
    <Head>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={allKeywords} />
      <meta name="author" content={author} />
      
      {/* Canonical URL */}
      <link rel="canonical" href={fullCanonical} />
      
      {/* Robots Meta */}
      {noindex && <meta name="robots" content="noindex" />}
      {nofollow && <meta name="robots" content="nofollow" />}
      {noindex && nofollow && <meta name="robots" content="noindex, nofollow" />}
      
      {/* Open Graph Meta Tags */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={fullCanonical} />
      <meta property="og:image" content={fullOgImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content="Disposify" />
      <meta property="og:locale" content="en_GB" />
      
      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:site" content="@disposify" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullOgImage} />
      
      {/* Additional Meta Tags */}
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="theme-color" content="#87BD41" />
      <meta name="msapplication-TileColor" content="#87BD41" />
      
      {/* Article Specific Meta Tags */}
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
      
      {/* Structured Data */}
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData)
          }}
        />
      )}
      
      {/* ===== PERFORMANCE OPTIMIZATIONS ===== */}
      
      {/* DNS Prefetching for External Domains */}
      <link rel="dns-prefetch" href="//fonts.googleapis.com" />
      <link rel="dns-prefetch" href="//fonts.gstatic.com" />
      <link rel="dns-prefetch" href="//www.google-analytics.com" />
      <link rel="dns-prefetch" href="//www.googletagmanager.com" />
      <link rel="dns-prefetch" href="//www.facebook.com" />
      <link rel="dns-prefetch" href="//www.linkedin.com" />
      <link rel="dns-prefetch" href="//twitter.com" />
      
      {/* Resource Preconnecting for Critical Resources */}
      <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="anonymous" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="preconnect" href="https://www.google-analytics.com" crossOrigin="anonymous" />
      <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
      
      {/* Font Optimization - Preload Critical Fonts */}
      {/* Fonts are now loaded in _document.tsx for better performance */}
      
      {/* Custom Font Preloading */}
      {preloadFonts.map((font, index) => (
        <link 
          key={`font-${index}`}
          rel="preload" 
          href={font} 
          as="font" 
          type="font/woff2" 
          crossOrigin="anonymous" 
        />
      ))}
      
      {/* Image Optimization - Preload Critical Images */}
      <link rel="preload" href="/logo.png" as="image" />
      <link rel="preload" href="/homepage/hs.jpg" as="image" />
      
      {/* Custom Image Preloading */}
      {preloadImages.map((image, index) => (
        <link 
          key={`image-${index}`}
          rel="preload" 
          href={image} 
          as="image" 
        />
      ))}
      
      {/* Critical CSS Inline */}
      <style dangerouslySetInnerHTML={{
        __html: `
          /* Critical CSS for above-the-fold content */
          .hero-section { opacity: 1; }
          .header { position: sticky; top: 0; z-index: 50; }
          .loading { display: none; }
        `
      }} />
      
      {/* Favicon and App Icons */}
      <link rel="icon" type="image/png" sizes="32x32" href="/logo.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/logo.png" />
      <link rel="apple-touch-icon" sizes="180x180" href="/logo.png" />
      <link rel="manifest" href="/site.webmanifest" />
      
      {/* Performance Hints */}
      <meta httpEquiv="Accept-CH" content="DPR, Viewport-Width, Width" />
      <meta httpEquiv="Accept-CH-Lifetime" content="86400" />
    </Head>
  )
}
