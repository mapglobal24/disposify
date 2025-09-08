import Link from 'next/link'
import Image from 'next/image'

export default function HeroSection() {
  return (
    <section className="pt-20 sm:pt-24 md:pt-28 pb-8 sm:pb-12 md:pb-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-28">
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
          {/* Left Side - Content */}
          <div className="space-y-4 sm:space-y-6 md:space-y-8 text-center lg:text-left">
            {/* Headline */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-light text-gray-800 leading-tight tracking-wide">
              <span className="font-light text-3xl sm:text-4xl md:text-5xl lg:text-7xl text-[#87BD41]">
                UK&apos;s
              </span>
              <br />
              <span className="font-light text-gray-800">
                Trusted Eco-Friendly
              </span>
              <br />
              <span className="font-light text-gray-800">
                Packaging Supplier
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-light px-2 sm:px-0">
              Based in the <span className="font-medium text-[#87BD41]">UK</span>, we deliver premium, sustainable food packaging — from paper cups to custom takeaway boxes — across cafés, restaurants, and catering businesses. Stylish, durable, and kind to the planet.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4 justify-center lg:justify-start">
              <Link
                href="/products/all-products"
                className="px-6 sm:px-8 py-3 sm:py-4 bg-[#87BD41] text-white font-light rounded-full hover:bg-[#7AAD3A] transition-all duration-200 text-sm sm:text-base text-center"
              >
                Shop the Collection
              </Link>
              <Link
                href="/contact#contact-form"
                className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-[#87BD41] font-light rounded-full border border-[#87BD41] hover:bg-[#87BD41] hover:text-white transition-all duration-200 text-sm sm:text-base text-center"
              >
                Request a Quote
              </Link>
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="relative order-first lg:order-last">
            <div className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] rounded-xl overflow-hidden shadow-lg">
              <Image
                src="/homepage/hs.jpg"
                alt="Eco-friendly packaging products in café setting"
                fill
                className="object-cover"
                priority
              />
              {/* Overlay for better text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
            </div>
            
            {/* Floating badge */}
            <div className="absolute -bottom-3 sm:-bottom-6 -left-3 sm:-left-6 bg-white rounded-full px-4 sm:px-6 py-2 sm:py-3 shadow-md">
              <div className="flex items-center space-x-2">
                <div className="w-2 sm:w-3 h-2 sm:h-3 bg-[#87BD41] rounded-full"></div>
                <span className="text-xs sm:text-sm font-light text-gray-700">100% Eco-Friendly</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
