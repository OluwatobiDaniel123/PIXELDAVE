// Dynamically bump this version when you deploy
const APP_VERSION = "v1.0.0";
const CACHE_NAME = `myapp-cache-${APP_VERSION}`;
const urlsToCache = ["/", "/index.html", "/manifest.json"];

// Install event
self.addEventListener("install", (event) => {
    event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache)));

    // Activate new service worker immediately
    self.skipWaiting();
});

// Activate event
self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches
        .keys()
        .then((cacheNames) =>
            Promise.all(cacheNames.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name)))
        )
    );

    // Take control of all clients (open tabs)
    return self.clients.claim();
});

// Fetch event
self.addEventListener("fetch", (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return (
                response ||
                fetch(event.request).catch(
                    () => caches.match("/index.html") // fallback offline
                )
            );
        })
    );
});

self.addEventListener("push", (event) => {
    if (!event.data) return;
    const data = event.data.json();

    const options = {
        body: data.body || "You have a new update!",
        icon: data.icon || "/icon.png",
        badge: data.badge || "/badge.png",
        data: data.url || "/", // optional link to open
    };

    event.waitUntil(self.registration.showNotification(data.title || "Notification", options));
});

// When notification is clicked
self.addEventListener("notificationclick", (event) => {
    event.notification.close();
    const url = event.notification.data;
    event.waitUntil(clients.openWindow(url));
});
