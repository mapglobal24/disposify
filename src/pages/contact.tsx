import Header from '../components/Header'
import Footer from '../components/Footer'
import Image from 'next/image'
import Link from 'next/link'
import FollowUsSection from '../components/FollowUsSection'
import SEO from '../components/SEO'
import { getOrganizationStructuredData, getLocalBusinessStructuredData } from '../utils/structuredData'
import { useState } from 'react'

export default function Contact() {
  const organizationData = getOrganizationStructuredData()
  const localBusinessData = getLocalBusinessStructuredData()
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [submitMessage, setSubmitMessage] = useState('')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')
    setSubmitMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setSubmitStatus('success')
        setSubmitMessage('Thank you! Your message has been sent successfully. We\'ll get back to you within 24 hours.')
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          company: '',
          subject: '',
          message: ''
        })
      } else {
        setSubmitStatus('error')
        setSubmitMessage(data.message || 'Failed to send message. Please try again.')
      }
    } catch (error) {
      setSubmitStatus('error')
      setSubmitMessage('Network error. Please check your connection and try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <SEO
        title="Contact Us - Disposify | Get in Touch for Packaging Solutions"
        description="Contact Disposify for all your disposable packaging needs. Get expert advice, request quotes, and find solutions for your business. Call +44 7801285053 or fill out our contact form."
        canonical="/contact"
        ogImage="/contactus/banner.jpg"
        ogType="website"
        keywords={[
          'contact disposify',
          'packaging supplier contact',
          'UK packaging company',
          'get quote packaging',
          'packaging consultation'
        ]}
        structuredData={[organizationData, localBusinessData]}
      />
      
      <Header />
      
      <main className="min-h-screen bg-white">
        {/* Hero Banner Section */}
        <section className="relative h-screen">
          <Image
            src="/contactus/banner.jpg"
            alt="Contact Disposify Banner"
            fill
            className="object-cover scale-x-[-1]"
            priority
          />
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
          <div className="absolute inset-0 flex items-center justify-start">
            <div className="text-left text-white max-w-4xl px-4 sm:px-8 ml-4 sm:ml-8">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light mb-4 tracking-wide">
                Get in Touch
              </h1>
              <p className="text-sm sm:text-base mb-6 max-w-4xl font-light leading-relaxed">
                Ready to transform your packaging solutions? Our team of experts is here to help you find the perfect disposable packaging products for your business.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-start">
                <a
                  href="tel:+447801285053"
                  className="px-8 sm:px-12 py-3 bg-[#87BD41] text-white rounded-full hover:bg-[#7AAD3A] transition-colors duration-200 text-center font-light text-sm"
                >
                  Call Now
                </a>
                <a
                  href="#contact-form"
                  className="px-6 py-3 border border-white text-white rounded-full hover:bg-white hover:text-gray-900 transition-colors duration-200 text-center font-light text-sm"
                >
                  Send Message
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Information Section */}
        <section className="py-8 sm:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  How Can We Help You?
                </h2>
                <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
                  Multiple ways to reach us and get the support you need
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#87BD41] rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                    <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">Call Us Directly</h3>
                  <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">
                    Speak with our packaging experts for immediate assistance
                  </p>
                  <a
                    href="tel:+447801285053"
                    className="text-[#87BD41] font-semibold hover:underline text-sm sm:text-base"
                  >
                    +44 7801285053
                  </a>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#87BD41] rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                    <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">Email Us</h3>
                  <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">
                    Send us detailed inquiries and get comprehensive responses
                  </p>
                  <a
                    href="mailto:info@disposify.com"
                    className="text-[#87BD41] font-semibold hover:underline text-sm sm:text-base"
                  >
                    mapglobal24@gmail.com
                  </a>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#87BD41] rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                    <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">Visit Our Office</h3>
                  <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">
                    Schedule a meeting to discuss your packaging needs in person
                  </p>
                  <p className="text-[#87BD41] font-semibold text-sm sm:text-base">
                    London, United Kingdom
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-8 sm:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-start">
                {/* Contact Form */}
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
                    Send Us a Message
                  </h2>
                  <p className="text-lg sm:text-xl text-gray-600 mb-6 sm:mb-8">
                    Fill out the form below and we&apos;ll get back to you within 24 hours
                  </p>
                  
                  <form id="contact-form" onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                    {/* Status Messages */}
                    {submitStatus === 'success' && (
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <div className="flex">
                          <div className="flex-shrink-0">
                            <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <div className="ml-3">
                            <p className="text-sm text-green-800">{submitMessage}</p>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {submitStatus === 'error' && (
                      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                        <div className="flex">
                          <div className="flex-shrink-0">
                            <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <div className="ml-3">
                            <p className="text-sm text-red-800">{submitMessage}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                          First Name *
                        </label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          required
                          className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#87BD41] focus:border-transparent transition-colors duration-200 text-sm sm:text-base"
                          placeholder="Enter your first name"
                        />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          required
                          className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#87BD41] focus:border-transparent transition-colors duration-200 text-sm sm:text-base"
                          placeholder="Enter your last name"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#87BD41] focus:border-transparent transition-colors duration-200 text-sm sm:text-base"
                        placeholder="Enter your email address"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#87BD41] focus:border-transparent transition-colors duration-200 text-sm sm:text-base"
                        placeholder="Enter your phone number"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#87BD41] focus:border-transparent transition-colors duration-200 text-sm sm:text-base"
                        placeholder="Enter your company name"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                        Subject *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#87BD41] focus:border-transparent transition-colors duration-200 text-sm sm:text-base"
                      >
                        <option value="">Select a subject</option>
                        <option value="quote">Request a Quote</option>
                        <option value="product-info">Product Information</option>
                        <option value="custom-packaging">Custom Packaging</option>
                        <option value="bulk-order">Bulk Order Inquiry</option>
                        <option value="support">Technical Support</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={4}
                        required
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#87BD41] focus:border-transparent transition-colors duration-200 resize-none text-sm sm:text-base"
                        placeholder="Tell us about your packaging needs..."
                      ></textarea>
                    </div>
                    
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-fit px-6 sm:px-8 py-3 bg-[#87BD41] text-white font-light text-sm rounded-full hover:bg-[#7AAD3A] transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Sending...
                        </>
                      ) : (
                        'Send Message'
                      )}
                    </button>
                  </form>
                </div>
                
                {/* Company Information with Image */}
                <div className="space-y-6 sm:space-y-8 mt-8 lg:mt-0">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
                      Why Choose Disposify?
                    </h2>
                    <div className="space-y-3 sm:space-y-4">
                      <div className="flex items-start space-x-3">
                        <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#87BD41] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <svg className="w-3 h-3 sm:w-4 sm:h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 text-sm sm:text-base">10+ Years Experience</h3>
                          <p className="text-gray-600 text-xs sm:text-sm">Trusted expertise in disposable packaging solutions</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#87BD41] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <svg className="w-3 h-3 sm:w-4 sm:h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 text-sm sm:text-base">500+ Product Varieties</h3>
                          <p className="text-gray-600 text-xs sm:text-sm">Comprehensive range for all packaging needs</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#87BD41] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <svg className="w-3 h-3 sm:w-4 sm:h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 text-sm sm:text-base">Custom Solutions</h3>
                          <p className="text-gray-600 text-xs sm:text-sm">Tailored packaging for your specific requirements</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#87BD41] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <svg className="w-3 h-3 sm:w-4 sm:h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 text-sm sm:text-base">Fast Response Time</h3>
                          <p className="text-gray-600 text-xs sm:text-sm">Quick replies within 24 hours</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="relative">
                    <Image
                      src="/contactus/contact1.jpg"
                      alt="Disposify Customer Service Team"
                      width={500}
                      height={300}
                      className="rounded-2xl shadow-xl w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Business Hours & Additional Info Section */}
        <section className="py-8 sm:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-start">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
                    Business Hours & Support
                  </h2>
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-3 border-b border-gray-200">
                      <span className="font-medium text-gray-900 text-sm sm:text-base mb-1 sm:mb-0">Monday - Friday</span>
                      <span className="text-gray-600 text-sm sm:text-base">9:00 AM - 6:00 PM GMT</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-3 border-b border-gray-200">
                      <span className="font-medium text-gray-900 text-sm sm:text-base mb-1 sm:mb-0">Saturday</span>
                      <span className="text-gray-600 text-sm sm:text-base">10:00 AM - 4:00 PM GMT</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-3 border-b border-gray-200">
                      <span className="font-medium text-gray-900 text-sm sm:text-base mb-1 sm:mb-0">Sunday</span>
                      <span className="text-gray-600 text-sm sm:text-base">Closed</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-3 border-b border-gray-200">
                      <span className="font-medium text-gray-900 text-sm sm:text-base mb-1 sm:mb-0">Emergency Support</span>
                      <span className="text-[#87BD41] font-semibold text-sm sm:text-base">24/7 Available</span>
                    </div>
                  </div>
                  
                  <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-gray-50 rounded-2xl">
                    <h3 className="font-semibold text-gray-900 mb-2 sm:mb-3 text-sm sm:text-base">Need Immediate Assistance?</h3>
                    <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4">
                      For urgent inquiries outside business hours, our emergency support team is available 24/7 to handle critical packaging needs.
                    </p>
                    <a
                      href="tel:+447801285053"
                      className="inline-flex items-center text-[#87BD41] font-semibold hover:underline text-sm sm:text-base"
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      Call Emergency Support
                    </a>
                  </div>
                </div>
                
                <div className="relative mt-8 lg:mt-0">
                  <Image
                    src="/contactus/contact2.jpg"
                    alt="Disposify Office and Facilities"
                    width={500}
                    height={400}
                    className="rounded-2xl shadow-xl w-full"
                  />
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
                Ready to Get Started?
              </h2>
              <p className="text-lg sm:text-xl text-white mb-6 sm:mb-8 opacity-90">
                Let&apos;s discuss how we can help transform your packaging solutions
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <a
                  href="tel:+447801285053"
                  className="w-full sm:w-auto px-8 sm:px-12 py-3 bg-white text-[#87BD41] font-light text-sm rounded-full hover:bg-gray-100 transition-colors duration-200"
                >
                  Call Now
                </a>
                <Link
                  href="/products/all-products"
                  className="w-full sm:w-auto px-6 sm:px-8 py-3 border-2 border-white text-white font-light text-sm rounded-full hover:bg-white hover:text-[#87BD41] transition-colors duration-200"
                >
                  Explore Products
                </Link>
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
