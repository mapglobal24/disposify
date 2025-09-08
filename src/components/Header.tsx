import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(false)
  const [hoverTimeout, setHoverTimeout] = useState<NodeJS.Timeout | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const productCategories = [
    {
      category: 'Paper Cups',
      items: [
        { name: 'Paper Fan', href: '/products/paper-fan' },
        { name: 'Single Wall Paper Cup', href: '/products/single-wall-paper-cup' },
        { name: 'Double Wall Paper Cup', href: '/products/double-wall-paper-cup' },
      ]
    },
    {
      category: 'Food Containers',
      items: [
        { name: 'Popcorn Bucket Series, Soup Bucket & Fries Cup', href: '/products/food-containers' },
        { name: 'Ice Cream Cup & Bowl', href: '/products/ice-cream-cup-bowl' },
        { name: 'Paper Bowl', href: '/products/paper-bowl' },
        { name: 'Degradable Food Container', href: '/products/degradable-food-container' },
      ]
    },
    {
      category: 'Plastic Products',
      items: [
        { name: 'Blister Cup', href: '/products/blister-cup' },
        { name: 'Plastic Injection Cup', href: '/products/plastic-injection-cup' },
        { name: 'Plastic Lunch Box', href: '/products/plastic-lunch-box' },
      ]
    },
    {
      category: 'Accessories & Bags',
      items: [
        { name: 'Paper Bag', href: '/products/paper-bag' },
        { name: 'Cup Lids', href: '/products/cup-lids' },
        { name: 'Other Accessories', href: '/products/other-accessories' },
      ]
    }
  ]

  const mainNavItems = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: '/products/all-products' },
    { name: 'Custom Branding', href: '/custom-branding' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact Us', href: '/contact' },
  ]

  const handleMouseEnter = () => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout)
      setHoverTimeout(null)
    }
    setActiveDropdown(true)
  }

  const handleMouseLeave = () => {
    const timeout = setTimeout(() => {
      setActiveDropdown(false)
    }, 150) // Small delay to prevent flickering
    setHoverTimeout(timeout)
  }

  useEffect(() => {
    return () => {
      if (hoverTimeout) {
        clearTimeout(hoverTimeout)
      }
    }
  }, [hoverTimeout])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white lg:shadow-none shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-28 lg:py-0">
        <div className="flex items-center justify-between h-16 sm:h-18 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 sm:space-x-3">
            <div className="relative overflow-hidden">
              <Image
                src="/mobileview.PNG"
                alt="Disposify Logo"
                width={200}
                height={200}
                className="object-contain hidden lg:block w-50 h-50"
                loading="eager"
                priority={true}
                quality={90}
                placeholder="blur"
                blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="
              />
              <Image
                src="/mobileview.PNG"
                alt="Disposify Logo"
                width={160}
                height={160}
                className="object-contain lg:hidden w-40 h-40"
                loading="eager"
                priority={true}
                quality={90}
                placeholder="blur"
                blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-4 font-['Inter']">
            {/* Home */}
            <Link
              href="/"
              className="px-6 py-3 text-gray-700 hover:text-[#87BD41] transition-colors duration-200 text-sm font-thin"
            >
              Home
            </Link>

            {/* Products Dropdown */}
            <div 
              className="relative" 
              ref={dropdownRef}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className="px-6 py-3 text-gray-700 flex items-center space-x-1 hover:text-[#87BD41] transition-colors duration-200 text-sm font-thin"
              >
                <span>Categories</span>
                <svg
                  className={`w-4 h-4 transition-transform duration-300 ${
                    activeDropdown ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown Content */}
              <div 
                className={`fixed top-20 left-0 right-0 bg-white p-8 w-screen shadow-lg font-['Inter'] transition-all duration-500 ease-in-out ${
                  activeDropdown 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 -translate-y-4 pointer-events-none'
                }`}
              >
                <div className="px-8 lg:px-12">
                  <div className="grid grid-cols-4 gap-12 max-w-7xl mx-auto">
                    {productCategories.map((category, categoryIndex) => (
                      <div 
                        key={category.category} 
                        className="flex flex-col font-['Inter']"
                        style={{
                          animationDelay: `${categoryIndex * 100}ms`,
                          animation: activeDropdown ? 'slideInFromTop 0.6s ease-out forwards' : 'none'
                        }}
                      >
                        <h3 className="font-medium text-gray-800 mb-4 text-sm uppercase tracking-wide border-b border-gray-200 pb-2 font-['Inter']">
                          {category.category}
                        </h3>
                        <div className="space-y-3">
                          {category.items.map((item, itemIndex) => (
                            <Link
                              key={item.name}
                              href={item.href}
                              className="block text-gray-700 text-sm hover:text-[#87BD41] hover:bg-gray-50 transition-all duration-200 py-2 rounded-md font-thin font-['Inter']"
                              style={{
                                animationDelay: `${(categoryIndex * 100) + (itemIndex * 50)}ms`,
                                animation: activeDropdown ? 'slideInFromTop 0.6s ease-out forwards' : 'none'
                              }}
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Other Nav Items */}
            {mainNavItems.slice(1).map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="px-6 py-3 text-gray-700 hover:text-[#87BD41] transition-colors duration-200 text-sm font-thin"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              href="/contact#contact-form"
              className="px-6 py-3 bg-[#87BD41] text-white rounded-full hover:bg-[#7AAD3A] transition-colors duration-200 text-sm font-thin text-sm"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 sm:p-3 text-gray-700 hover:text-[#87BD41] transition-colors duration-200 relative z-50"
            aria-label="Toggle mobile menu"
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'}`}></span>
              <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-1' : 'translate-y-1'}`}></span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      <div 
        className={`fixed inset-0 bg-black bg-opacity-50 transition-opacity duration-300 lg:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Mobile Navigation Menu */}
      <div 
        className={`fixed inset-0 z-40 lg:hidden transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Apple Glassmorphism Background */}
        <div className="absolute inset-0 bg-white/30 backdrop-blur-2xl border-r border-white/20"></div>
        
        {/* Content */}
        <div className="relative flex flex-col h-full pt-16 pb-4 px-4 overflow-y-auto">
          {/* Main Nav Items */}
          <div className="space-y-1 mb-6">
            {mainNavItems.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2.5 text-gray-900 text-base font-medium hover:bg-white/60 hover:text-gray-900 hover:backdrop-blur-md rounded-2xl transition-all duration-300 transform hover:scale-105"
                style={{
                  animationDelay: `${index * 100}ms`,
                  animation: isOpen ? 'slideInFromRight 0.5s ease-out forwards' : 'none'
                }}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Products for Mobile */}
          <div className="space-y-2 mb-6">
            <div className="px-3 py-1.5 text-gray-800 font-semibold text-sm uppercase tracking-wide border-b border-white/30">
              Product Categories
            </div>
            {productCategories.map((category, categoryIndex) => (
              <div key={category.category} className="space-y-1">
                <div className="px-3 py-1 text-gray-700 text-xs uppercase tracking-wide font-medium">
                  {category.category}
                </div>
                <div className="space-y-0.5">
                  {category.items.map((item, itemIndex) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-1.5 text-gray-800 rounded-2xl text-sm hover:bg-white/60 hover:text-gray-900 hover:backdrop-blur-md hover:text-[#87BD41] transition-all duration-300 transform hover:translate-x-2"
                      style={{
                        animationDelay: `${(categoryIndex * 100) + (itemIndex * 50)}ms`,
                        animation: isOpen ? 'slideInFromRight 0.5s ease-out forwards' : 'none'
                      }}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Mobile CTA */}
          <div className="mt-auto">
            <Link
              href="/contact#contact-form"
              onClick={() => setIsOpen(false)}
              className="block w-full px-4 py-3 bg-[#87BD41]/90 backdrop-blur-md text-white font-medium rounded-2xl text-center hover:bg-[#87BD41] hover:text-white transition-all duration-300 text-base transform hover:scale-105 shadow-lg"
              style={{
                animationDelay: '600ms',
                animation: isOpen ? 'slideInFromBottom 0.5s ease-out forwards' : 'none'
              }}
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideInFromTop {
          0% {
            opacity: 0;
            transform: translateY(-20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInFromRight {
          0% {
            opacity: 0;
            transform: translateX(30px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInFromBottom {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </header>
  )
}
