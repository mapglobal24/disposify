import Header from '../components/Header'
import Footer from '../components/Footer'
import Image from 'next/image'
import Link from 'next/link'
import FollowUsSection from '../components/FollowUsSection'
import SEO from '../components/SEO'
import { getOrganizationStructuredData, getLocalBusinessStructuredData } from '../utils/structuredData'

export default function About() {
  const organizationData = getOrganizationStructuredData()
  const localBusinessData = getLocalBusinessStructuredData()

  return (
    <>
      <SEO
        title="About Us - Disposify | Leading Disposable Packaging Company"
        description="Learn about Disposify - A leading disposable packaging company with 10+ years of experience in sustainable food packaging solutions. Founded in 2014, serving UK businesses."
        canonical="/about"
        ogImage="/aboutus/banner.jpg"
        ogType="website"
        keywords={[
          'about disposify',
          'packaging company history',
          'UK packaging manufacturer',
          'sustainable packaging company',
          'food packaging solutions'
        ]}
        structuredData={[organizationData, localBusinessData]}
      />
      
      <Header />
      
      <main className="min-h-screen bg-white">
        {/* Hero Banner Section */}
        <section className="relative h-screen">
          <Image
            src="/aboutus/banner.jpg"
            alt="About Disposify Banner"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
          <div className="absolute inset-0 flex items-center justify-start">
            <div className="text-left text-white max-w-4xl px-4 sm:px-8 ml-4 sm:ml-8">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light mb-4 tracking-wide">
                About Disposify
              </h1>
              <p className="text-sm sm:text-base mb-6 max-w-4xl font-light leading-relaxed">
                A decade of excellence in disposable packaging solutions. From our humble beginnings in 2014 to becoming a trusted industry leader, we&apos;ve been at the forefront of innovation in food packaging. Our commitment to quality, sustainability, and customer satisfaction has made us the preferred choice for thousands of businesses across the region.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-start">
                <Link
                  href="/products/all-products"
                  className="px-6 py-3 bg-[#87BD41] text-white rounded-full hover:bg-[#7AAD3A] transition-colors duration-200 text-center font-light text-sm"
                >
                  Explore Products
                </Link>
                <a
                  href="tel:+447801285053"
                  className="px-6 py-3 border border-white text-white rounded-full hover:bg-white hover:text-gray-900 transition-colors duration-200 text-center font-light text-sm"
                >
                  Get in Touch
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Company Story Section */}
        <section className="py-8 sm:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
                <div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
                    Our Story
                  </h2>
                  <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-4 sm:mb-6">
                    Founded in 2014, Disposify has grown from a small local supplier to a leading 
                    manufacturer and distributor of disposable packaging solutions. What started as a 
                    family business has evolved into a trusted partner for restaurants, cafes, food 
                    service providers, and retail businesses across the region.
                  </p>
                  <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-4 sm:mb-6">
                    Over the past decade, we&apos;ve witnessed the evolution of food packaging from simple 
                    convenience items to sophisticated, eco-friendly solutions that meet modern consumer 
                    demands while maintaining the highest standards of quality and safety.
                  </p>
                  <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                    Today, we&apos;re proud to serve thousands of satisfied customers with our comprehensive 
                    range of disposable packaging products, backed by our commitment to innovation, 
                    sustainability, and customer satisfaction.
                  </p>
                </div>
                <div className="relative mt-8 lg:mt-0">
                  <Image
                    src="/aboutus/about1.jpg"
                    alt="Disposify Manufacturing Facility"
                    width={600}
                    height={400}
                    className="rounded-2xl shadow-xl w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section className="py-8 sm:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Our Mission & Vision
                </h2>
                <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
                  Driving innovation in disposable packaging while promoting sustainability and 
                  supporting our customers&apos; success
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                    <svg className="w-7 h-7 sm:w-8 sm:h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 text-center">Our Mission</h3>
                  <p className="text-gray-600 text-center leading-relaxed text-sm sm:text-base">
                    To provide innovative, high-quality disposable packaging solutions that enhance 
                    our customers&apos; operations while maintaining the highest standards of food safety 
                    and environmental responsibility.
                  </p>
                </div>
                
                <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                    <svg className="w-7 h-7 sm:w-8 sm:h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 text-center">Our Vision</h3>
                  <p className="text-gray-600 text-center leading-relaxed text-sm sm:text-base">
                    To become the leading provider of sustainable disposable packaging solutions, 
                    setting industry standards for innovation, quality, and environmental stewardship.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Company Values Section */}
        <section className="py-8 sm:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Our Core Values
                </h2>
                <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
                  The principles that guide everything we do
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                    <svg className="w-8 h-8 sm:w-10 sm:h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">Quality Excellence</h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    We never compromise on quality. Every product meets or exceeds industry standards 
                    for safety, durability, and performance.
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                    <svg className="w-8 h-8 sm:w-10 sm:h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">Customer Focus</h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Our customers are at the heart of everything we do. We build lasting relationships 
                    based on trust, reliability, and exceptional service.
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                    <svg className="w-8 h-8 sm:w-10 sm:h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                    </svg>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">Sustainability</h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    We&apos;re committed to reducing our environmental impact through eco-friendly materials 
                    and sustainable manufacturing practices.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Company Achievements Section */}
        <section className="py-8 sm:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
                <div className="relative mt-8 lg:mt-0">
                  <Image
                    src="/aboutus/about2.jpg"
                    alt="Disposify Team and Facilities"
                    width={600}
                    height={400}
                    className="rounded-2xl shadow-xl w-full"
                  />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
                    Our Achievements
                  </h2>
                  <div className="space-y-4 sm:space-y-6">
                    <div className="flex items-start space-x-3 sm:space-x-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#87BD41] rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-base sm:text-lg">10+</span>
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1 sm:mb-2">Years of Experience</h3>
                        <p className="text-gray-600 text-sm sm:text-base">
                          A decade of growth, innovation, and customer satisfaction in the packaging industry.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3 sm:space-x-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#87BD41] rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-base sm:text-lg">500+</span>
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1 sm:mb-2">Product Varieties</h3>
                        <p className="text-gray-600 text-sm sm:text-base">
                          Comprehensive range covering all aspects of disposable food packaging needs.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3 sm:space-x-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#87BD41] rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-base sm:text-lg">1000+</span>
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1 sm:mb-2">Happy Customers</h3>
                        <p className="text-gray-600 text-sm sm:text-base">
                          Trusted by restaurants, cafes, and food service providers across the region.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3 sm:space-x-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#87BD41] rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-base sm:text-lg">24/7</span>
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1 sm:mb-2">Customer Support</h3>
                        <p className="text-gray-600 text-sm sm:text-base">
                          Round-the-clock assistance to ensure our customers never face packaging challenges alone.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="py-8 sm:py-16 bg-[#87BD41]">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6">
                Ready to Experience the Disposify Difference?
              </h2>
              <p className="text-lg sm:text-xl text-white mb-6 sm:mb-8 opacity-90">
                Join thousands of satisfied customers who trust us for their packaging needs
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <Link
                  href="/products/all-products"
                  className="px-8 py-4 bg-white text-[#87BD41] font-light text-sm rounded-full hover:bg-gray-100 transition-colors duration-200"
                >
                  Explore Our Products
                </Link>
                <a
                  href="tel:+447801285053"
                  className="px-8 py-4 border-2 border-white text-white font-light text-sm rounded-full hover:bg-white hover:text-[#87BD41] transition-colors duration-200"
                >
                  Get in Touch
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <FollowUsSection />
      <Footer />
    </>
  )
}
