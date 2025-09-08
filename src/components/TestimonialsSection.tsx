import { useState, useRef } from 'react'

export default function TestimonialsSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const sliderRef = useRef<HTMLDivElement>(null)

  const testimonials = [
    {
      id: 1,
      name: "Sarah Mitchell",
      role: "Owner, The Green Café",
      company: "Manchester",
      text: "Disposify has transformed our packaging game. The eco-friendly options are not only sustainable but look premium. Our customers love the branded cups!",
      rating: 5,
      avatar: "SM"
    },
    {
      id: 2,
      name: "James Thompson",
      role: "Manager, Urban Bites",
      company: "London",
      text: "Excellent quality and fast delivery. The custom branding service is outstanding - our logo looks perfect on every item. Highly recommended!",
      rating: 5,
      avatar: "JT"
    },
    {
      id: 3,
      name: "Emma Davies",
      role: "Director, Fresh & Co",
      company: "Birmingham",
      text: "We've been using Disposify for over a year now. Their wholesale pricing is unbeatable, and the customer service is exceptional.",
      rating: 5,
      avatar: "ED"
    },
    {
      id: 4,
      name: "Michael Chen",
      role: "Owner, Taste of Asia",
      company: "Leeds",
      text: "The range of products is impressive. From paper cups to lunch boxes, everything we need in one place. Great for Asian cuisine packaging.",
      rating: 5,
      avatar: "MC"
    },
    {
      id: 5,
      name: "Lisa Chen",
      role: "Owner, Brew & Bean",
      company: "London",
      text: "The single wall paper cups are excellent quality. We use them for our coffee shop and they handle hot beverages perfectly without any leakage issues.",
      rating: 5,
      avatar: "LC"
    },
    {
      id: 6,
      name: "Robert King",
      role: "Director, Elite Catering",
      company: "Manchester",
      text: "We've been using these cups for our catering events for over 6 months now. Great value for money and reliable quality every time.",
      rating: 5,
      avatar: "RK"
    },
    {
      id: 7,
      name: "Amanda Wilson",
      role: "Facilities Manager",
      company: "Birmingham",
      text: "Perfect cups for our office vending machine. Staff love the quality and we appreciate the bulk pricing. Fast delivery and excellent customer service too!",
      rating: 5,
      avatar: "AW"
    }
  ]

  const scrollToSlide = (index: number) => {
    if (sliderRef.current) {
      const slideWidth = sliderRef.current.scrollWidth / testimonials.length
      sliderRef.current.scrollTo({
        left: slideWidth * index,
        behavior: 'smooth'
      })
      setCurrentSlide(index)
    }
  }

  const nextSlide = () => {
    const next = (currentSlide + 1) % testimonials.length
    scrollToSlide(next)
  }

  const prevSlide = () => {
    const prev = currentSlide === 0 ? testimonials.length - 1 : currentSlide - 1
    scrollToSlide(prev)
  }

  return (
    <section className="py-6 sm:py-8 md:py-12 bg-white">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-28">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light text-gray-800 leading-tight mb-2">
            <span className="font-light">Testimonials</span>
          </h2>
          <h3 className="text-xl sm:text-2xl lg:text-3xl font-light text-gray-700 leading-tight mb-3">
            <span className="font-light text-[#87BD41]">Trusted</span> by UK Businesses
          </h3>
          <p className="text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto font-light">
            See what our clients say about our eco-friendly packaging solutions
          </p>
        </div>

        {/* Horizontal Slider Container */}
        <div className="relative group">
          {/* Navigation Arrows - Redesigned */}
          <div className="flex justify-between items-center mb-4">
            <button 
              onClick={prevSlide}
              className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1 text-[#87BD41] hover:text-[#87BD41]/80 transition-colors duration-300 group/btn"
            >
              <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white rounded-full shadow-sm border border-gray-200 flex items-center justify-center group-hover/btn:shadow-md group-hover/btn:border-[#87BD41]/30 transition-all duration-300">
                <svg className="w-2.5 sm:w-3 h-2.5 sm:h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </div>
              <span className="text-xs font-medium hidden sm:block">Previous</span>
            </button>
            
            <button 
              onClick={nextSlide}
              className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1 text-[#87BD41] hover:text-[#87BD41]/80 transition-colors duration-300 group/btn"
            >
              <span className="text-xs font-medium hidden sm:block">Next</span>
              <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white rounded-full shadow-sm border border-gray-200 flex items-center justify-center group-hover/btn:shadow-md group-hover/btn:border-[#87BD41]/30 transition-all duration-300">
                <svg className="w-2.5 sm:w-3 h-2.5 sm:h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          </div>

          {/* Slider */}
          <div 
            ref={sliderRef}
            className="flex gap-3 sm:gap-4 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="flex-shrink-0 w-full max-w-xs sm:max-w-sm">
                <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:border-[#87BD41]/20 transition-all duration-500 h-full relative">
                  {/* Quote Icon */}
                  <div className="absolute top-3 sm:top-4 right-3 sm:right-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                    <svg className="w-6 sm:w-8 h-6 sm:h-8 text-[#87BD41]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                    </svg>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 mb-3 sm:mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-3 sm:w-4 h-3 sm:h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <span className="text-xs text-gray-400 ml-2">Verified Customer</span>
                  </div>

                  {/* Testimonial Text */}
                  <blockquote className="text-sm sm:text-base text-gray-700 font-light leading-relaxed mb-4 sm:mb-6 relative z-10">
                    {testimonial.text}
                  </blockquote>

                  {/* Client Info with Avatar */}
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#87BD41] to-[#87BD41]/80 rounded-full flex items-center justify-center text-white font-semibold text-xs">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <h4 className="text-sm sm:text-base font-medium text-gray-900 mb-1">{testimonial.name}</h4>
                      <p className="text-xs text-gray-600 font-light">{testimonial.role}</p>
                      <p className="text-[#87BD41] font-medium text-xs">{testimonial.company}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-1.5 sm:gap-2 mt-4 sm:mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToSlide(index)}
                className={`transition-all duration-300 ${
                  index === currentSlide
                    ? 'w-5 sm:w-6 h-1.5 sm:h-2 bg-gradient-to-r from-[#87BD41] to-[#87BD41]/80 rounded-full'
                    : 'w-1.5 sm:w-2 h-1.5 sm:h-2 bg-gray-300 hover:bg-gray-400 rounded-full hover:scale-110'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-8 sm:mt-12 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 sm:gap-6 text-gray-400">
            <div className="flex items-center gap-2">
              <svg className="w-3 sm:w-4 h-3 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-xs font-medium">100% UK Based</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-3 sm:w-4 h-3 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-xs font-medium">Eco-Friendly</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-3 sm:w-4 h-3 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-xs font-medium">Fast Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
