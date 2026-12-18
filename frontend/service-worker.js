const CACHE_NAME = "p2p-assistant-v3";

const FILES_TO_CACHE = [
"./",
"./index.html",
"./styles.css",
"./app.js",
"./manifest.json"
];

// Instalar y guardar los archivos principales
self.addEventListener("install", (event) => {
event.waitUntil(
caches.open(CACHE_NAME).then((cache) => {
return cache.addAll(FILES_TO_CACHE);
})
);

self.skipWaiting();
});

// Activar y limpiar versiones anteriores
self.addEventListener("activate", (event) => {
event.waitUntil(
caches.keys().then((cacheNames) => {
return Promise.all(
cacheNames.map((cacheName) => {
if (cacheName !== CACHE_NAME) {
return caches.delete(cacheName);
}
})
);
})
);

self.clients.claim();
});

// Interceptar solicitudes
self.addEventListener("fetch", (event) => {
if (event.request.method !== "GET") return;

const requestURL = new URL(event.request.url);

// Los recursos externos, como Chart.js, se consultan por internet.
if (requestURL.origin !== self.location.origin) {
return;
}

event.respondWith(
caches.match(event.request).then((cachedResponse) => {
if (cachedResponse) {
return cachedResponse;
}

  return fetch(event.request).then((networkResponse) => {
    if (
      networkResponse &&
      networkResponse.status === 200
    ) {
      const responseCopy = networkResponse.clone();

      caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, responseCopy);
      });
    }

    return networkResponse;
  });
})

);
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    for (const client of list) if ("focus" in client) return client.focus();
    return clients.openWindow("./");
  }));
});
