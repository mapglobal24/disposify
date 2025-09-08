import Image from 'next/image'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import FollowUsSection from '../../components/FollowUsSection'
import SEO from '../../components/SEO'
import { getProductStructuredData, getBreadcrumbStructuredData } from '../../utils/structuredData'

export default function PaperBowlPage() {
  const productData = getProductStructuredData({
    name: 'Paper Bowl',
    description: 'High-quality paper bowls perfect for soups, salads, and other food items. Eco-friendly, disposable, and food-safe packaging solutions for restaurants and food service.',
    image: '/allproducts/PaperBowl.jpg',
    url: '/products/paper-bowl',
    category: 'Food Packaging',
    brand: 'Disposify'
  })

  const breadcrumbData = getBreadcrumbStructuredData([
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products/all-products' },
    { name: 'Food Packaging', url: '/products/food-packaging' },
    { name: 'Paper Bowl', url: '/products/paper-bowl' }
  ])

  const specifications = [
    { label: '500ml', value: '150*128*45 mm | Carton: 450*300*440 mm | 300 PCS/CTN' },
    { label: '750ml', value: '150*128*60 mm | Carton: 450*300*490 mm | 300 PCS/CTN' },
    { label: '950ml', value: '180*160*50 mm | Carton: 550*370*420 mm | 300 PCS/CTN' },
    { label: '1000ml', value: '150*128*75 mm | Carton: 455*300*550 mm | 300 PCS/CTN' },
    { label: '1100ml', value: '165*144*65 mm | Carton: 500*330*490 mm | 300 PCS/CTN' },
    { label: '1300ml', value: '165*144*75 mm | Carton: 500*330*490 mm | 300 PCS/CTN' },
    { label: '1500ml', value: '185*161*70 mm | Carton: 560*370*440 mm | 300 PCS/CTN' },
  ]

  const features = [
    'Premium food-grade paper construction for food safety',
    'Multiple capacity options from 500ml to 1500ml',
    'Perfect for soups, salads, and main dishes',
    'Food-safe and eco-friendly materials',
    'Consistent quality and durability',
    'Cost-effective disposable solution',
    'Easy to handle and store',
    'Suitable for both hot and cold food items'
  ]

  return (
    <>
      <SEO
        title="Paper Bowl - Disposify | Eco-Friendly Food Containers"
        description="High-quality paper bowls perfect for soups, salads, and other food items. Eco-friendly, disposable, and food-safe packaging solutions for restaurants and food service. Available in various sizes."
        canonical="/products/paper-bowl"
        ogImage="/allproducts/PaperBowl.jpg"
        ogType="product"
        keywords={[
          'paper bowls',
          'food containers',
          'soup bowls',
          'salad bowls',
          'eco-friendly packaging',
          'disposable bowls',
          'food service containers'
        ]}
        structuredData={[productData, breadcrumbData]}
      />
      
      <Header />
      
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <div className="bg-white pt-28 sm:pt-32 md:pt-36 lg:pt-40 pb-8 sm:pb-12 md:pb-16">
          <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-28">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
              <div>
                <nav className="text-xs sm:text-sm text-gray-600 mb-4 sm:mb-6">
                  <Link href="/" className="hover:text-[#87BD41]">Home</Link>
                  <span className="mx-1 sm:mx-2">/</span>
                  <Link href="/products" className="hover:text-[#87BD41]">Products</Link>
                  <span className="mx-1 sm:mx-2">/</span>
                  <span className="text-gray-800">Paper Bowl</span>
                </nav>
                
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 mb-4 sm:mb-6 tracking-wide">
                  Paper Bowl
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                  High-quality paper bowls designed for restaurants, food service businesses, 
                  and catering. Available in multiple capacities from 500ml to 1500ml for 
                  all your food packaging needs.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <Link
                    href="/contact"
                    className="px-6 sm:px-8 py-3 bg-[#87BD41] text-white rounded-full hover:bg-[#7AAD3A] transition-colors duration-200 text-center font-light text-sm"
                  >
                    Get Quote
                  </Link>
                  <Link
                    href="#specifications"
                          className="px-6 sm:px-8 py-3 border-2 border-[#87BD41] text-[#87BD41] rounded-full hover:bg-[#87BD41] hover:text-white transition-colors duration-200 text-center font-light text-sm"
                  >
                    View Specifications
                  </Link>
                </div>
              </div>
              
              <div className="relative mt-8 lg:mt-0">
                <div className="bg-white rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <Image
                    src="/categories/paperbowl.PNG"
                    alt="Paper Bowl Product"
                    width={500}
                    height={500}
                    className="w-full h-auto rounded-xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Gallery Section */}
        <div className="py-12 sm:py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-28">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light text-gray-900 mb-4 sm:mb-6 tracking-wide">
                Product Gallery
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                Explore our range of paper bowls in different capacities and designs.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <Image
                  src="/categories/paperbowl1.PNG"
                  alt="750ml Paper Bowl"
                  width={300}
                  height={300}
                  className="w-full h-80 object-cover"
                />
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">750ml Paper Bowl</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">Ideal for medium servings</p>
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <Image
                  src="/categories/paperbowl2.PNG"
                  alt="1000ml Paper Bowl"
                  width={300}
                  height={300}
                  className="w-full h-80 object-cover"
                />
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">1000ml Paper Bowl</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">Great for large portions</p>
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <Image
                  src="/categories/paperbowl3.PNG"
                  alt="1500ml Paper Bowl"
                  width={300}
                  height={300}
                  className="w-full h-80 object-cover"
                />
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">1500ml Paper Bowl</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">Perfect for family sizes</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="py-12 sm:py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-28">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light text-gray-900 mb-4 sm:mb-6 tracking-wide">
                Why Choose Our Paper Bowls?
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                Our paper bowls combine quality, safety, and sustainability 
                to meet your food service packaging needs.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="text-center p-4 sm:p-6 rounded-xl bg-gray-50 hover:bg-green-50 transition-colors duration-300"
                >
                  <div className="w-12 h-16 sm:w-16 sm:h-16 bg-[#87BD41] rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-gray-700 font-medium text-sm sm:text-base">{feature}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Specifications Section */}
        <div id="specifications" className="py-12 sm:py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-28">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
                Product Specifications
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                Detailed specifications of our paper bowls to help you choose 
                the right capacity for your requirements.
              </p>
            </div>
            
            <div className="max-w-6xl mx-auto">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-[#87BD41] px-8 py-6">
                  <h3 className="text-2xl font-bold text-white">Size Chart & Packaging Details</h3>
                </div>
                <div className="p-4 sm:p-6 sm:p-8">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b-2 border-gray-200">
                                                     <th className="text-left py-3 sm:py-4 px-2 sm:px-4 font-bold text-gray-900 text-sm sm:text-base">Item Size</th>
                           <th className="text-left py-3 sm:py-4 px-2 sm:px-4 font-bold text-gray-900 text-sm sm:text-base">Carton Size (mm)</th>
                           <th className="text-left py-3 sm:py-4 px-2 sm:px-4 font-bold text-gray-900 text-sm sm:text-base">PCS/CTN</th>
                        </tr>
                      </thead>
                      <tbody>
                        {specifications.map((spec, index) => (
                          <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-3 sm:py-4 px-2 sm:px-4 font-semibold text-gray-900">{spec.label}</td>
                            <td className="py-3 sm:py-4 px-2 sm:px-4 text-gray-600 text-sm sm:text-base">{spec.value.split(' | ')[1]}</td>
                            <td className="py-3 sm:py-4 px-2 sm:px-4 text-gray-600 text-sm sm:text-base">{spec.value.split(' | ')[2]}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Applications Section */}
        <div className="py-12 sm:py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-28">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
                Applications
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                Our paper bowls are perfect for various food service 
                applications and industries.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              <div className="text-center p-4 sm:p-6 sm:p-8 rounded-xl bg-green-50 hover:bg-green-100 transition-colors duration-300">
                <div className="w-12 h-16 sm:w-16 sm:h-16 sm:w-20 sm:h-20 bg-[#87BD41] rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8 sm:w-10 sm:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 5.477 5.754 5 7.5 5s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Restaurants & Cafes</h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  Perfect for restaurants, cafes, and food service businesses 
                  serving soups, salads, and main dishes.
                </p>
              </div>
              
              <div className="text-center p-4 sm:p-6 sm:p-8 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors duration-300">
                <div className="w-12 h-16 sm:w-16 sm:h-16 sm:w-20 sm:h-20 bg-[#87BD41] rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8 sm:w-10 sm:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Food Delivery</h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  Ideal for food delivery services, takeaway restaurants, and 
                  meal prep businesses requiring sturdy containers.
                </p>
              </div>
              
              <div className="text-center p-4 sm:p-6 sm:p-8 rounded-xl bg-purple-50 hover:bg-purple-100 transition-colors duration-300">
                <div className="w-12 h-16 sm:w-16 sm:h-16 sm:w-20 sm:h-20 bg-[#87BD41] rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8 sm:w-10 sm:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Events & Catering</h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  Suitable for events, parties, and catering services where 
                  disposable food containers are needed.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="py-12 sm:py-16 md:py-20 bg-gradient-to-r from-[#87BD41] to-[#7AAD3A]">
          <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-28 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-green-100 mb-6 sm:mb-8 max-w-3xl mx-auto">
              Contact us today to discuss your paper bowl requirements, 
              get a custom quote, or learn more about our products.
            </p>
                         <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link
                href="/contact"
                className="px-6 sm:px-8 py-3 bg-white text-[#87BD41] rounded-full hover:bg-gray-100 transition-colors duration-200 font-light text-sm"
              >
                Contact Us
              </Link>
              <Link
                href="/products/all-products"
                className="px-6 sm:px-8 py-3 border-2 border-white text-white rounded-full hover:bg-white hover:text-[#87BD41] transition-colors duration-200 font-light text-sm"
              >
                View All Products
              </Link>
            </div>
          </div>
        </div>

        {/* Social Media Section */}
        <FollowUsSection />
      </div>
      
      <Footer />
    </>
  )
}
