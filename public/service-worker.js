const CACHE_NAME = 'turizm-v30-passports';
const APP_SHELL = [
  '/rooming-board.js?v=20261103-rooms2',
  '/rooming-board.css?v=20261106-sync1',
  '/nusuk-tracking.js?v=20261101-nusuk4',
  '/nusuk-tracking.css?v=20261101-nusuk4',
  '/passport-overview.js?v=20261218-passport1',
  '/passport-overview.css?v=20261218-passport1',
  '/payment-status.js?v=20261031-pay2',
  '/payment-status.css?v=20261031-pay2',
  '/passenger-registration.js?v=20261106-sync1',
  '/receipt-preview.js?v=20261002-mobile3',
  '/tour-picker.js?v=20261002-mobile3',
  '/state-sync.js?v=20261209-sync1',
  '/user-directory.js?v=20261002-mobile3',
  '/workspace-usability.js?v=20261002-mobile3',
  '/workspace-usability.css?v=20261209-sync1',
  '/company-manager.js?v=20261002-company-delete2',
  '/workspace-theme.js?v=20261002-mobile3',
  '/workspace-theme.css?v=20261002-tour-save1',
  '/tour-trash.js?v=20261002-tour-save1',
  '/recovery-ui.js?v=20261002-tour-save1',
  '/backup-destinations.js?v=20261002-mobile3',
  '/company-config.js?v=20261020-icons1',
  '/bus-companies.js?v=20261002-mobile3',
  '/bus-shared-picker.js?v=20261002-mobile3',
  '/passenger-fields.js?v=20261002-mobile3',
  '/passenger-fields.css?v=20261009-save-speed1',
  '/bus-print.js?v=20261209-print4',
  '/bus-plan.js?v=20261020-guide2',
  '/bus-workspace.js?v=20261209-print1',
  '/bus-workspace.css?v=20261209-print1',
  '/workspace-dialog.js?v=20261002-mobile3',
  '/workspace-collections.js?v=20261002-mobile3',
  '/workspace-lists.js?v=20261002-mobile3',
  '/workspace-lists.css?v=20261002-mobile3',
  '/workspace-login.js?v=20261002-mobile3',
  '/workspace-login.css?v=20261002-mobile3',
  '/admin.html?mobile=1',
  '/manifest.webmanifest',
  '/style.css?v=20260917-livecamera2',
  '/mrz-camera.js?v=20260917-livecamera2',
  '/document-reader.js?v=20260917-livecamera2',
  '/workspace-ui.css?v=20261002-mobile3',
  '/workspace-ui.js?v=20261218-passport1',
  '/sidebar-nav.css?v=20261020-guide2',
  '/sidebar-nav.js?v=20261020-guide2',
  '/assets/app-icon-hazeyn-64.png',
  '/assets/app-icon-hakikat-64.png',
  '/app.js?v=20261218-passport1',
  '/vendor/exceljs.min.js?v=4.4.0',
  '/assets/mobile-app-icon-192.png',
  '/assets/mobile-app-icon-512.png',
  '/assets/mobile-app-icon-180.png',
  '/assets/logo.png',
  '/assets/hakikat-logo.png',
  '/assets/hakikat-logo-white.png',
  '/assets/hazeyn-logo-receipt.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;

  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => caches.match('/admin.html?mobile=1')));
    return;
  }

  event.respondWith(caches.match(request).then(cached => {
    const network = fetch(request).then(response => {
      if (response.ok) caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone()));
      return response;
    }).catch(() => cached);
    return cached || network;
  }));
});
