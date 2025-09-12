import React from 'react'

export default function FollowUsSection() {
  return (
    <section className="pb-8 sm:pb-12 md:pb-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-28">
        {/* Top Divider */}
        <div className="w-full h-px bg-gray-200 mb-8 sm:mb-12"></div>
        
        <div className="text-center">
          {/* Get Inspired Text */}
          <p className="text-xs sm:text-sm text-[#87BD41] font-light mb-3 sm:mb-4">
            Get inspired
          </p>
          
          {/* Main Heading */}
          <h2 className="text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-light text-[#87BD41] mb-6 sm:mb-8 tracking-wide" style={{ fontFamily: 'Playfair Display, serif', letterSpacing: '0.02em' }}>
            Follow us on
          </h2>
          
          {/* Social Media Buttons */}
          <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 md:gap-6 mb-8 sm:mb-12">
            <a
              href="https://www.instagram.com/disposifyuk/"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3 border border-gray-300 rounded-full text-[#87BD41] font-light hover:border-[#87BD41] hover:bg-[#87BD41] hover:text-white transition-all duration-300 group text-sm sm:text-base"
            >
              Instagram
              <svg className="w-3.5 sm:w-4 h-3.5 sm:h-4 group-hover:rotate-45 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l4-16m2 16l4-16M6 12h16" />
              </svg>
            </a>
            
          
            
            <a
              href="https://www.facebook.com/profile.php?id=61579324053681"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3 border border-gray-300 rounded-full text-[#87BD41] font-light hover:border-[#87BD41] hover:bg-[#87BD41] hover:text-white transition-all duration-300 group text-sm sm:text-base"
            >
              Facebook
              <svg className="w-3.5 sm:w-4 h-3.5 sm:h-4 group-hover:rotate-45 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l4-16m2 16l4-16M6 12h16" />
              </svg>
            </a>

            <span className="text-2xl sm:text-3xl md:text-4xl font-light text-[#87BD41] mx-2 sm:mx-4">&</span>
            
            <a
              href="https://www.instagram.com/disposifyuk/"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3 border border-gray-300 rounded-full text-[#87BD41] font-light hover:border-[#87BD41] hover:bg-[#87BD41] hover:text-white transition-all duration-300 group text-sm sm:text-base"
            >
              Instagram
              <svg className="w-3.5 sm:w-4 h-3.5 sm:h-4 group-hover:rotate-45 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l4-16m2 16l4-16M6 12h16" />
              </svg>
            </a>
          </div>
          
          {/* Reviews Section */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-gray-600">
            <span className="text-xs sm:text-sm font-light">See our reviews on</span>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#87BD41]" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="font-light text-xs sm:text-sm">Trustpilot</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
