import Link from 'next/link'
import Image from 'next/image'

export default function ProductRangeSection() {
  const categories = [
    {
      id: 1,
      name: "Paper Cups",
      image: "/homepage/cups.PNG",
      alt: "Eco-friendly paper cups"
    },
    {
      id: 2,
      name: "Paper Bowls & Soup Containers",
      image: "/homepage/bowl.PNG",
      alt: "Paper bowls and soup containers"
    },
    {
      id: 3,
      name: "Popcorn Buckets & Fries Cups",
      image: "/homepage/popcornbox.PNG",
      alt: "Popcorn buckets and fries cups"
    },
    {
      id: 4,
      name: "Ice Cream Cups",
      image: "/homepage/icecreamcup.PNG",
      alt: "Ice cream cups"
    },
    {
      id: 5,
      name: "Kraft Paper Bags",
      image: "/homepage/paperbag.PNG",
      alt: "Kraft paper bags"
    },
    {
      id: 6,
      name: "Degradable Plates & Boxes",
      image: "/homepage/boxcontainer.PNG",
      alt: "Degradable plates and boxes"
    },
    {
      id: 7,
      name: "PET & Plastic Cups",
      image: "/homepage/cuplids.PNG",
      alt: "PET and plastic cups"
    },
    {
      id: 8,
      name: "Plastic Lunch Boxes & Meal Trays",
      image: "/homepage/lunchbox.PNG",
      alt: "Plastic lunch boxes and meal trays"
    }
  ]

  // Split categories into two columns for desktop
  const leftColumn = categories.slice(0, 4)
  const rightColumn = categories.slice(4, 8)

  const updateScrollIndicator = (index: number) => {
    const indicators = document.querySelectorAll('.scroll-indicator-dot');
    indicators.forEach((dot, dotIndex) => {
      if (dotIndex === index) {
        dot.classList.add('bg-gray-700');
        dot.classList.remove('bg-gray-300');
      } else {
        dot.classList.remove('bg-gray-700');
        dot.classList.add('bg-gray-300');
      }
    });
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-28">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 sm:gap-10 md:gap-12 items-start">
          {/* Left Side - Content */}
          <div className="lg:col-span-2 text-center lg:text-left">
            <div className="lg:sticky lg:top-8">
              {/* Heading */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-8xl font-light text-gray-800 leading-none mb-4 sm:mb-6 md:mb-8 tracking-wide">
                <span className="font-light text-[#87BD41]">Packaging Solutions</span>
              </h2>
              
              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-light text-gray-700 mb-4 sm:mb-6 tracking-wide">
                <span className="font-light">For Every Business Need</span>
              </h3>

              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 leading-relaxed mb-6 sm:mb-8 font-light max-w-2xl mx-auto lg:mx-0">
                From hot coffee to takeaway meals, we&apos;ve got the perfect eco-friendly packaging for your needs. Sustainable, durable, and designed for success.
              </p>
              
              <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                <div className="flex items-center space-x-3 justify-center lg:justify-start">
                  <div className="w-2 sm:w-3 h-2 sm:h-3 bg-[#87BD41] rounded-full"></div>
                  <span className="text-gray-700 font-light text-sm sm:text-base">Eco-friendly materials</span>
                </div>
                <div className="flex items-center space-x-3 justify-center lg:justify-start">
                  <div className="w-2 sm:w-3 h-2 sm:h-3 bg-[#87BD41] rounded-full"></div>
                  <span className="text-gray-700 font-light text-sm sm:text-base">Custom branding options</span>
                </div>
                <div className="flex items-center space-x-3 justify-center lg:justify-start">
                  <div className="w-2 sm:w-3 h-2 sm:h-3 bg-[#87BD41] rounded-full"></div>
                  <span className="text-gray-700 font-light text-sm sm:text-base">Bulk order discounts</span>
                </div>
              </div>
              
              {/* CTA Button */}
              <Link
                href="/products/all-products"
                className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-[#87BD41] text-white font-light rounded-full hover:bg-[#7AAD3A] transition-all duration-300 text-sm sm:text-base lg:text-md shadow-2xl hover:shadow-3xl"
              >
                View All Products
              </Link>
            </div>
          </div>

          {/* Right Side - Mobile Horizontal Scroll vs Desktop Vertical Marquees */}
          <div className="lg:col-span-2 order-first lg:order-last">
            {/* Mobile: Horizontal Scrolling Layout */}
            <div className="lg:hidden">
              <div className="flex space-x-4 sm:space-x-6 overflow-x-auto pb-4 scrollbar-hide scroll-smooth">
                {categories.map((category, index) => (
                  <div
                    key={category.id}
                    className="group cursor-pointer transform transition-all duration-300 hover:scale-105 flex-shrink-0"
                    style={{ minWidth: '280px' }}
                  >
                    <div className="relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                      {/* Image Container */}
                      <div className="relative h-48 w-full">
                        <Image
                          src={category.image}
                          alt={category.alt}
                          fill
                          className="transition-transform duration-500 group-hover:scale-110 object-cover"
                          sizes="(max-width: 640px) 280px, (max-width: 1024px) 25vw, 20vw"
                          quality={80}
                          priority={true}
                        />
                        {/* Permanent black overlay */}
                        <div className="absolute inset-0 bg-black/20"></div>
                        {/* Additional overlay on hover */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                      </div>
                      
                      {/* Category Title */}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                        <h3 className="text-white font-light text-base tracking-wide">
                          {category.name}
                        </h3>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Scroll Hint */}
              <div className="text-center mt-4">
                <div className="inline-flex items-center space-x-2 text-gray-500 text-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                  </svg>
                  <span>Swipe to see more</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Desktop: Two Vertical Marquees */}
            <div className="hidden lg:grid grid-cols-2 gap-6">
              {/* Left Column - Top to Bottom Marquee */}
              <div className="relative overflow-hidden h-[600px]">
                <div className="flex flex-col animate-marquee-vertical">
                  {/* First set of categories */}
                  {leftColumn.map((category) => (
                    <div
                      key={category.id}
                      className="group cursor-pointer transform transition-all duration-300 hover:scale-105 flex-shrink-0 mb-6"
                    >
                      <div className="relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                        {/* Image Container */}
                        <div className="relative h-48 w-full">
                          <Image
                            src={category.image}
                            alt={category.alt}
                            fill
                            className="transition-transform duration-500 group-hover:scale-110 object-cover"
                            sizes="(max-width: 640px) 280px, (max-width: 1024px) 25vw, 20vw"
                            quality={80}
                            priority={true}
                          />
                          {/* Permanent black overlay */}
                          <div className="absolute inset-0 bg-black/20"></div>
                          {/* Additional overlay on hover */}
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                        </div>
                        
                        {/* Category Title */}
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                          <h3 className="text-white font-light text-lg tracking-wide">
                            {category.name}
                          </h3>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {/* Duplicate set for seamless loop */}
                  {leftColumn.map((category) => (
                    <div
                      key={`duplicate-left-${category.id}`}
                      className="group cursor-pointer transform transition-all duration-300 hover:scale-105 flex-shrink-0 mb-6"
                    >
                      <div className="relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                        {/* Image Container */}
                        <div className="relative h-48 w-full">
                          <Image
                            src={category.image}
                            alt={category.alt}
                            fill
                            className="transition-transform duration-500 group-hover:scale-110 object-cover"
                            sizes="(max-width: 640px) 280px, (max-width: 1024px) 25vw, 20vw"
                            quality={80}
                            priority={true}
                          />
                          {/* Permanent black overlay */}
                          <div className="absolute inset-0 bg-black/20"></div>
                          {/* Additional overlay on hover */}
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                        </div>
                        
                        {/* Category Title */}
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                          <h3 className="text-white font-light text-lg tracking-wide">
                            {category.name}
                          </h3>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column - Bottom to Top Marquee */}
              <div className="relative overflow-hidden h-[600px]">
                <div className="flex flex-col animate-marquee-vertical-reverse">
                  {/* First set of categories */}
                  {rightColumn.map((category) => (
                    <div
                      key={category.id}
                      className="group cursor-pointer transform transition-all duration-300 hover:scale-105 flex-shrink-0 mb-6"
                    >
                      <div className="relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                        {/* Image Container */}
                        <div className="relative h-48 w-full">
                          <Image
                            src={category.image}
                            alt={category.alt}
                            fill
                            className="transition-transform duration-500 group-hover:scale-110 object-cover"
                            sizes="(max-width: 640px) 280px, (max-width: 1024px) 25vw, 20vw"
                            quality={80}
                            priority={true}
                          />
                          {/* Permanent black overlay */}
                          <div className="absolute inset-0 bg-black/20"></div>
                          {/* Additional overlay on hover */}
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                        </div>
                        
                        {/* Category Title */}
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                          <h3 className="text-white font-light text-lg tracking-wide">
                            {category.name}
                          </h3>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {/* Duplicate set for seamless loop */}
                  {rightColumn.map((category) => (
                    <div
                      key={`duplicate-right-${category.id}`}
                      className="group cursor-pointer transform transition-all duration-300 hover:scale-105 flex-shrink-0 mb-6"
                    >
                      <div className="relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                        {/* Image Container */}
                        <div className="relative h-48 w-full">
                          <Image
                            src={category.image}
                            alt={category.alt}
                            fill
                            className="transition-transform duration-500 group-hover:scale-110 object-cover"
                            sizes="(max-width: 640px) 280px, (max-width: 1024px) 25vw, 20vw"
                            quality={80}
                            priority={true}
                          />
                          {/* Permanent black overlay */}
                          <div className="absolute inset-0 bg-black/20"></div>
                          {/* Additional overlay on hover */}
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                        </div>
                        
                        {/* Category Title */}
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                          <h3 className="text-white font-light text-lg tracking-wide">
                            {category.name}
                          </h3>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
