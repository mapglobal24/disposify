import React from 'react'
import Image from 'next/image'

export default function CustomisedPackagingSection() {
  const features = [
    {
      icon: (
        <svg className="w-6 sm:w-8 h-6 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
        </svg>
      ),
      title: "Customised Packaging",
      description: "Create your brand in your way, MOQ as applicable"
    },
    {
      icon: (
        <svg className="w-6 sm:w-8 h-6 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
      title: "Free Delivery",
      description: "Free Next day* shipping over £50 (Excl. VAT)"
    },
    {
      icon: (
        <svg className="w-6 sm:w-8 h-6 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Next Day Delivery",
      description: "Order Cut-Off Time: Weekday - 4.00 PM, Saturday - 11.00 AM"
    },
    {
      icon: (
        <svg className="w-6 sm:w-8 h-6 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      title: "Sustainability",
      description: "Eco-friendly packaging solutions for a greener future"
    }
  ]

  return (
    <section className="py-6 sm:py-8 md:py-12 bg-white relative overflow-hidden">
      {/* Background Image with Overlay - Optimized with Next.js Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/homepage/bg.jpg"
          alt="Background pattern"
          fill
          className="object-cover"
          priority={false}
          loading="lazy"
          sizes="100vw"
          quality={75}
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
        />
        <div className="absolute inset-0 bg-black/70"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-28 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light text-white leading-tight mb-2">
            Why Choose <span className="font-light text-[#87BD41]">Disposify</span>
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-white/90 leading-relaxed max-w-2xl mx-auto font-light px-4 sm:px-0">
            Premium packaging solutions with exceptional service and sustainability at the core
          </p>
        </div>

        {/* Features - Mobile Optimized Layout */}
        <div className="space-y-4 sm:space-y-6">
          {features.map((feature, index) => (
            <div key={index} className="group">
              {/* Mobile Layout - Stacked */}
              <div className="lg:hidden">
                <div className="flex items-start space-x-3 sm:space-x-4">
                  {/* Icon */}
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-white group-hover:scale-105 transition-transform duration-300 flex-shrink-0">
                    {feature.icon}
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-light text-white leading-tight mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-light">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Desktop Layout - Three Columns */}
              <div className="hidden lg:flex lg:flex-row lg:items-center gap-3 sm:gap-4">
                {/* Left Side - Icon and Badge */}
                <div className="flex-shrink-0 flex flex-col items-start gap-2">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-white group-hover:scale-105 transition-transform duration-300">
                    {feature.icon}
                  </div>
                </div>

                {/* Center - Title */}
                <div className="flex-1 text-left">
                  <h3 className="text-base sm:text-lg lg:text-xl font-light text-white leading-tight mb-1">
                    {feature.title}
                  </h3>
                </div>

                {/* Right Side - Description */}
                <div className="flex-1 text-right">
                  <p className="text-xs sm:text-sm lg:text-base text-white/90 leading-relaxed font-light max-w-xl ml-auto">
                    {feature.description}
                  </p>
                </div>
              </div>

              {/* Subtle Separator */}
              {index < features.length - 1 && (
                <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-white/20">
                  <div className="w-12 sm:w-16 h-0.5 bg-gradient-to-r from-white/40 to-transparent mx-auto lg:mx-0"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-6 sm:mt-8 text-center">
          <div className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
            <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-[#87BD41] rounded-full"></div>
            <p className="text-white/90 font-light text-xs sm:text-sm">
              *Free next day delivery applies to orders over £50 (excluding VAT) placed before cut-off times
            </p>
            <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-[#87BD41] rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
