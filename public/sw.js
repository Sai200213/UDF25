// Legacy service worker cleanup - unregisters itself and clears stale caches on activation
// without forcibly navigating open tabs away from active forms (UDF-AUD-170).
self.addEventListener('install', () => {
  self.skipWaiting();
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      .then(() => self.registration.unregister())
  );
});
