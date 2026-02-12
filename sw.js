self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SHOW_NOTIFICATION') {
    const { title, options } = event.data.payload;
    try {
      event.waitUntil(self.registration.showNotification(title, options));
    } catch (e) {
      console.error('Service Worker Notification Error:', e);
    }
  }
});