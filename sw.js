// Defence Guesser Service Worker
// Bump this on every release: it refreshes the app shell only.
const CACHE_NAME = 'defence-guesser-v333';

// Images live in their own cache, which is kept across releases so players don't
// re-download them after every update. Don't bump this: replaced images are picked
// up by the background refresh in serveImage().
const IMAGE_CACHE = 'defence-guesser-images';

function isLocalImage(url) {
    return url.origin === self.location.origin && /\.(png|jpe?g|webp|gif|svg)$/i.test(url.pathname);
}

// Copy images out of an old release's cache before it is deleted
async function rescueImages(oldCacheName) {
    const [oldCache, imageCache] = await Promise.all([caches.open(oldCacheName), caches.open(IMAGE_CACHE)]);
    for (const request of await oldCache.keys()) {
        if (!isLocalImage(new URL(request.url))) continue;
        if (await imageCache.match(request)) continue;
        const response = await oldCache.match(request);
        if (response) await imageCache.put(request, response);
    }
}

// Show the saved copy straight away, then check for a newer one in the background.
// 'no-cache' revalidates with the server, so an unchanged image costs only a tiny 304.
async function serveImage(event) {
    const cache = await caches.open(IMAGE_CACHE);
    const cached = await cache.match(event.request);

    const fetchAndStore = async (request, options) => {
        const response = await fetch(request, options);
        if (response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            // Storage may be full: the image still shows, it just isn't saved
            event.waitUntil(cache.put(event.request, copy).catch(() => {}));
        }
        return response;
    };

    if (cached) {
        event.waitUntil(fetchAndStore(event.request.url, { cache: 'no-cache' }).catch(() => {}));
        return cached;
    }
    try {
        return await fetchAndStore(event.request);
    } catch (err) {
        // Offline: the logo is also in the app shell cache
        const fallback = await caches.match(event.request);
        if (fallback) return fallback;
        throw err;
    }
}

// App shell only. Equipment / medal / symbol images are NOT pre-cached — they are
// cached on demand by the fetch handler the first time they're shown (the practice
// hub and game both lazy-load images). This keeps the first install small and means
// new assets never need to be added here.
const urlsToCache = [
    './',
    './index.html',
    './style.css',
    './app.js',
    './data.js',
    './battles.js',
    './manifest.json',
    './firebase-config.js',
    './consent.js',
    './assets/geo-data.js',
    './assets/countries.geo.json',
    './assets/DG_Logo.png'
];

// Install event - cache files
self.addEventListener('install', event => {
    console.log('[SW] Installing Service Worker...');
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('[SW] Caching app shell...');
                // Cache what we can, don't fail if some assets are missing
                return Promise.allSettled(
                    urlsToCache.map(url =>
                        cache.add(url).catch(err => {
                            console.warn(`[SW] Failed to cache: ${url}`, err);
                        })
                    )
                );
            })
            .then(() => {
                console.log('[SW] Install complete');
                return self.skipWaiting();
            })
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
    console.log('[SW] Activating Service Worker...');
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(async cacheName => {
                    if (cacheName === CACHE_NAME || cacheName === IMAGE_CACHE) return;
                    try {
                        await rescueImages(cacheName);
                    } catch (err) {
                        console.warn('[SW] Could not keep images from', cacheName, err);
                    }
                    console.log('[SW] Deleting old cache:', cacheName);
                    await caches.delete(cacheName);
                })
            );
        }).then(() => {
            console.log('[SW] Activation complete');
            return self.clients.claim();
        })
    );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', event => {
    // Skip non-GET requests
    if (event.request.method !== 'GET') return;

    // Skip external URLs (like map tiles, external images)
    const url = new URL(event.request.url);
    if (url.origin !== location.origin) {
        // For external resources, try network first, then cache
        event.respondWith(
            fetch(event.request)
                .then(response => {
                    // Cache external resources for offline use
                    if (response.ok) {
                        const responseClone = response.clone();
                        caches.open(CACHE_NAME).then(cache => {
                            cache.put(event.request, responseClone);
                        });
                    }
                    return response;
                })
                .catch(() => caches.match(event.request))
        );
        return;
    }

    if (isLocalImage(url)) {
        event.respondWith(serveImage(event));
        return;
    }

    // For other local resources, try cache first, then network (and cache on demand)
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                if (response) {
                    // Found in cache
                    return response;
                }

                // Not in cache, fetch from network
                return fetch(event.request)
                    .then(response => {
                        // Don't cache non-successful responses
                        if (!response || response.status !== 200 || response.type !== 'basic') {
                            return response;
                        }

                        // Clone the response
                        const responseToCache = response.clone();

                        // Add to cache (runtime caching)
                        caches.open(CACHE_NAME)
                            .then(cache => {
                                cache.put(event.request, responseToCache);
                            });

                        return response;
                    });
            })
    );
});

// Handle messages from the app
self.addEventListener('message', event => {
    if (event.data === 'skipWaiting') {
        self.skipWaiting();
    }
});
