export interface StructuredData {
  '@context': string
  '@type': string
  [key: string]: string | number | boolean | object | Array<string | object>
}

// Organization structured data
export const getOrganizationStructuredData = (): StructuredData => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Disposify',
  url: 'https://disposify.co.uk',
  logo: 'https://disposify.co.uk/logo.png',
  description: 'UK\'s trusted eco-friendly packaging supplier. We deliver premium, sustainable food packaging solutions for cafés, restaurants, and catering businesses.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'London',
    addressCountry: 'GB',
    addressRegion: 'England'
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+44-7801285053',
    contactType: 'customer service',
    email: 'mapglobal24@gmail.com'
  },
  sameAs: [
    'https://www.facebook.com/disposify',
    'https://www.linkedin.com/company/disposify',
    'https://twitter.com/disposify'
  ],
  foundingDate: '2014',
  industry: 'Food Packaging',
  keywords: 'eco-friendly packaging, sustainable packaging, UK packaging supplier, disposable food containers'
})

// Product structured data
export const getProductStructuredData = (product: {
  name: string
  description: string
  image: string
  url: string
  category: string
  brand?: string
}): StructuredData => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: product.name,
  description: product.description,
  image: `https://disposify.co.uk${product.image}`,
  url: `https://disposify.co.uk${product.url}`,
  category: product.category,
  brand: {
    '@type': 'Brand',
    name: product.brand || 'Disposify'
  },
  manufacturer: {
    '@type': 'Organization',
    name: 'Disposify',
    url: 'https://disposify.co.uk'
  },
  offers: {
    '@type': 'Offer',
    availability: 'https://schema.org/InStock',
    seller: {
      '@type': 'Organization',
      name: 'Disposify'
    }
  }
})

// Breadcrumb structured data
export const getBreadcrumbStructuredData = (breadcrumbs: Array<{ name: string; url: string }>): StructuredData => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: breadcrumbs.map((breadcrumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: breadcrumb.name,
    item: `https://disposify.co.uk${breadcrumb.url}`
  }))
})

// Website structured data
export const getWebsiteStructuredData = (): StructuredData => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Disposify',
  url: 'https://disposify.co.uk',
  description: 'UK\'s trusted eco-friendly packaging supplier offering sustainable food packaging solutions.',
  publisher: {
    '@type': 'Organization',
    name: 'Disposify',
    logo: {
      '@type': 'ImageObject',
      url: 'https://disposify.co.uk/logo.png'
    }
  },
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://disposify.co.uk/products/all-products?search={search_term_string}',
    'query-input': 'required name=search_term_string'
  }
})

// Local Business structured data
export const getLocalBusinessStructuredData = (): StructuredData => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Disposify',
  description: 'UK\'s trusted eco-friendly packaging supplier',
  url: 'https://disposify.co.uk',
  telephone: '+44-7801285053',
  email: 'mapglobal24@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'London',
    addressCountry: 'GB',
    addressRegion: 'England'
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 51.5074,
    longitude: -0.1278
  },
  openingHours: 'Mo-Fr 09:00-17:00',
  priceRange: '££',
  paymentAccepted: 'Cash, Credit Card, Bank Transfer',
  areaServed: 'United Kingdom',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Packaging Products',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Product',
          name: 'Paper Cups'
        }
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Product',
          name: 'Food Containers'
        }
      }
    ]
  }
})

// FAQ structured data
export const getFAQStructuredData = (faqs: Array<{ question: string; answer: string }>): StructuredData => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(faq => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer
    }
  }))
})

// Article structured data
export const getArticleStructuredData = (article: {
  headline: string
  description: string
  image: string
  author: string
  publishedTime: string
  modifiedTime?: string
  url: string
}): StructuredData => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: article.headline,
  description: article.description,
  image: `https://disposify.co.uk${article.image}`,
  author: {
    '@type': 'Organization',
    name: article.author
  },
  publisher: {
    '@type': 'Organization',
    name: 'Disposify',
    logo: {
      '@type': 'ImageObject',
      url: 'https://disposify.co.uk/logo.png'
    }
  },
  datePublished: article.publishedTime,
  dateModified: article.modifiedTime || article.publishedTime,
  url: `https://disposify.co.uk${article.url}`
})
