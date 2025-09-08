import Header from '../components/Header'
import HeroSection from '../components/HeroSection'
import FeaturesSection from '../components/FeaturesSection'
import CustomisedPackagingSection from '../components/CustomisedPackagingSection'
import ProductRangeSection from '../components/ProductRangeSection'
import TestimonialsSection from '../components/TestimonialsSection'
import FollowUsSection from '../components/FollowUsSection'
import Footer from '../components/Footer'
import PerformanceOptimizer from '../components/PerformanceOptimizer'
import SEO from '../components/SEO'
import { getOrganizationStructuredData, getWebsiteStructuredData } from '../utils/structuredData'

export default function Home() {
  const organizationData = getOrganizationStructuredData()
  const websiteData = getWebsiteStructuredData()

  return (
    <>
      <SEO
        title="Disposify - UK's Trusted Eco-Friendly Packaging Supplier"
        description="Based in the UK, we deliver premium, sustainable food packaging — from paper cups to custom takeaway boxes — across cafés, restaurants, and catering businesses. Stylish, durable, and kind to the planet."
        canonical="/"
        ogImage="/homepage/hs.jpg"
        ogType="website"
        keywords={[
          'eco-friendly packaging',
          'sustainable packaging',
          'UK packaging supplier',
          'paper cups',
          'food containers',
          'custom branding',
          'wholesale packaging'
        ]}
        structuredData={[organizationData, websiteData]}
      />
      <PerformanceOptimizer />
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <ProductRangeSection />
        <TestimonialsSection />
        <CustomisedPackagingSection />
        <FollowUsSection />
      </main>
      <Footer />
    </>
  )
}
