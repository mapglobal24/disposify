import Image from 'next/image'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import FollowUsSection from '../../components/FollowUsSection'
import SEO from '../../components/SEO'
import { getProductStructuredData, getBreadcrumbStructuredData } from '../../utils/structuredData'

export default function CupLidsPage() {
  const oneSrescentSpecs = [
    { label: '62 srescent', value: '62 mm | Carton: 445*140*335 mm | 1000 PCS/CTN' },
    { label: '62 srescent', value: '63 mm | Carton: 445*140*335 mm | 1000 PCS/CTN' },
    { label: '73 srescent', value: '73 mm | Carton: 390*265*320 mm | 1000 PCS/CTN' },
    { label: '80 srescent', value: '80 mm | Carton: 430*265*350 mm | 1000 PCS/CTN' },
    { label: '89 srescent', value: '89 mm | Carton: 470*280*380 mm | 1000 PCS/CTN' },
    { label: '90 srescent', value: '90 mm | Carton: 460*280*380 mm | 1000 PCS/CTN' },
  ]

  const switchCoverKSpecs = [
    { label: 'K-80 switch cover', value: '80 mm | Carton: 570*410*400 mm | 1000 PCS/CTN' },
    { label: 'K87 black flat lid', value: '87 mm | Carton: 470*280*380 mm | 1000 PCS/CTN' },
    { label: 'K90-white tip lid', value: '90 mm | Carton: 470*280*380 mm | 1000 PCS/CTN' },
  ]

  const switchCoverHFSpecs = [
    { label: 'HF-74', value: '74 mm | Carton: 510*400*320 mm | 1000 PCS/CTN' },
    { label: 'HF-75', value: '75 mm | Carton: 510*400*320 mm | 1000 PCS/CTN' },
    { label: 'HF-76', value: '76 mm | Carton: 510*400*320 mm | 1000 PCS/CTN' },
    { label: '83 double hole', value: '83 mm | Carton: 470*280*380 mm | 1000 PCS/CTN' },
    { label: '81 turn', value: '81 mm | Carton: 430*265*350 mm | 1000 PCS/CTN' },
    { label: '85 cover', value: '85 mm | Carton: 430*265*350 mm | 1000 PCS/CTN' },
  ]

  const psPetCoverSpecs = [
    { label: '75-flat', value: '75 mm | Carton: 475*425*415 mm | 5000 PCS/CTN' },
    { label: 'A78-flat', value: '78 mm | Carton: 430*280*350 mm | 2000 PCS/CTN' },
    { label: '79-flat', value: '79 mm | Carton: 420*300*170 mm | 1000 PCS/CTN' },
    { label: '80-flat', value: '80 mm | Carton: 430*380*180 mm | 1000 PCS/CTN' },
    { label: '85-flat', value: '85 mm | Carton: 440*398*180 mm | 1000 PCS/CTN' },
    { label: '87A flat', value: '87 mm | Carton: 460*285*380 mm | 1000 PCS/CTN' },
    { label: '90 panda', value: '90 mm | Carton: 475*285*380 mm | 1000 PCS/CTN' },
    { label: '96 ball', value: '96 mm | Carton: 480*265*400 mm | 1000 PCS/CTN' },
  ]

  const paperCoverSpecs = [
    { label: '57-1S PE', value: '57 mm | Carton: 480*300*260 mm | 1000 PCS/CTN' },
    { label: '62-1S PE', value: '62 mm | Carton: 370*310*290 mm | 1000 PCS/CTN' },
    { label: '64', value: '64 mm | Carton: 370*310*290 mm | 1000 PCS/CTN' },
    { label: '74-1S PE', value: '74 mm | Carton: 420*380*345 mm | 1000 PCS/CTN' },
    { label: '76', value: '76 mm | Carton: 420*380*345 mm | 1000 PCS/CTN' },
    { label: '80-2S PE', value: '80 mm | Carton: 475*400*350 mm | 1000 PCS/CTN' },
    { label: '90-1S PE', value: '90 mm | Carton: 485*440*390 mm | 1000 PCS/CTN' },
    { label: '96', value: '96 mm | Carton: 510*340*420 mm | 500 PCS/CTN' },
    { label: '97', value: '97 mm | Carton: 510*340*420 mm | 500 PCS/CTN' },
    { label: '98', value: '98 mm | Carton: 510*340*420 mm | 500 PCS/CTN' },
    { label: '115', value: '115 mm | Carton: 600*340*485 mm | 500 PCS/CTN' },
    { label: '163', value: '163 mm | Carton: 840*340*260 mm | 150 PCS/CTN' },
  ]

  const features = [
    'Premium lid construction for perfect fit',
    'Multiple size options from 57mm to 163mm',
    'Various material options including PS, PET, and paper',
    'Specialized designs for different cup types',
    'High-quality sealing and spill prevention',
    'Cost-effective disposable solution'
  ]

  const productData = getProductStructuredData({
    name: 'Cup Lids',
    description: 'Comprehensive range of cup lids including One Srescent Series, Switch Covers, PS/PET Covers, and Paper Covers. Secure fit and complete coverage for all cup types.',
    image: '/allproducts/CupLids.jpg',
    url: '/products/cup-lids',
    category: 'Cup Accessories',
    brand: 'Disposify'
  })

  const breadcrumbData = getBreadcrumbStructuredData([
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products/all-products' },
    { name: 'Cup Accessories', url: '/products/cup-accessories' },
    { name: 'Cup Lids', url: '/products/cup-lids' }
  ])

  return (
    <>
      <SEO
        title="Cup Lids - Disposify | Complete Range of Cup Covers"
        description="Comprehensive range of cup lids including One Srescent Series, Switch Covers, PS/PET Covers, and Paper Covers. Secure fit and complete coverage for all cup types. Multiple series and sizes available."
        canonical="/products/cup-lids"
        ogImage="/allproducts/CupLids.jpg"
        ogType="product"
        keywords={[
          'cup lids',
          'cup covers',
          'beverage lids',
          'drink covers',
          'one srescent series',
          'switch covers',
          'PS PET covers',
          'paper covers'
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
                  <span className="text-gray-800">Cup Lids</span>
                </nav>
                
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 mb-4 sm:mb-6 tracking-wide">
                  Cup Lids
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                  High-quality cup lids designed for beverages, food service, and catering needs. 
                  Available in various sizes from 57mm to 163mm with specialized designs 
                  for different cup types and applications.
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
                    src="/categories/lid.PNG"
                    alt="Cup Lids Product"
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
                Explore our range of cup lids in different designs and specifications.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:p-6 sm:gap-4 sm:p-6 sm:p-8">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <Image
                  src="/categories/lid.PNG"
                  alt="Standard Cup Lids"
                  width={300}
                  height={300}
                  className="w-full h-80 object-cover"
                />
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Standard Cup Lids</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">Perfect for beverages and drinks</p>
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <Image
                  src="/categories/lid1.PNG"
                  alt="Specialized Cup Lids"
                  width={300}
                  height={300}
                  className="w-full h-80 object-cover"
                />
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Specialized Cup Lids</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">Unique designs for specific applications</p>
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <Image
                  src="/categories/lid2.PNG"
                  alt="Premium Cup Lids"
                  width={300}
                  height={300}
                  className="w-full h-80 object-cover"
                />
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Premium Cup Lids</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">High-quality finish for premium beverages</p>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <Image
                  src="/categories/lid3.PNG"
                  alt="Specialty Cup Lids"
                  width={300}
                  height={300}
                  className="w-full h-80 object-cover"
                />
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Specialty Cup Lids</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">Specialized designs for unique needs</p>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <Image
                  src="/categories/lid4.PNG"
                  alt="Additional Cup Lid Variants"
                  width={300}
                  height={300}
                  className="w-full h-80 object-cover"
                />
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Additional Cup Lid Variants</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">Various sizes and material options</p>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <Image
                  src="/categories/lid5.PNG"
                  alt="Paper Cup Lids"
                  width={300}
                  height={300}
                  className="w-full h-80 object-cover"
                />
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Paper Cup Lids</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">Eco-friendly paper lid options</p>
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
                Why Choose Our Cup Lids?
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                Our cup lids combine quality, versatility, and specialized design 
                to meet your beverage packaging needs.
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
                Detailed specifications of our cup lids to help you choose 
                the right size and type for your requirements.
              </p>
            </div>
            
            <div className="max-w-6xl mx-auto space-y-8">
              {/* One Srescent Series */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-[#87BD41] px-8 py-6">
                  <h3 className="text-2xl font-bold text-white">One Srescent Series - Size Chart & Packaging Details</h3>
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
                        {oneSrescentSpecs.map((spec, index) => (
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

              {/* Switch Cover-K */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-[#7AAD3A] px-8 py-6">
                  <h3 className="text-2xl font-bold text-white">Switch Cover-K - Size Chart & Packaging Details</h3>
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
                        {switchCoverKSpecs.map((spec, index) => (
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

              {/* Switch Cover-HF */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-[#6B9D2A] px-8 py-6">
                  <h3 className="text-2xl font-bold text-white">Switch Cover-HF - Size Chart & Packaging Details</h3>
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
                        {switchCoverHFSpecs.map((spec, index) => (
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

              {/* PS/PET Cover */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-[#5C8D1B] px-8 py-6">
                  <h3 className="text-2xl font-bold text-white">PS/PET Cover - Size Chart & Packaging Details</h3>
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
                        {psPetCoverSpecs.map((spec, index) => (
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

              {/* Paper Cover */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-[#4D7D0C] px-8 py-6">
                  <h3 className="text-2xl font-bold text-white">Paper Cover - Size Chart & Packaging Details</h3>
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
                        {paperCoverSpecs.map((spec, index) => (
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
                Our cup lids are perfect for various beverage service 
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
                  serving beverages and drinks.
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
                  requiring spill prevention.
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
                  spill-proof beverage containers are needed.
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
              Contact us today to discuss your cup lid requirements, 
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
