// Service Worker for Knowvia Quiz Platform PWA
const CACHE_NAME = "knowvia-v1.0.0"
const STATIC_CACHE_NAME = "knowvia-static-v1.0.0"
const DYNAMIC_CACHE_NAME = "knowvia-dynamic-v1.0.0"

// Files to cache for offline functionality
const STATIC_FILES = [
  "/",
  "/index.html",
  "/css/styles.css",
  "/js/app.js",
  "/js/translations.js",
  "/js/questions.js",
  "/js/animations.js",
  "/js/chatbot.js",
  "/manifest.json",
]

// Dynamic content patterns
const DYNAMIC_PATTERNS = [/\/placeholder\.svg/, /\/api\//]

// Install event - cache static files
self.addEventListener("install", (event) => {
  console.log("Service Worker: Installing...")

  event.waitUntil(
    caches
      .open(STATIC_CACHE_NAME)
      .then((cache) => {
        console.log("Service Worker: Caching static files")
        return cache.addAll(STATIC_FILES)
      })
      .then(() => {
        console.log("Service Worker: Static files cached successfully")
        return self.skipWaiting()
      })
      .catch((error) => {
        console.error("Service Worker: Error caching static files", error)
      }),
  )
})

// Activate event - clean up old caches
self.addEventListener("activate", (event) => {
  console.log("Service Worker: Activating...")

  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== STATIC_CACHE_NAME && cacheName !== DYNAMIC_CACHE_NAME) {
              console.log("Service Worker: Deleting old cache", cacheName)
              return caches.delete(cacheName)
            }
          }),
        )
      })
      .then(() => {
        console.log("Service Worker: Activated successfully")
        return self.clients.claim()
      }),
  )
})

// Fetch event - serve cached content when offline
self.addEventListener("fetch", (event) => {
  const { request } = event
  const url = new URL(request.url)

  // Skip non-GET requests
  if (request.method !== "GET") {
    return
  }

  // Skip chrome-extension and other non-http(s) requests
  if (!url.protocol.startsWith("http")) {
    return
  }

  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      // Return cached version if available
      if (cachedResponse) {
        console.log("Service Worker: Serving from cache", request.url)
        return cachedResponse
      }

      // Fetch from network
      return fetch(request)
        .then((networkResponse) => {
          // Don't cache if not a valid response
          if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== "basic") {
            return networkResponse
          }

          // Check if this should be dynamically cached
          const shouldCache =
            DYNAMIC_PATTERNS.some((pattern) => pattern.test(request.url)) || STATIC_FILES.includes(url.pathname)

          if (shouldCache) {
            const responseToCache = networkResponse.clone()
            const cacheName = STATIC_FILES.includes(url.pathname) ? STATIC_CACHE_NAME : DYNAMIC_CACHE_NAME

            caches.open(cacheName).then((cache) => {
              console.log("Service Worker: Caching new resource", request.url)
              cache.put(request, responseToCache)
            })
          }

          return networkResponse
        })
        .catch((error) => {
          console.log("Service Worker: Fetch failed, serving offline fallback", error)

          // Return offline fallback for HTML requests
          if (request.headers.get("accept").includes("text/html")) {
            return caches.match("/index.html")
          }

          // Return placeholder for images
          if (request.headers.get("accept").includes("image/")) {
            return new Response(
              '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect width="200" height="200" fill="#f3f4f6"/><text x="100" y="100" text-anchor="middle" dy=".3em" fill="#6b7280">Offline</text></svg>',
              { headers: { "Content-Type": "image/svg+xml" } },
            )
          }

          throw error
        })
    }),
  )
})

// Background sync for quiz data
self.addEventListener("sync", (event) => {
  console.log("Service Worker: Background sync triggered", event.tag)

  if (event.tag === "quiz-data-sync") {
    event.waitUntil(syncQuizData())
  }
})

// Push notifications
self.addEventListener("push", (event) => {
  console.log("Service Worker: Push notification received", event)

  const options = {
    body: event.data ? event.data.text() : "New quiz available!",
    icon: "/placeholder.svg?height=192&width=192&text=K",
    badge: "/placeholder.svg?height=72&width=72&text=K",
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1,
    },
    actions: [
      {
        action: "explore",
        title: "Start Quiz",
        icon: "/placeholder.svg?height=128&width=128&text=▶",
      },
      {
        action: "close",
        title: "Close",
        icon: "/placeholder.svg?height=128&width=128&text=✕",
      },
    ],
  }

  event.waitUntil(self.registration.showNotification("Knowvia Quiz", options))
})

// Notification click handling
self.addEventListener("notificationclick", (event) => {
  console.log("Service Worker: Notification clicked", event)

  event.notification.close()

  if (event.action === "explore") {
    event.waitUntil(clients.openWindow("/?action=start"))
  } else if (event.action === "close") {
    // Just close the notification
    return
  } else {
    // Default action - open the app
    event.waitUntil(clients.openWindow("/"))
  }
})

// Message handling from main thread
self.addEventListener("message", (event) => {
  console.log("Service Worker: Message received", event.data)

  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting()
  }

  if (event.data && event.data.type === "CACHE_QUIZ_DATA") {
    cacheQuizData(event.data.data)
  }
})

// Helper functions
async function syncQuizData() {
  try {
    console.log("Service Worker: Syncing quiz data...")

    // Get cached quiz data
    const cache = await caches.open(DYNAMIC_CACHE_NAME)
    const cachedData = await cache.match("/api/quiz-data")

    if (cachedData) {
      const data = await cachedData.json()
      console.log("Service Worker: Quiz data synced", data)
    }

    return Promise.resolve()
  } catch (error) {
    console.error("Service Worker: Error syncing quiz data", error)
    return Promise.reject(error)
  }
}

async function cacheQuizData(data) {
  try {
    const cache = await caches.open(DYNAMIC_CACHE_NAME)
    const response = new Response(JSON.stringify(data), {
      headers: { "Content-Type": "application/json" },
    })

    await cache.put("/api/quiz-data", response)
    console.log("Service Worker: Quiz data cached successfully")
  } catch (error) {
    console.error("Service Worker: Error caching quiz data", error)
  }
}

// Periodic background sync (if supported)
self.addEventListener("periodicsync", (event) => {
  console.log("Service Worker: Periodic sync triggered", event.tag)

  if (event.tag === "quiz-update") {
    event.waitUntil(updateQuizContent())
  }
})

async function updateQuizContent() {
  try {
    console.log("Service Worker: Updating quiz content...")

    // Fetch latest quiz data
    const response = await fetch("/api/quiz-content")
    if (response.ok) {
      const data = await response.json()
      await cacheQuizData(data)
      console.log("Service Worker: Quiz content updated successfully")
    }
  } catch (error) {
    console.error("Service Worker: Error updating quiz content", error)
  }
}

// Error handling
self.addEventListener("error", (event) => {
  console.error("Service Worker: Error occurred", event.error)
})

self.addEventListener("unhandledrejection", (event) => {
  console.error("Service Worker: Unhandled promise rejection", event.reason)
})

console.log("Service Worker: Script loaded successfully")
