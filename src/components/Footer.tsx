import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
         <footer className="bg-white text-gray-800">
       <div className="w-full h-1 bg-[#7AAD3A]"></div>
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-28 pt-12 sm:pt-14 md:pt-16 pb-6 sm:pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 md:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2 text-center md:text-left">
            <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-3 sm:space-y-0 sm:space-x-3 mb-4 sm:mb-6">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 overflow-hidden">
                <Image
                  src="/logo1.png"
                  alt="Disposify Logo"
                  fill
                  className="object-contain"
                  loading="lazy"
                  sizes="(max-width: 640px) 80px, 96px"
                  quality={80}
                  placeholder="blur"
                  blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="
                />
              </div>
            </div>
                         <p className="text-black text-xs sm:text-sm leading-relaxed max-w-md mx-auto md:mx-0 mb-4 sm:mb-6 font-light">
               UK&apos;s trusted eco-friendly packaging supplier. We deliver premium, sustainable food packaging solutions for cafés, restaurants, and catering businesses.
             </p>
             <div className="flex justify-center md:justify-start space-x-4">
               <div className="w-2 sm:w-3 h-2 sm:h-3 bg-[#87BD41] rounded-full"></div>
               <span className="text-xs text-black font-light">100% Eco-Friendly</span>
             </div>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <h4 className="text-base sm:text-lg font-light text-gray-800 mb-4 sm:mb-6">Quick Links</h4>
            <ul className="flex flex-wrap justify-center md:justify-start gap-2 sm:gap-3 md:flex-col md:space-y-2 md:space-y-3">
                             <li><Link href="/" className="text-black hover:text-[#87BD41] transition-colors duration-200 text-xs sm:text-sm font-light">Home</Link></li>
               <li><Link href="/about" className="text-black hover:text-[#87BD41] transition-colors duration-200 text-xs sm:text-sm font-light">About Us</Link></li>
               <li><Link href="/products" className="text-black hover:text-[#87BD41] transition-colors duration-200 text-xs sm:text-sm font-light">Products</Link></li>
               <li><Link href="/custom-branding" className="text-black hover:text-[#87BD41] transition-colors duration-200 text-xs sm:text-sm font-light">Custom Branding</Link></li>
               <li><Link href="/contact" className="text-black hover:text-[#87BD41] transition-colors duration-200 text-xs sm:text-sm font-light">Contact</Link></li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="text-center md:text-left">
            <h4 className="text-base sm:text-lg font-light text-gray-800 mb-4 sm:mb-6">Products</h4>
            <ul className="flex flex-wrap justify-center md:justify-start gap-2 sm:gap-3 md:flex-col md:space-y-2 md:space-y-3">
                             <li><Link href="/products/paper-cups" className="text-black hover:text-[#87BD41] transition-colors duration-200 text-xs sm:text-sm font-light">Paper Cups</Link></li>
               <li><Link href="/products/paper-bowls" className="text-black hover:text-[#87BD41] transition-colors duration-200 text-xs sm:text-sm font-light">Paper Bowls</Link></li>
               <li><Link href="/products/popcorn-buckets" className="text-black hover:text-[#87BD41] transition-colors duration-200 text-xs sm:text-sm font-light">Popcorn Buckets</Link></li>
               <li><Link href="/products/ice-cream-cups" className="text-black hover:text-[#87BD41] transition-colors duration-200 text-xs sm:text-sm font-light">Ice Cream Cups</Link></li>
               <li><Link href="/products/kraft-paper-bags" className="text-black hover:text-[#87BD41] transition-colors duration-200 text-xs sm:text-sm font-light">Kraft Paper Bags</Link></li>
            </ul>
          </div>
        </div>

        {/* Contact & Social */}
        <div className="border-t border-gray-800 mt-8 sm:mt-10 md:mt-12 pt-6 sm:pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="text-center md:text-left">
              <h4 className="text-base sm:text-lg font-light text-gray-800 mb-3 sm:mb-4">Get in Touch</h4>
              <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-black font-light">
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <svg className="w-3 sm:w-4 h-3 sm:h-4 text-[#87BD41] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  <span>mapglobal24@gmail.com</span>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <svg className="w-3 sm:w-4 h-3 sm:h-4 text-[#87BD41] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  <span>+44 7801285053</span>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <svg className="w-3 sm:w-4 h-3 sm:h-4 text-[#87BD41] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <span>London, United Kingdom</span>
                </div>
              </div>
            </div>
            <div className="text-center md:text-right">
              <Link
                href="/contact#contact-form"
                className="inline-block px-4 sm:px-6 py-2.5 sm:py-3 bg-[#87BD41] text-white font-light rounded-full hover:bg-[#7AAD3A] transition-all duration-200 text-xs sm:text-sm"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center">
                                        <p className="text-black text-xs font-light">
             &copy; 2025 Disposify. All rights reserved. | Sustainable packaging solutions for a greener future.
           </p>
           <p className="text-black text-md font-light mt-2">
             Developed by <a href="https://www.tenbytes.co.uk/" target="_blank" rel="noopener noreferrer" className="text-[#87BD41] hover:text-black transition-colors duration-200 font-semibold">TenBytes</a>
           </p>
        </div>
      </div>
    </footer>
  )
}
