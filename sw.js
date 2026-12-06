// Service worker mínimo: o PWABuilder exige um para gerar o pacote Android.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', () => self.clients.claim());
self.addEventListener('fetch', () => {});
