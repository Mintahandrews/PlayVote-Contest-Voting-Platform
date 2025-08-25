// VoteStash Service Worker
const CACHE_NAME = 'votestash-v1';
const DYNAMIC_CACHE = 'votestash-dynamic-v1';

// Assets to cache on install
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/static/js/main.bundle.js',
  '/static/css/main.css',
  '/manifest.json',
  '/favicon.ico',
  '/logo192.png',
  '/logo512.png',
  '/offline.html'
];

// Install event - cache static assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Caching static assets');
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME, DYNAMIC_CACHE];
  
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (!cacheWhitelist.includes(cacheName)) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', event => {
  // Skip non-GET requests and browser extensions
  if (event.request.method !== 'GET' || 
      !event.request.url.startsWith('http')) {
    return;
  }

  // API requests - network first, then cache
  if (event.request.url.includes('/api/')) {
    return event.respondWith(
      fetch(event.request)
        .then(response => {
          // Clone the response before using it
          const responseToCache = response.clone();
          
          // Only cache valid responses
          if (response.status === 200) {
            caches.open(DYNAMIC_CACHE)
              .then(cache => {
                cache.put(event.request, responseToCache);
              });
          }
          
          return response;
        })
        .catch(() => {
          // If network fails, try to serve from cache
          return caches.match(event.request)
            .then(cachedResponse => {
              if (cachedResponse) {
                return cachedResponse;
              }
              
              // If not in cache, return offline content for HTML requests
              if (event.request.headers.get('accept').includes('text/html')) {
                return caches.match('/offline.html');
              }
              
              return new Response('Network error occurred', {
                status: 408,
                headers: { 'Content-Type': 'text/plain' }
              });
            });
        })
    );
  }
  
  // Static assets - cache first, then network
  event.respondWith(
    caches.match(event.request)
      .then(cachedResponse => {
        if (cachedResponse) {
          return cachedResponse;
        }
        
        return fetch(event.request)
          .then(response => {
            // Clone the response before using it
            const responseToCache = response.clone();
            
            // Only cache valid responses
            if (response.status === 200) {
              caches.open(DYNAMIC_CACHE)
                .then(cache => {
                  cache.put(event.request, responseToCache);
                });
            }
            
            return response;
          })
          .catch(() => {
            // If network fails and it's an HTML request, return offline page
            if (event.request.headers.get('accept').includes('text/html')) {
              return caches.match('/offline.html');
            }
            
            return new Response('Network error occurred', {
              status: 408,
              headers: { 'Content-Type': 'text/plain' }
            });
          });
      })
  );
});

// Push notification event
self.addEventListener('push', event => {
  const data = event.data.json();
  
  const options = {
    body: data.body,
    icon: '/logo192.png',
    badge: '/badge.png',
    vibrate: [100, 50, 100],
    data: {
      url: data.url
    },
    actions: data.actions || []
  };
  
  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

// Notification click event
self.addEventListener('notificationclick', event => {
  event.notification.close();
  
  if (event.action) {
    // Handle action button clicks
    const actionUrl = event.notification.data.actionUrls?.[event.action];
    if (actionUrl) {
      event.waitUntil(
        clients.openWindow(actionUrl)
      );
      return;
    }
  }
  
  // Default behavior - open the main URL from notification
  event.waitUntil(
    clients.openWindow(event.notification.data.url || '/')
  );
});

// Background sync for offline votes
self.addEventListener('sync', event => {
  if (event.tag === 'sync-votes') {
    event.waitUntil(syncVotes());
  }
});

// Function to sync offline votes
async function syncVotes() {
  try {
    const db = await openVoteDatabase();
    const offlineVotes = await db.getAll('offlineVotes');
    
    if (offlineVotes.length === 0) return;
    
    // Process each offline vote
    const syncPromises = offlineVotes.map(async vote => {
      try {
        const response = await fetch('/api/votes/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(vote)
        });
        
        if (response.ok) {
          // If successful, remove from offline store
          await db.delete('offlineVotes', vote.id);
          
          // Show success notification
          self.registration.showNotification('Vote Submitted', {
            body: 'Your vote for ' + vote.contestantName + ' has been submitted successfully!',
            icon: '/logo192.png'
          });
        }
      } catch (error) {
        console.error('Failed to sync vote:', error);
      }
    });
    
    await Promise.all(syncPromises);
  } catch (error) {
    console.error('Error syncing votes:', error);
  }
}

// Helper function to open IndexedDB
function openVoteDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('VoteStashDB', 1);
    
    request.onerror = event => {
      reject('Database error: ' + event.target.errorCode);
    };
    
    request.onsuccess = event => {
      const db = event.target.result;
      
      resolve({
        getAll: (storeName) => {
          return new Promise((resolve, reject) => {
            const transaction = db.transaction(storeName, 'readonly');
            const store = transaction.objectStore(storeName);
            const request = store.getAll();
            
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
          });
        },
        delete: (storeName, key) => {
          return new Promise((resolve, reject) => {
            const transaction = db.transaction(storeName, 'readwrite');
            const store = transaction.objectStore(storeName);
            const request = store.delete(key);
            
            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
          });
        }
      });
    };
    
    request.onupgradeneeded = event => {
      const db = event.target.result;
      
      // Create object stores if they don't exist
      if (!db.objectStoreNames.contains('offlineVotes')) {
        db.createObjectStore('offlineVotes', { keyPath: 'id' });
      }
      
      if (!db.objectStoreNames.contains('cachedContests')) {
        db.createObjectStore('cachedContests', { keyPath: 'id' });
      }
    };
  });
}
