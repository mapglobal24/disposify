import Image from 'next/image'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import FollowUsSection from '../../components/FollowUsSection'
import SEO from '../../components/SEO'
import { getProductStructuredData, getBreadcrumbStructuredData } from '../../utils/structuredData'

export default function PlasticLunchBoxPage() {
  const squareBoxSpecs = [
    { label: 'New 500', value: '530*245*380 mm | Carton: 530*245*380 mm | 300 PCS/CTN' },
    { label: 'New 650', value: '520*340*365 mm | Carton: 520*340*365 mm | 300 PCS/CTN' },
    { label: 'New 750', value: '530*245*390 mm | Carton: 530*245*390 mm | 300 PCS/CTN' },
    { label: 'New 1000', value: '500*340*365 mm | Carton: 500*340*365 mm | 300 PCS/CTN' },
    { label: '1000', value: '530*245*405 mm | Carton: 530*245*405 mm | 300 PCS/CTN' },
  ]

  const multiCellSpecs = [
    { label: 'Four cells', value: '18.9*18.7*3.2 cm | Carton: 595*230*405 mm | 150 PCS/CTN' },
    { label: 'Five cells', value: '18.9*18.7*3.2 cm | Carton: 595*230*430 mm | 150 PCS/CTN' },
    { label: '800 four cells', value: '22.6*16.6*3.5 cm | Carton: 520*230*430 mm | 150 PCS/CTN' },
    { label: '658-five', value: '26.5*20.5*3.6 cm | Carton: 635*275*455 mm | 150 PCS/CTN' },
    { label: 'Three cells', value: '21.9*4.9*17.7 cm | Carton: 665*220*385 mm | 150 PCS/CTN' },
  ]

  const sauceBoxSpecs = [
    { label: 'P1 one-piece', value: '3.9*3.3*2.9 cm | Carton: 410*190*240 mm | 1000 PCS/CTN' },
    { label: 'P2 separate', value: '7.3*2.6*5.6 cm | Carton: 385*315*360 mm | 1000 PCS/CTN' },
    { label: 'Y4 one-piece', value: '7.3*3.8*5.0 cm | Carton: 470*285*270 mm | 600 PCS/CTN' },
    { label: 'P4 separate', value: '7.0*4.5*5.0 cm | Carton: 385*315*365 mm | 1000 PCS/CTN' },
  ]

  const roundBowlSpecs = [
    { label: '1000 frosted', value: '14.9*8.4*9.9 cm | Carton: 465*315*410 mm | 300 PCS/CTN' },
    { label: 'New 1250', value: '17.4*7.4*12 cm | Carton: 365*365*485 mm | 200 PCS/CTN' },
    { label: 'New 1500', value: '17.4*8.45*12.7 cm | Carton: 365*365*500 mm | 200 PCS/CTN' },
    { label: 'New 1750', value: '17.4*9.4*12.3 cm | Carton: 365*365*520 mm | 200 PCS/CTN' },
    { label: 'New 2000', value: '17.4*11.5*11.8 cm | Carton: 365*365*520 mm | 200 PCS/CTN' },
    { label: '2880 bucket', value: '17.8*16.5*12.7 cm | Carton: 370*370*460 mm | 150 PCS/CTN' },
    { label: '2000 bowl', value: '24.5*5.7*20.0 cm | Carton: 740*245*330 mm | 90 PCS/CTN' },
    { label: '2500 bowl', value: '24.5*7.6*19.5 cm | Carton: 740*245*330 mm | 90 PCS/CTN' },
    { label: '3000 bowl', value: '24.5*8.7*19.5 cm | Carton: 740*245*375 mm | 90 PCS/CTN' },
    { label: '3500 bowl', value: '24.5*10.3*19.0 cm | Carton: 740*244*335 mm | 90 PCS/CTN' },
    { label: '4800 bowl', value: '29*9.6*23.5 cm | Carton: 585*290*325 mm | 60 PCS/CTN' },
    { label: '988', value: '170*75*112 mm | Carton: 515*128*515 mm | 150 PCS/CTN' },
    { label: '1250ml', value: '173*90 mm | Carton: 360*360*550 mm | 200 PCS/CTN' },
    { label: '1280', value: '170*95*106 mm | Carton: 355*355*530 mm | 150 PCS/CTN' },
    { label: '1580', value: '170*105*100 mm | Carton: 355*355*545 mm | 150 PCS/CTN' },
    { label: '2000 bucket', value: '175*115*120 mm | Carton: 365*365*520 mm | 200 PCS/CTN' },
    { label: '450 anti-theft', value: '115*68*96 mm | Carton: 593*243*380 mm | 200 PCS/CTN' },
    { label: '650 anti-theft', value: '115*105*88 mm | Carton: 600*250*410 mm | 250 PCS/CTN' },
    { label: '450', value: '152*38*118 mm | Carton: 470*315*390 mm | 450 PCS/CTN' },
    { label: '700', value: '172*45*131 mm | Carton: 540*185*540 mm | 150 PCS/CTN' },
    { label: '900', value: '172*545*131 mm | Carton: 540*185*530 mm | 150 PCS/CTN' },
    { label: '688', value: '170*55*115 mm | Carton: 515*178*455 mm | 150 PCS/CTN' },
    { label: '888', value: '170*70*115 mm | Carton: 515*178*455 mm | 150 PCS/CTN' },
  ]

  const features = [
    'Premium plastic construction for durability',
    'Multiple compartment options for meal organization',
    'Square and multi-cell designs for various needs',
    'Round bowl options in transparent, black, and white',
    'Food-safe and high-quality plastic materials',
    'Cost-effective disposable solution'
  ]

  const productData = getProductStructuredData({
    name: 'Plastic Lunch Box',
    description: 'Practical plastic lunch boxes and round bowls perfect for food storage and transportation. Available in various sizes, ideal for meal prep, catering, and food service.',
    image: '/allproducts/PlasticLunchBox.jpg',
    url: '/products/plastic-lunch-box',
    category: 'Food Storage',
    brand: 'Disposify'
  })

  const breadcrumbData = getBreadcrumbStructuredData([
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products/all-products' },
    { name: 'Food Storage', url: '/products/food-storage' },
    { name: 'Plastic Lunch Box', url: '/products/plastic-lunch-box' }
  ])

  return (
    <>
      <SEO
        title="Plastic Lunch Box - Disposify | Food Storage Solutions"
        description="Practical plastic lunch boxes and round bowls perfect for food storage and transportation. Available in various sizes, ideal for meal prep, catering, and food service. Durable and practical."
        canonical="/products/plastic-lunch-box"
        ogImage="/allproducts/PlasticLunchBox.jpg"
        ogType="product"
        keywords={[
          'plastic lunch boxes',
          'food storage containers',
          'meal prep containers',
          'catering supplies',
          'food transportation',
          'round bowls',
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
                  <span className="text-gray-800">Plastic Lunch Box</span>
                </nav>
                
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 mb-4 sm:mb-6 tracking-wide">
                  Plastic Lunch Box
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                  High-quality plastic lunch boxes designed for restaurants, food service businesses, 
                  and catering. Available in square boxes, multi-cell meal boxes, sauce boxes, and round bowls 
                  for all your food packaging needs.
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
                    src="/categories/plasticlunch.PNG"
                    alt="Plastic Lunch Box Product"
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
                Explore our range of plastic lunch boxes in different designs and configurations.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <Image
                  src="/categories/plasticlunch.PNG"
                  alt="Square Plastic Lunch Boxes"
                  width={300}
                  height={300}
                  className="w-full h-80 object-cover"
                />
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Square Plastic Lunch Boxes</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">Perfect for main meals and large portions</p>
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <Image
                  src="/categories/plasticlunch1.PNG"
                  alt="Multi-Cell Meal Boxes"
                  width={300}
                  height={300}
                  className="w-full h-80 object-cover"
                />
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Multi-Cell Meal Boxes</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">Ideal for organized meal components</p>
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <Image
                  src="/categories/plasticlunch2.PNG"
                  alt="Sauce Boxes"
                  width={300}
                  height={300}
                  className="w-full h-80 object-cover"
                />
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Sauce Boxes</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">Perfect for condiments and sauces</p>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <Image
                  src="/categories/plasticlunch3.PNG"
                  alt="Round Bowls"
                  width={300}
                  height={300}
                  className="w-full h-80 object-cover"
                />
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Round Bowls</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">Available in transparent, black, and white</p>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <Image
                  src="/categories/plasticlunch4.PNG"
                  alt="Additional Round Bowl Variants"
                  width={300}
                  height={300}
                  className="w-full h-80 object-cover"
                />
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Additional Round Bowl Variants</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">Various sizes and anti-theft options</p>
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
                Why Choose Our Plastic Lunch Boxes?
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                Our plastic lunch boxes combine quality, durability, and versatility 
                to meet your food packaging needs.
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
                Detailed specifications of our plastic lunch boxes to help you choose 
                the right type and size for your requirements.
              </p>
            </div>
            
            <div className="max-w-6xl mx-auto space-y-8">
              {/* Square Boxes */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-[#87BD41] px-8 py-6">
                  <h3 className="text-2xl font-bold text-white">Square Boxes - Size Chart & Packaging Details</h3>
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
                        {squareBoxSpecs.map((spec, index) => (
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

              {/* Multi-Cell Meal Boxes */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-[#7AAD3A] px-8 py-6">
                  <h3 className="text-2xl font-bold text-white">Multi-Cell Meal Boxes - Size Chart & Packaging Details</h3>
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
                        {multiCellSpecs.map((spec, index) => (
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

              {/* Sauce Boxes */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-[#6B9D2A] px-8 py-6">
                  <h3 className="text-2xl font-bold text-white">Sauce Boxes - Size Chart & Packaging Details</h3>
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
                        {sauceBoxSpecs.map((spec, index) => (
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

              {/* Round Bowls */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-[#5C8D1B] px-8 py-6">
                  <h3 className="text-2xl font-bold text-white">Round Bowls (Transparent, Black, White) - Size Chart & Packaging Details</h3>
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
                        {roundBowlSpecs.map((spec, index) => (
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
                Our plastic lunch boxes are perfect for various food service 
                applications and industries.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:p-6 sm:gap-4 sm:p-6 sm:p-8">
              <div className="text-center p-4 sm:p-6 sm:p-8 rounded-xl bg-green-50 hover:bg-green-100 transition-colors duration-300">
                <div className="w-12 h-16 sm:w-16 sm:h-16 sm:w-20 sm:h-20 bg-[#87BD41] rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8 sm:w-10 sm:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 5.477 5.754 5 7.5 5s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Restaurants & Cafes</h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  Perfect for restaurants, cafes, and food service businesses 
                  serving meals and takeaway orders.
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
                  meal prep businesses requiring organized containers.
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
                  organized meal containers are needed.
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
              Contact us today to discuss your plastic lunch box requirements, 
              get a custom quote, or learn more about our products.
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
