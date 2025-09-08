import Image from 'next/image'

export default function FeaturesSection() {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-[#7AAD3A]">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-28">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-6 sm:space-y-8 text-white text-left">
            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white leading-tight tracking-wide">
              <span className="font-light text-yellow-300">UK</span> Based{' '}
              <span className="font-light text-yellow-300">Sustainable</span> Packaging
            </h2>

            {/* Paragraph */}
            <p className="text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed opacity-90 max-w-2xl font-light">
              We&apos;re committed to delivering premium, eco-friendly packaging solutions that help your business thrive while protecting our planet. Based in the UK, we offer custom branding and wholesale pricing for businesses of all sizes.
            </p>

            {/* Key Points - Mobile Optimized Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-4 sm:pt-6">
              {/* UK Based */}
              <div className="flex items-start space-x-3 justify-center sm:justify-start">
                <div className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-300 mt-1 flex-shrink-0">
                  <svg fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="text-left min-w-0 flex-1">
                  <h3 className="font-light text-white text-sm sm:text-base leading-tight">UK Based</h3>
                  <p className="text-xs sm:text-sm opacity-80 font-light leading-tight mt-1">Local manufacturing & support</p>
                </div>
              </div>

              {/* Eco-Friendly */}
              <div className="flex items-start space-x-3 justify-center sm:justify-start">
                <div className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-300 mt-1 flex-shrink-0">
                  <svg fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <div className="text-left min-w-0 flex-1">
                  <h3 className="font-light text-white text-sm sm:text-base leading-tight">Eco-Friendly</h3>
                  <p className="text-xs sm:text-sm opacity-80 font-light leading-tight mt-1">100% sustainable materials</p>
                </div>
              </div>

              {/* Custom Branding */}
              <div className="flex items-start space-x-3 justify-center sm:justify-start">
                <div className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-300 mt-1 flex-shrink-0">
                  <svg fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                  </svg>
                </div>
                <div className="text-left min-w-0 flex-1">
                  <h3 className="font-light text-white text-sm sm:text-base leading-tight">Custom Branding</h3>
                  <p className="text-xs sm:text-sm opacity-80 font-light leading-tight mt-1">Your logo, your style</p>
                </div>
              </div>

              {/* Wholesale Pricing */}
              <div className="flex items-start space-x-3 justify-center sm:justify-start">
                <div className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-300 mt-1 flex-shrink-0">
                  <span className="text-2xl font-bold">£</span>
                </div>
                <div className="text-left min-w-0 flex-1">
                  <h3 className="font-light text-white text-sm sm:text-base leading-tight">Wholesale Pricing</h3>
                  <p className="text-xs sm:text-sm opacity-80 font-light leading-tight mt-1">Best rates for bulk orders</p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-4 sm:pt-6 text-center lg:text-left">
              <a
                href="tel:+447801285053"
                className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-white text-[#7AAD3A] font-light rounded-full hover:bg-gray-100 transition-all duration-200 text-sm sm:text-base shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Get Started Today
              </a>
            </div>
          </div>

          {/* Right Column - Image Collage */}
          <div className="relative order-first lg:order-last">
            <div className="grid grid-cols-2 gap-2 sm:gap-4">
              {/* Top Row */}
              <div className="space-y-2 sm:space-y-4">
                <div className="relative h-32 sm:h-40 md:h-48 rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300">
                  <Image
                    src="/homepage/1.jpg"
                    alt="Eco-friendly packaging product 1"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="relative h-32 sm:h-40 md:h-48 rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300">
                  <Image
                    src="/homepage/2.jpg"
                    alt="Eco-friendly packaging product 2"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
              
              {/* Bottom Row */}
              <div className="space-y-2 sm:space-y-4 pt-4 sm:pt-8">
                <div className="relative h-32 sm:h-40 md:h-48 rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300">
                  <Image
                    src="/homepage/3.jpg"
                    alt="Eco-friendly packaging product 3"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="relative h-32 sm:h-40 md:h-48 rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300">
                  <Image
                    src="/homepage/4.jpg"
                    alt="Eco-friendly packaging product 4"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>

            {/* Decorative Element */}
            <div className="absolute -top-2 sm:-top-4 -right-2 sm:-right-4 w-16 sm:w-24 h-16 sm:h-24 bg-yellow-300 rounded-full opacity-20"></div>
            <div className="absolute -bottom-2 sm:-bottom-4 -left-2 sm:-left-4 w-12 sm:w-16 h-12 sm:h-16 bg-white rounded-full opacity-30"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
