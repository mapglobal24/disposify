import Header from '../components/Header'
import Footer from '../components/Footer'
import Image from 'next/image'
import FollowUsSection from '../components/FollowUsSection'
import Link from 'next/link'
import SEO from '../components/SEO'
import { getOrganizationStructuredData, getLocalBusinessStructuredData } from '../utils/structuredData'

export default function CustomBranding() {
  const organizationData = getOrganizationStructuredData()
  const localBusinessData = getLocalBusinessStructuredData()

  const customizationServices = [
    {
      icon: (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
        </svg>
      ),
      title: "Custom Logo Printing",
      description: "High-quality logo printing on all packaging materials with vibrant colors and crisp detail"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      title: "Custom Design & Artwork",
      description: "Professional design services to create unique packaging that reflects your brand identity"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
      title: "Flexible MOQ",
      description: "Custom orders available with minimum quantity requirements as applicable to your needs"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Quality Assurance",
      description: "Rigorous quality control ensures your branded packaging meets the highest standards"
    }
  ]

  return (
    <>
      <SEO
        title="Custom Branding - Disposify | Personalized Packaging Solutions"
        description="Transform your packaging with custom branding solutions. Your logo, your style, your brand identity on premium eco-friendly packaging. Perfect for businesses looking to stand out."
        canonical="/custom-branding"
        ogImage="/custom/banner.jpg"
        ogType="website"
        keywords={[
          'custom branding',
          'personalized packaging',
          'logo printing',
          'branded packaging',
          'custom food packaging',
          'brand identity',
          'packaging customization'
        ]}
        structuredData={[organizationData, localBusinessData]}
      />
      
      <Header />
      
      <main className="min-h-screen bg-white">
                 {/* Hero Banner Section */}
         <section className="relative h-screen overflow-hidden">
           <Image
             src="/custom/banner.jpg"
             alt="Custom Branding Services Banner"
             fill
             className="object-cover scale-x-[-1] object-left"
             priority
           />
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
          <div className="absolute inset-0 flex items-center justify-start">
                           <div className="text-left text-white max-w-4xl px-4 sm:px-8 ml-4 sm:ml-8">
                 <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light mb-4 tracking-wide">
                   Custom Branding
                 </h1>
                 <p className="text-sm sm:text-base mb-6 max-w-4xl font-light leading-relaxed">
                   Make your mark with Disposify&apos;s premium custom branding services. From logo printing to complete design solutions, we help businesses create packaging that stands out and builds brand recognition. Our flexible MOQ and high-quality printing ensure your brand looks professional on every piece.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-3 justify-start">
                <a
                  href="#services"
                  className="px-6 py-3 bg-[#87BD41] text-white rounded-full hover:bg-[#7AAD3A] transition-colors duration-200 text-center font-light text-sm"
                >
                  Explore Services
                </a>
                <Link
                  href="/contact"
                  className="px-6 py-3 border border-white text-white rounded-full hover:bg-white hover:text-gray-900 transition-colors duration-200 text-center font-light text-sm"
                >
                  Get Quote
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Custom Branding Services Section */}
        <section id="services" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Our Custom Branding Services
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
                  Transform your packaging into powerful brand ambassadors with our comprehensive customization services
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {customizationServices.map((service, index) => (
                  <div key={index} className="text-center group">
                    <div className="w-16 h-16 bg-[#87BD41] rounded-full flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Custom Branding Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                    Why Choose Custom Branding?
                  </h2>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-[#87BD41] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Brand Recognition</h3>
                        <p className="text-gray-600">Increase customer recall and build stronger brand loyalty</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-[#87BD41] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Professional Appearance</h3>
                        <p className="text-gray-600">Elevate your business image with premium branded packaging</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-[#87BD41] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Marketing Tool</h3>
                        <p className="text-gray-600">Turn every customer interaction into a marketing opportunity</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-[#87BD41] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Competitive Advantage</h3>
                        <p className="text-gray-600">Stand out from competitors with unique branded packaging</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <Image
                    src="/custom/custom1.jpg"
                    alt="Custom Branded Packaging Examples"
                    width={600}
                    height={400}
                    className="rounded-2xl shadow-xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

                 {/* Product Categories for Customization */}
         <section className="py-16 bg-white">
           <div className="container mx-auto px-4">
             <div className="max-w-6xl mx-auto">
               <div className="text-center mb-16">
                 <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                   Products Available for Custom Branding
                 </h2>
                 <p className="text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto">
                   Transform any packaging product into your brand ambassador with our premium customization services
                 </p>
               </div>

               <div className="space-y-20">
                 {/* Plastic Products */}
                 <div className="group">
                   <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                     <div className="order-2 lg:order-1">
                       <div className="bg-gradient-to-br from-[#87BD41]/10 to-[#87BD41]/5 p-8 rounded-3xl border border-[#87BD41]/20">
                         <div className="flex items-center mb-6">
                           <div className="w-12 h-12 bg-[#87BD41] rounded-full flex items-center justify-center mr-4">
                             <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                             </svg>
                           </div>
                           <h3 className="text-3xl font-bold text-gray-900">Plastic Products</h3>
                         </div>
                         <p className="text-lg text-gray-700 leading-relaxed mb-6">
                           Personalize your plastic packaging with high-quality branding. From cups and lunch boxes to injection molded items, we ensure your brand stands out with vibrant, durable printing.
                         </p>
                         <ul className="space-y-3">
                           <li className="flex items-center text-gray-600">
                             <svg className="w-5 h-5 text-[#87BD41] mr-3" fill="currentColor" viewBox="0 0 20 20">
                               <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                             </svg>
                             Plastic injection cups
                           </li>
                           <li className="flex items-center text-gray-600">
                             <svg className="w-5 h-5 text-[#87BD41] mr-3" fill="currentColor" viewBox="0 0 20 20">
                               <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                             </svg>
                             Lunch boxes & containers
                           </li>
                           <li className="flex items-center text-gray-600">
                             <svg className="w-5 h-5 text-[#87BD41] mr-3" fill="currentColor" viewBox="0 0 20 20">
                               <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                             </svg>
                             Blister cups & packaging
                           </li>
                         </ul>
                       </div>
                     </div>
                     <div className="order-1 lg:order-2">
                       <div className="relative">
                         <div className="absolute inset-0 bg-gradient-to-r from-[#87BD41]/20 to-transparent rounded-3xl transform rotate-3 scale-105"></div>
                         <Image
                           src="/custom/custom2.jpg"
                           alt="Plastic Products Custom Branding"
                           width={600}
                           height={500}
                           className="relative rounded-3xl shadow-2xl transform -rotate-2 group-hover:rotate-0 transition-transform duration-500"
                         />
                       </div>
                     </div>
                   </div>
                 </div>

                 {/* Accessories & Packaging */}
                 <div className="group">
                   <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                     <div className="relative">
                       <div className="absolute inset-0 bg-gradient-to-l from-[#87BD41]/20 to-transparent rounded-3xl transform -rotate-3 scale-105"></div>
                       <Image
                         src="/custom/custom3.jpg"
                         alt="Accessories & Packaging Custom Branding"
                         width={600}
                         height={500}
                         className="relative rounded-3xl shadow-2xl transform rotate-2 group-hover:rotate-0 transition-transform duration-500"
                       />
                     </div>
                     <div>
                       <div className="bg-gradient-to-bl from-[#87BD41]/10 to-[#87BD41]/5 p-8 rounded-3xl border border-[#87BD41]/20">
                         <div className="flex items-center mb-6">
                           <div className="w-12 h-12 bg-[#87BD41] rounded-full flex items-center justify-center mr-4">
                             <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                             </svg>
                           </div>
                           <h3 className="text-3xl font-bold text-gray-900">Accessories & Packaging</h3>
                         </div>
                         <p className="text-lg text-gray-700 leading-relaxed mb-6">
                           Complete your branded experience with custom accessories. From paper bags and lids to straws and other essentials, every touchpoint becomes a marketing opportunity.
                         </p>
                         <ul className="space-y-3">
                           <li className="flex items-center text-gray-600">
                             <svg className="w-5 h-5 text-[#87BD41] mr-3" fill="currentColor" viewBox="0 0 20 20">
                               <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                             </svg>
                             Paper bags & carriers
                           </li>
                           <li className="flex items-center text-gray-600">
                             <svg className="w-5 h-5 text-[#87BD41] mr-3" fill="currentColor" viewBox="0 0 20 20">
                               <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                             </svg>
                             Cup lids & straws
                           </li>
                           <li className="flex items-center text-gray-600">
                             <svg className="w-5 h-5 text-[#87BD41] mr-3" fill="currentColor" viewBox="0 0 20 20">
                               <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                             </svg>
                             Other packaging essentials
                           </li>
                         </ul>
                       </div>
                     </div>
                   </div>
                 </div>
               </div>
             </div>
           </div>
         </section>

        {/* Process Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Our Custom Branding Process
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
                  Simple, efficient, and professional - here&apos;s how we bring your brand vision to life
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#87BD41] rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    1
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Consultation</h3>
                  <p className="text-gray-600">Discuss your branding needs, design requirements, and quantity specifications</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#87BD41] rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    2
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Design & Proof</h3>
                  <p className="text-gray-600">Create custom artwork and provide proofs for your approval</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#87BD41] rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    3
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Production</h3>
                  <p className="text-gray-600">Manufacture your custom branded packaging with quality control</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#87BD41] rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    4
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Delivery</h3>
                  <p className="text-gray-600">Fast delivery to your doorstep with our reliable shipping service</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-[#87BD41]">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                Ready to Brand Your Packaging?
              </h2>
              <p className="text-lg text-white/90 leading-relaxed mb-8 max-w-2xl mx-auto">
                Let&apos;s discuss your custom branding needs and create packaging that perfectly represents your brand. Our team is ready to help you make a lasting impression.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="px-8 py-3 bg-white text-[#87BD41] rounded-full hover:bg-gray-100 transition-colors duration-200 text-center font-light text-sm"
                >
                  Get Started Today
                </Link>
                <a
                  href="tel:+447801285053"
                  className="px-8 py-3 border-2 border-white text-white rounded-full hover:bg-white hover:text-[#87BD41] transition-colors duration-200 text-center font-light text-sm"
                >
                  Call Us Now
                </a>
              </div>
            </div>
          </div>
        </section>

        <FollowUsSection />
      </main>
      
      <Footer />
    </>
  )
}
