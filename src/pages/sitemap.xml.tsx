import { GetServerSideProps } from 'next'

const Sitemap = () => null

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const baseUrl = 'https://disposify.co.uk' // Replace with your actual domain

  const pages = [
    { url: '/', priority: '1.0', changefreq: 'weekly' },
    { url: '/about', priority: '0.8', changefreq: 'monthly' },
    { url: '/contact', priority: '0.8', changefreq: 'monthly' },
    { url: '/custom-branding', priority: '0.9', changefreq: 'weekly' },
    { url: '/products/all-products', priority: '0.9', changefreq: 'weekly' },
  ]

  const productPages = [
    { url: '/products/single-wall-paper-cup', priority: '0.8', changefreq: 'monthly' },
    { url: '/products/double-wall-paper-cup', priority: '0.8', changefreq: 'monthly' },
    { url: '/products/food-containers', priority: '0.8', changefreq: 'monthly' },
    { url: '/products/ice-cream-cup-bowl', priority: '0.8', changefreq: 'monthly' },
    { url: '/products/paper-bowl', priority: '0.8', changefreq: 'monthly' },
    { url: '/products/degradable-food-container', priority: '0.8', changefreq: 'monthly' },
    { url: '/products/blister-cup', priority: '0.8', changefreq: 'monthly' },
    { url: '/products/plastic-injection-cup', priority: '0.8', changefreq: 'monthly' },
    { url: '/products/plastic-lunch-box', priority: '0.8', changefreq: 'monthly' },
    { url: '/products/cup-lids', priority: '0.8', changefreq: 'monthly' },
    { url: '/products/other-accessories', priority: '0.8', changefreq: 'monthly' },
    { url: '/products/paper-fan', priority: '0.8', changefreq: 'monthly' },
    { url: '/products/paper-bag', priority: '0.8', changefreq: 'monthly' },
  ]

  const allPages = [...pages, ...productPages]

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
  .map(
    (page) => `  <url>
    <loc>${baseUrl}${page.url}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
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

export default Sitemap
