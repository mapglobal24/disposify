import { useEffect } from 'react'

export default function PerformanceOptimizer() {
  useEffect(() => {
    // Performance monitoring and optimization
    const optimizePerformance = () => {
      // Intersection Observer for lazy loading
      if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target as HTMLImageElement
              if (img.dataset.src) {
                img.src = img.dataset.src
                img.classList.remove('lazy')
                imageObserver.unobserve(img)
              }
            }
          })
        })

        // Observe all lazy images
        document.querySelectorAll('img[data-src]').forEach((img) => {
          imageObserver.observe(img)
        })
      }

      // Service Worker registration for PWA
      if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
          navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
              console.log('SW registered: ', registration)
            })
            .catch((registrationError) => {
              console.log('SW registration failed: ', registrationError)
            })
        })
      }

      // Resource hints optimization
      const addResourceHints = () => {
        // Preload critical resources
        const criticalResources = [
          '/homepage/hs.jpg',
          '/logo.png',
          '/homepage/1.jpg',
          '/homepage/2.jpg'
        ]

        criticalResources.forEach((resource) => {
          const link = document.createElement('link')
          link.rel = 'preload'
          link.href = resource
          link.as = 'image'
          document.head.appendChild(link)
        })

        // Prefetch non-critical resources
        const nonCriticalResources = [
          '/homepage/3.jpg',
          '/homepage/4.jpg',
          '/aboutus/banner.jpg',
          '/contactus/banner.jpg'
        ]

        nonCriticalResources.forEach((resource) => {
          const link = document.createElement('link')
          link.rel = 'prefetch'
          link.href = resource
          document.head.appendChild(link)
        })
      }

      // Font optimization
      const optimizeFonts = () => {
        // Font display swap for better performance
        const fontLinks = document.querySelectorAll('link[href*="fonts.googleapis.com"]')
        fontLinks.forEach((link) => {
          const href = link.getAttribute('href')
          if (href && !href.includes('&display=swap')) {
            link.setAttribute('href', href + '&display=swap')
          }
        })

        // Preload critical fonts
        const criticalFonts = [
          'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&display=swap'
        ]

        criticalFonts.forEach((font) => {
          const link = document.createElement('link')
          link.rel = 'preload'
          link.href = font
          link.as = 'style'
          link.onload = () => {
            const styleLink = document.createElement('link')
            styleLink.rel = 'stylesheet'
            styleLink.href = font
            document.head.appendChild(styleLink)
          }
          document.head.appendChild(link)
        })
      }

      // Image optimization
      const optimizeImages = () => {
        // Add loading="lazy" to non-critical images
        const images = document.querySelectorAll('img:not([loading])')
        images.forEach((img, index) => {
          if (index > 2) { // Skip first 3 images (above the fold)
            img.setAttribute('loading', 'lazy')
          }
        })

        // Add decoding="async" for better performance
        images.forEach((img) => {
          img.setAttribute('decoding', 'async')
        })

        // Responsive images with srcset
        const heroImages = document.querySelectorAll('.hero-section img')
        heroImages.forEach((img) => {
          const src = img.getAttribute('src')
          if (src) {
            img.setAttribute('srcset', `${src} 1x, ${src.replace('.jpg', '@2x.jpg')} 2x`)
            img.setAttribute('sizes', '(max-width: 768px) 100vw, 50vw')
          }
        })
      }

      // Execute optimizations
      addResourceHints()
      optimizeFonts()
      optimizeImages()

      // Performance monitoring
      if ('performance' in window) {
        // Core Web Vitals monitoring
        const observer = new PerformanceObserver((list) => {
          list.getEntries().forEach((entry) => {
            if (entry.entryType === 'largest-contentful-paint') {
              console.log('LCP:', entry.startTime)
            }
            if (entry.entryType === 'first-input-delay') {
              const fidEntry = entry as PerformanceEventTiming
              console.log('FID:', fidEntry.processingStart - fidEntry.startTime)
            }
            if (entry.entryType === 'layout-shift') {
              const clsEntry = entry as PerformanceEntry & { value: number }
              console.log('CLS:', clsEntry.value)
            }
          })
        })

        observer.observe({ entryTypes: ['largest-contentful-paint', 'first-input-delay', 'layout-shift'] })
      }
    }

    // Execute optimizations after DOM is ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', optimizePerformance)
    } else {
      optimizePerformance()
    }

    // Cleanup
    return () => {
      // Cleanup observers if needed
    }
  }, [])

  return null
}
