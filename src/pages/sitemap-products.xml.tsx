import { GetServerSideProps } from 'next'

const ProductsSitemap = () => null

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const baseUrl = 'https://disposify.co.uk' // Replace with your actual domain

  const productPages = [
    {
      url: '/products/single-wall-paper-cup',
      priority: '0.9',
      changefreq: 'weekly',
      lastmod: '2024-01-15'
    },
    {
      url: '/products/double-wall-paper-cup',
      priority: '0.9',
      changefreq: 'weekly',
      lastmod: '2024-01-15'
    },
    {
      url: '/products/food-containers',
      priority: '0.9',
      changefreq: 'weekly',
      lastmod: '2024-01-15'
    },
    {
      url: '/products/ice-cream-cup-bowl',
      priority: '0.9',
      changefreq: 'weekly',
      lastmod: '2024-01-15'
    },
    {
      url: '/products/paper-bowl',
      priority: '0.9',
      changefreq: 'weekly',
      lastmod: '2024-01-15'
    },
    {
      url: '/products/degradable-food-container',
      priority: '0.9',
      changefreq: 'weekly',
      lastmod: '2024-01-15'
    },
    {
      url: '/products/blister-cup',
      priority: '0.9',
      changefreq: 'weekly',
      lastmod: '2024-01-15'
    },
    {
      url: '/products/plastic-injection-cup',
      priority: '0.9',
      changefreq: 'weekly',
      lastmod: '2024-01-15'
    },
    {
      url: '/products/plastic-lunch-box',
      priority: '0.9',
      changefreq: 'weekly',
      lastmod: '2024-01-15'
    },
    {
      url: '/products/cup-lids',
      priority: '0.9',
      changefreq: 'weekly',
      lastmod: '2024-01-15'
    },
    {
      url: '/products/other-accessories',
      priority: '0.9',
      changefreq: 'weekly',
      lastmod: '2024-01-15'
    },
    {
      url: '/products/paper-fan',
      priority: '0.9',
      changefreq: 'weekly',
      lastmod: '2024-01-15'
    },
    {
      url: '/products/paper-bag',
      priority: '0.9',
      changefreq: 'weekly',
      lastmod: '2024-01-15'
    }
  ]

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${productPages
  .map(
    (page) => `  <url>
    <loc>${baseUrl}${page.url}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`

  res.setHeader('Content-Type', 'text/xml')
  res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate')
  res.write(sitemap)
  res.end()

  return {
    props: {},
  }
}

export default ProductsSitemap
