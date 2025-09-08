const CACHE_NAME = 'disposify-v1.0.0'
const STATIC_CACHE = 'disposify-static-v1.0.0'
const DYNAMIC_CACHE = 'disposify-dynamic-v1.0.0'

// Critical resources to cache immediately
const CRITICAL_RESOURCES = [
  '/',
  '/logo.png',
  '/homepage/hs.jpg',
  '/homepage/1.jpg',
  '/homepage/2.jpg',
  '/site.webmanifest'
]

// Static resources to cache
const STATIC_RESOURCES = [
  '/about',
  '/contact',
  '/custom-branding',
  '/products/all-products',
  '/sitemap.xml',
  '/sitemap-index.xml',
  '/sitemap-products.xml',
  '/robots.txt'
]

// Install event - cache critical resources
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache')
        return cache.addAll(CRITICAL_RESOURCES)
      })
      .then(() => {
        return caches.open(STATIC_CACHE)
      })
      .then((cache) => {
        return cache.addAll(STATIC_RESOURCES)
      })
      .catch((error) => {
        console.error('Cache installation failed:', error)
      })
  )
})

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME && 
              cacheName !== STATIC_CACHE && 
              cacheName !== DYNAMIC_CACHE) {
            console.log('Deleting old cache:', cacheName)
            return caches.delete(cacheName)
          }
        })
      )
    })
  )
})

// Fetch event - implement caching strategy
self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)

  // Skip non-GET requests
  if (request.method !== 'GET') {
    return
  }

  // Skip non-HTTP(S) requests
  if (!url.protocol.startsWith('http')) {
    return
  }

  // Skip chrome-extension and other non-http requests
  if (url.protocol === 'chrome-extension:') {
    return
  }

  // Handle different types of requests
  if (request.destination === 'image') {
    event.respondWith(handleImageRequest(request))
  } else if (request.destination === 'font') {
    event.respondWith(handleFontRequest(request))
  } else if (request.destination === 'style') {
    event.respondWith(handleStyleRequest(request))
  } else if (request.destination === 'script') {
    event.respondWith(handleScriptRequest(request))
  } else {
    event.respondWith(handlePageRequest(request))
  }
})

// Image caching strategy - Cache First with Network Fallback
async function handleImageRequest(request) {
  try {
    const cachedResponse = await caches.match(request)
    if (cachedResponse) {
      return cachedResponse
    }

    const networkResponse = await fetch(request)
    if (networkResponse.ok) {
      const cache = await caches.open(DYNAMIC_CACHE)
      cache.put(request, networkResponse.clone())
    }
    return networkResponse
  } catch (error) {
    console.error('Image fetch failed:', error)
    // Return a placeholder image or fallback
    return new Response('Image not available', { status: 404 })
  }
}

// Font caching strategy - Cache First with Network Fallback
async function handleFontRequest(request) {
  try {
    const cachedResponse = await caches.match(request)
    if (cachedResponse) {
      return cachedResponse
    }

    const networkResponse = await fetch(request)
    if (networkResponse.ok) {
      const cache = await caches.open(DYNAMIC_CACHE)
      cache.put(request, networkResponse.clone())
    }
    return networkResponse
  } catch (error) {
    console.error('Font fetch failed:', error)
    return new Response('Font not available', { status: 404 })
  }
}

// Style caching strategy - Stale While Revalidate
async function handleStyleRequest(request) {
  try {
    const cachedResponse = await caches.match(request)
    const fetchPromise = fetch(request).then((networkResponse) => {
      if (networkResponse.ok) {
        const cache = await caches.open(DYNAMIC_CACHE)
        cache.put(request, networkResponse.clone())
      }
      return networkResponse
    })

    if (cachedResponse) {
      return cachedResponse
    }

    return fetchPromise
  } catch (error) {
    console.error('Style fetch failed:', error)
    return new Response('Style not available', { status: 404 })
  }
}

// Script caching strategy - Stale While Revalidate
async function handleScriptRequest(request) {
  try {
    const cachedResponse = await caches.match(request)
    const fetchPromise = fetch(request).then((networkResponse) => {
      if (networkResponse.ok) {
        const cache = await caches.open(DYNAMIC_CACHE)
        cache.put(request, networkResponse.clone())
      }
      return networkResponse
    })

    if (cachedResponse) {
      return cachedResponse
    }

    return fetchPromise
  } catch (error) {
    console.error('Script fetch failed:', error)
    return new Response('Script not available', { status: 404 })
  }
}

// Page caching strategy - Network First with Cache Fallback
async function handlePageRequest(request) {
  try {
    const networkResponse = await fetch(request)
    if (networkResponse.ok) {
      const cache = await caches.open(DYNAMIC_CACHE)
      cache.put(request, networkResponse.clone())
    }
    return networkResponse
  } catch (error) {
    console.error('Page fetch failed:', error)
    
    // Try to get from cache
    const cachedResponse = await caches.match(request)
    if (cachedResponse) {
      return cachedResponse
    }

    // Return offline page
    if (request.destination === 'document') {
      return caches.match('/offline.html')
    }

    return new Response('Page not available', { status: 404 })
  }
}

// Background sync for offline actions
self.addEventListener('sync', (event) => {
  if (event.tag === 'background-sync') {
    event.waitUntil(doBackgroundSync())
  }
})

async function doBackgroundSync() {
  try {
    // Perform background sync tasks
    console.log('Background sync completed')
  } catch (error) {
    console.error('Background sync failed:', error)
  }
}

// Push notification handling
self.addEventListener('push', (event) => {
  if (event.data) {
    const data = event.data.json()
    const options = {
      body: data.body,
      icon: '/logo.png',
      badge: '/logo.png',
      vibrate: [100, 50, 100],
      data: {
        dateOfArrival: Date.now(),
        primaryKey: 1
      },
      actions: [
        {
          action: 'explore',
          title: 'View Details',
          icon: '/logo.png'
        },
        {
          action: 'close',
          title: 'Close',
          icon: '/logo.png'
        }
      ]
    }

    event.waitUntil(
      self.registration.showNotification(data.title, options)
    )
  }
})

// Notification click handling
self.addEventListener('notificationclick', (event) => {
  event.notification.close()

  if (event.action === 'explore') {
    event.waitUntil(
      clients.openWindow('/')
    )
  }
})

// Message handling for communication with main thread
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting()
  }
})

// Error handling
self.addEventListener('error', (event) => {
  console.error('Service Worker error:', event.error)
})

self.addEventListener('unhandledrejection', (event) => {
  console.error('Service Worker unhandled rejection:', event.reason)
})
