import Image from 'next/image'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import FollowUsSection from '../../components/FollowUsSection'
import SEO from '../../components/SEO'
import { getProductStructuredData, getBreadcrumbStructuredData } from '../../utils/structuredData'

export default function OtherAccessoriesPage() {
  const features = [
    'Premium quality accessories for complete packaging solutions',
    'Various specifications and sizes available',
    'Full customization support for your needs',
    'Eco-friendly and sustainable materials',
    'High-quality printing and branding options',
    'Cost-effective accessory solutions'
  ]

  const productData = getProductStructuredData({
    name: 'Other Accessories',
    description: 'Complete range of disposable accessories including straws, cup holders, utensils, tissue paper, and specialized holders. Essential supplies for food service and beverage businesses.',
    image: '/allproducts/OtherAccessories.jpg',
    url: '/products/other-accessories',
    category: 'Food Service Accessories',
    brand: 'Disposify'
  })

  const breadcrumbData = getBreadcrumbStructuredData([
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products/all-products' },
    { name: 'Food Service Accessories', url: '/products/food-service-accessories' },
    { name: 'Other Accessories', url: '/products/other-accessories' }
  ])

  return (
    <>
      <SEO
        title="Other Accessories - Disposify | Complete Food Service Supplies"
        description="Complete range of disposable accessories including straws, cup holders, utensils, tissue paper, and specialized holders. Essential supplies for food service and beverage businesses. Comprehensive solutions."
        canonical="/products/other-accessories"
        ogImage="/allproducts/OtherAccessories.jpg"
        ogType="product"
        keywords={[
          'food service accessories',
          'disposable straws',
          'cup holders',
          'disposable utensils',
          'tissue paper',
          'specialized holders',
          'beverage accessories',
          'restaurant supplies'
        ]}
        structuredData={[productData, breadcrumbData]}
      />
      
      <Header />
      
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <div className="bg-white pt-28 sm:pt-32 md:pt-36 lg:pt-40 pb-8 sm:pb-12 md:pb-16">
          <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-28">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:p-6 sm:gap-4 sm:p-6 sm:p-8 sm:gap-10 md:gap-12 items-center">
              <div>
                <nav className="text-xs sm:text-sm text-gray-600 mb-4 sm:mb-6">
                  <Link href="/" className="hover:text-[#87BD41]">Home</Link>
                  <span className="mx-1 sm:mx-2">/</span>
                  <Link href="/products" className="hover:text-[#87BD41]">Products</Link>
                  <span className="mx-1 sm:mx-2">/</span>
                  <span className="text-gray-800">Other Accessories</span>
                </nav>
                
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 mb-4 sm:mb-6 tracking-wide">
                  Other Accessories
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                  High-quality disposable accessories designed to complement your packaging needs. 
                  Available in various specifications and sizes with full customization support 
                  to meet your unique requirements.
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
                    src="/categories/otheraccessoriesstraws.PNG"
                    alt="Other Accessories Product"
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
                Explore our range of accessories in different designs and specifications.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:p-6 sm:gap-4 sm:p-6 sm:p-8">
                             <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                 <Image
                   src="/categories/otheraccessoriesstraws.PNG"
                   alt="Straws & Beverage Accessories"
                   width={300}
                   height={300}
                   className="w-full h-80 object-cover"
                 />
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Straws & Beverage Accessories</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">Perfect for beverages and drinks</p>
                </div>
              </div>
              
                             <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                 <Image
                   src="/categories/twopapercupholder.PNG"
                   alt="Paper Cup Holders"
                   width={300}
                   height={300}
                   className="w-full h-80 object-cover"
                 />
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Paper Cup Holders</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">Insulated holders for hot beverages</p>
                </div>
              </div>
              
                             <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                 <Image
                   src="/categories/spoonfork.PNG"
                   alt="Disposable Utensils"
                   width={300}
                   height={300}
                   className="w-full h-80 object-cover"
                 />
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Disposable Utensils</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">High-quality spoons and forks</p>
                </div>
              </div>

                             <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                 <Image
                   src="/categories/tissuepaper.PNG"
                   alt="Tissue Paper & Napkins"
                   width={300}
                   height={300}
                   className="w-full h-80 object-cover"
                 />
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Tissue Paper & Napkins</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">Soft and absorbent paper products</p>
                </div>
              </div>

                             <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                 <Image
                   src="/categories/glassandcoffeeholder.PNG"
                   alt="Glass & Coffee Holders"
                   width={300}
                   height={300}
                   className="w-full h-80 object-cover"
                 />
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Glass & Coffee Holders</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">Specialized holders for various containers</p>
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
                Why Choose Our Accessories?
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                Our accessories combine quality, versatility, and customization 
                to meet your packaging needs.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:p-6 sm:gap-4 sm:p-6 sm:p-8">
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
                Our accessories are available in various specifications and sizes 
                with full customization support.
              </p>
            </div>
            
            <div className="max-w-6xl mx-auto space-y-8">
              {/* Accessories Specifications */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-[#87BD41] px-8 py-6">
                  <h3 className="text-2xl font-bold text-white">Accessories Specifications & Customization Options</h3>
                </div>
                <div className="p-4 sm:p-6 sm:p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:p-6 sm:gap-4 sm:p-6 sm:p-8">
                    <div>
                      <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Available Specifications</h4>
                      <ul className="space-y-3 text-gray-600 text-sm sm:text-base">
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-[#87BD41] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          Various sizes and dimensions for different needs
                        </li>
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-[#87BD41] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          Multiple material options and finishes
                        </li>
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-[#87BD41] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          Different styles and configurations
                        </li>
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-[#87BD41] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          Food-safe and non-food-safe options
                        </li>
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-[#87BD41] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          Eco-friendly and sustainable materials
                        </li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Customization Support</h4>
                      <ul className="space-y-3 text-gray-600 text-sm sm:text-base">
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-[#87BD41] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          Custom printing and branding
                        </li>
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-[#87BD41] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          Logo and design integration
                        </li>
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-[#87BD41] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          Color matching and special finishes
                        </li>
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-[#87BD41] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          Size and shape modifications
                        </li>
                        <li className="flex items-start">
                          <span className="w-2 h-2 bg-[#87BD41] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          Minimum order quantity flexibility
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Categories */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-[#7AAD3A] px-8 py-6">
                  <h3 className="text-2xl font-bold text-white">Product Categories & Features</h3>
                </div>
                <div className="p-4 sm:p-6 sm:p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:p-6">
                    <div className="text-center p-4 sm:p-6 rounded-xl bg-gray-50">
                      <div className="w-12 h-16 sm:w-16 sm:h-16 bg-[#87BD41] rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                      </div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">Straws</h4>
                      <p className="text-gray-600 text-xs sm:text-sm">Various sizes and materials</p>
                    </div>
                    
                    <div className="text-center p-4 sm:p-6 rounded-xl bg-gray-50">
                      <div className="w-12 h-16 sm:w-16 sm:h-16 bg-[#87BD41] rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 5.477 5.754 5 7.5 5s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                      </div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">Cup Holders</h4>
                      <p className="text-gray-600 text-xs sm:text-sm">Insulated and decorative options</p>
                    </div>
                    
                    <div className="text-center p-4 sm:p-6 rounded-xl bg-gray-50">
                      <div className="w-12 h-16 sm:w-16 sm:h-16 bg-[#87BD41] rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">Utensils</h4>
                      <p className="text-gray-600 text-xs sm:text-sm">Spoons, forks, and knives</p>
                    </div>
                    
                    <div className="text-center p-4 sm:p-6 rounded-xl bg-gray-50">
                      <div className="w-12 h-16 sm:w-16 sm:h-16 bg-[#87BD41] rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                        </svg>
                      </div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">Tissue Paper</h4>
                      <p className="text-gray-600 text-xs sm:text-sm">Soft and absorbent quality</p>
                    </div>
                    
                    <div className="text-center p-4 sm:p-6 rounded-xl bg-gray-50">
                      <div className="w-12 h-16 sm:w-16 sm:h-16 bg-[#87BD41] rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                        </svg>
                      </div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">Specialty Holders</h4>
                      <p className="text-gray-600 text-xs sm:text-sm">Glass and coffee specific</p>
                    </div>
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
                Our accessories are perfect for various food service, 
                beverage, and packaging applications.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:p-6 sm:gap-4 sm:p-6 sm:p-8">
              <div className="text-center p-4 sm:p-6 sm:p-8 rounded-xl bg-green-50 hover:bg-green-100 transition-colors duration-300">
                <div className="w-12 h-16 sm:w-16 sm:h-16 sm:w-20 sm:h-20 bg-[#87BD41] rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8 sm:w-10 sm:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 5.477 5.754 5 7.5 5s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Food Service</h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  Perfect for restaurants, cafes, and food service businesses 
                  requiring complete packaging solutions.
                </p>
              </div>
              
              <div className="text-center p-4 sm:p-6 sm:p-8 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors duration-300">
                <div className="w-12 h-16 sm:w-16 sm:h-16 sm:w-20 sm:h-20 bg-[#87BD41] rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8 sm:w-10 sm:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Beverage Service</h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  Ideal for beverage services, juice bars, and drink stations 
                  requiring complete accessory solutions.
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
                  complete accessory packages are needed.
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
              Contact us today to discuss your accessory requirements, 
              get a custom quote, or learn more about our customization options.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-3 sm:gap-4 justify-center">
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
