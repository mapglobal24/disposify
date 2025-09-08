import Image from 'next/image'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import FollowUsSection from '../../components/FollowUsSection'
import SEO from '../../components/SEO'
import { getOrganizationStructuredData, getWebsiteStructuredData } from '../../utils/structuredData'

export default function AllProductsPage() {
  const organizationData = getOrganizationStructuredData()
  const websiteData = getWebsiteStructuredData()

  const productCategories = [
    {
      title: 'Single Wall Paper Cup',
      description: 'High-quality single wall paper cups perfect for hot and cold beverages. Available in various sizes with customizable designs.',
      image: '/allproducts/SingleWallPaperCup.jpg',
      link: '/products/single-wall-paper-cup',
      features: ['Hot & Cold Beverages', 'Multiple Sizes', 'Customizable Designs', 'Eco-friendly']
    },
    {
      title: 'Double Wall Paper Cup',
      description: 'Premium double wall paper cups with enhanced insulation for hot beverages. Perfect for coffee shops and restaurants.',
      image: '/allproducts/DoubleWallPaperCup.jpg',
      link: '/products/double-wall-paper-cup',
      features: ['Enhanced Insulation', 'Hot Beverages', 'Premium Quality', 'Restaurant Grade']
    },
    {
      title: 'Food Containers',
      description: 'Versatile food containers including popcorn buckets, soup buckets, and fries cups. Perfect for cinemas, restaurants, and events.',
      image: '/allproducts/FoodContainers.jpg',
      link: '/products/food-containers',
      features: ['Popcorn Buckets', 'Soup Buckets', 'Fries Cups', 'Event Ready']
    },
    {
      title: 'Ice Cream Cup & Bowl',
      description: 'Specialized ice cream cups and bowls designed for frozen desserts. Available in various sizes and styles.',
      image: '/allproducts/IceCreamCupBowl.jpg',
      link: '/products/ice-cream-cup-bowl',
      features: ['Frozen Desserts', 'Multiple Styles', 'Various Sizes', 'Durable Design']
    },
    {
      title: 'Paper Bowl',
      description: 'High-quality paper bowls perfect for soups, salads, and other food items. Eco-friendly and disposable.',
      image: '/allproducts/PaperBowl.jpg',
      link: '/products/paper-bowl',
      features: ['Soups & Salads', 'Eco-friendly', 'Disposable', 'Food Safe']
    },
    {
      title: 'Degradable Food Container',
      description: 'Environmentally friendly degradable food containers made from sustainable materials. Perfect for eco-conscious businesses.',
      image: '/allproducts/DegradableFoodContainer.jpg',
      link: '/products/degradable-food-container',
      features: ['Eco-friendly', 'Sustainable', 'Biodegradable', 'Green Packaging']
    },
    {
      title: 'Blister Cup',
      description: 'Specialized blister cups designed for specific applications. High-quality construction for reliable performance.',
      image: '/allproducts/BlisterCup.jpg',
      link: '/products/blister-cup',
      features: ['Specialized Design', 'High Quality', 'Reliable Performance', 'Custom Applications']
    },
    {
      title: 'Plastic Injection Cup',
      description: 'Durable plastic injection cups perfect for various beverage and food applications. Long-lasting and reusable.',
      image: '/allproducts/PlasticInjectionCup.jpg',
      link: '/products/plastic-injection-cup',
      features: ['Durable', 'Reusable', 'Long-lasting', 'Versatile']
    },
    {
      title: 'Plastic Lunch Box',
      description: 'Practical plastic lunch boxes and round bowls perfect for food storage and transportation. Available in various sizes.',
      image: '/allproducts/PlasticLunchBox.jpg',
      link: '/products/plastic-lunch-box',
      features: ['Food Storage', 'Transportation', 'Various Sizes', 'Practical Design']
    },
    {
      title: 'Cup Lids',
      description: 'Comprehensive range of cup lids including One Srescent Series, Switch Covers, PS/PET Covers, and Paper Covers.',
      image: '/allproducts/CupLids.jpg',
      link: '/products/cup-lids',
      features: ['Multiple Series', 'Various Sizes', 'Secure Fit', 'Complete Coverage']
    },
    {
      title: 'Other Accessories',
      description: 'Complete range of disposable accessories including straws, cup holders, utensils, tissue paper, and specialized holders.',
      image: '/allproducts/OtherAccessories.jpg',
      link: '/products/other-accessories',
      features: ['Straws', 'Cup Holders', 'Utensils', 'Tissue Paper']
    },
    {
      title: 'Paper Fan',
      description: 'High-quality paper fans perfect for various applications. Customizable designs and sizes available.',
      image: '/allproducts/PaperFan.jpg',
      link: '/products/paper-fan',
      features: ['Customizable', 'Various Sizes', 'High Quality', 'Versatile Use']
    }
  ]

  const features = [
    'Premium quality materials for all products',
    'Customizable designs and branding options',
    'Eco-friendly and sustainable solutions',
    'Wide range of sizes and specifications',
    'Food-safe and FDA compliant materials',
    'Cost-effective disposable solutions',
    'Fast production and delivery',
    'Professional customer support'
  ]

  return (
    <>
      <SEO
        title="All Products - Disposify | Complete Range of Disposable Products"
        description="Explore our complete range of disposable products including paper cups, food containers, accessories, and more. High-quality, customizable solutions for all your packaging needs."
        canonical="/products/all-products"
        ogImage="/allproducts/banner.jpg"
        ogType="website"
        keywords={[
          'disposable products',
          'paper cups',
          'food containers',
          'accessories',
          'packaging solutions',
          'eco-friendly products',
          'customizable products'
        ]}
        structuredData={[organizationData, websiteData]}
      />

      <Header />
      
      <div className="min-h-screen bg-white">
        {/* Banner Section */}
                 <div className="relative h-screen">
                     <Image
             src="/allproducts/banner.jpg"
             alt="All Products Banner"
             fill
             className="object-cover scale-x-[-1]"
             priority
           />
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
                     <div className="absolute inset-0 flex items-center justify-start">
             <div className="text-left text-white max-w-4xl px-8 ml-8">
               <h1 className="text-4xl lg:text-5xl font-light mb-4 tracking-wide">
                 All Products
               </h1>
               <p className="text-base mb-6 max-w-4xl font-light leading-relaxed">
                 From premium paper cups and food containers to eco-friendly degradable solutions and essential accessories. Our comprehensive collection includes single and double wall paper cups, specialized ice cream cups, durable plastic lunch boxes, comprehensive cup lid systems, and complete range of disposable accessories. Perfect for restaurants, cafes, cinemas, events, and all food service industries.
               </p>
               <div className="flex flex-col sm:flex-row gap-3 justify-start">
                <Link
                  href="/contact"
                  className="px-8 py-3 bg-[#87BD41] text-white rounded-full hover:bg-[#7AAD3A] transition-colors duration-200 text-center font-light text-sm"
                >
                  Get Quote
                </Link>
                <Link
                  href="#product-categories"
                  className="px-6 py-3 border border-white text-white rounded-full hover:bg-white hover:text-gray-900 transition-colors duration-200 text-center font-light text-sm"
                >
                  View Products
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Product Categories Section */}
        <div id="product-categories" className="py-20 bg-white">
          <div className="container mx-auto px-8 lg:px-28">
            <div className="text-center mb-16">
                             <h2 className="text-3xl lg:text-4xl font-light text-gray-900 mb-6 tracking-wide">
                 Product Categories
               </h2>
               <p className="text-base text-gray-600 max-w-3xl mx-auto font-light">
                 Explore our complete range of products organized by category.
               </p>
            </div>
            
                         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {productCategories.map((category, index) => (
                 <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
                   <div className="relative">
                     <Image
                       src={category.image}
                       alt={category.title}
                       width={300}
                       height={300}
                       className="w-full h-80 object-cover"
                     />
                   </div>
                   
                   <div className="p-6 flex flex-col flex-grow">
                     <h3 className="text-lg font-light text-gray-900 mb-2 tracking-wide">{category.title}</h3>
                     <p className="text-gray-600 text-sm mb-4 font-light leading-relaxed">{category.description}</p>
                     
                     <div className="mb-6 flex-grow">
                       <div className="flex flex-wrap gap-2">
                         {category.features.map((feature, featureIndex) => (
                           <span 
                             key={featureIndex}
                             className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full"
                           >
                             {feature}
                           </span>
                         ))}
                       </div>
                     </div>
                     
                     <Link
                       href={category.link}
                       className="inline-block w-full text-center px-6 py-3 bg-[#87BD41] text-white rounded-lg hover:bg-[#7AAD3A] transition-colors duration-200 font-light text-sm mt-auto"
                     >
                       View Details
                     </Link>
                   </div>
                 </div>
               ))}
             </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="pb-10 pt-10 bg-white">
          <div className="container mx-auto px-8 lg:px-28">
            <div className="text-center mb-16">
                             <h2 className="text-3xl lg:text-4xl font-light text-gray-900 mb-6 tracking-wide">
                 Why Choose Our Products?
               </h2>
               <p className="text-base text-gray-600 max-w-3xl mx-auto font-light">
                 Our products combine quality, innovation, and sustainability.
               </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="text-center p-6 rounded-xl bg-white hover:bg-green-50 transition-colors duration-300"
                >
                  <div className="w-16 h-16 bg-[#87BD41] rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-gray-700 font-medium">{feature}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Industries Section */}
        <div className="pb-20 pt-10 bg-white">
          <div className="container mx-auto px-8 lg:px-28">
            <div className="text-center mb-16">
                             <h2 className="text-3xl lg:text-4xl font-light text-gray-900 mb-6 tracking-wide">
                 Industries We Serve
               </h2>
               <p className="text-base text-gray-600 max-w-3xl mx-auto font-light">
                 Our products are designed to meet the needs of various industries.
               </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center p-6 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
                <div className="w-16 h-16 bg-[#87BD41] rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 5.477 5.754 5 7.5 5s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                                 <h3 className="text-lg font-light text-gray-900 mb-2 tracking-wide">Food Service</h3>
                 <p className="text-gray-600 text-sm font-light">
                   Restaurants, cafes, food trucks, and catering services
                 </p>
              </div>
              
              <div className="text-center p-6 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
                <div className="w-16 h-16 bg-[#87BD41] rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                                 <h3 className="text-lg font-light text-gray-900 mb-2 tracking-wide">Entertainment</h3>
                 <p className="text-gray-600 text-sm font-light">
                   Cinemas, theaters, stadiums, and event venues
                 </p>
              </div>
              
              <div className="text-center p-6 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
                <div className="w-16 h-16 bg-[#87BD41] rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                </div>
                                 <h3 className="text-lg font-light text-gray-900 mb-2 tracking-wide">Events & Catering</h3>
                 <p className="text-gray-600 text-sm font-light">
                   Corporate events, weddings, parties, and outdoor catering
                 </p>
              </div>
              
              <div className="text-center p-6 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
                <div className="w-16 h-16 bg-[#87BD41] rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                                 <h3 className="text-lg font-light text-gray-900 mb-2 tracking-wide">Retail & Convenience</h3>
                 <p className="text-gray-600 text-sm font-light">
                   Convenience stores, supermarkets, and retail outlets
                 </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="py-20 bg-[#87BD41]">
          <div className="container mx-auto px-8 lg:px-28 text-center">
            <h2 className="text-3xl lg:text-4xl font-light text-white mb-6 tracking-wide">
               Ready to Get Started?
             </h2>
             <p className="text-base text-green-100 mb-8 max-w-3xl mx-auto font-light">
               Contact us today to discuss your product requirements and get custom quotes.
             </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-3 bg-white text-[#87BD41] rounded-full hover:bg-gray-100 transition-colors duration-200 font-light text-sm"
              >
                Contact Us
              </Link>
              <a
                  href="tel:+447801285053"
                  className="px-8 py-3 border-2 border-white text-white font-light text-sm rounded-full hover:bg-white hover:text-[#87BD41] transition-colors duration-200"
                >
                  Get in Touch
                </a>
            </div>
          </div>
        </div>

        {/* Social Media Section */}
        <FollowUsSection />
      </div>
      
      <Footer />
    </>
  )
}
