/* Kill switch for the old CW Trainer app, served at /cw-trainer/sw.js with
   status 200 (see static/_redirects).
   Why it stays: the CW Trainer app was retired from this site (Nov 2026), but
   anyone who installed it still has its service worker saved in the browser,
   and that worker would keep showing the old cached app. Browsers check
   /cw-trainer/sw.js for updates, get this file, and it unregisters itself
   and reloads the open page once. It doesn't depend on any other site.
   Does not clear localStorage, IndexedDB, or caches. */
self.addEventListener('install', function (event) {
  event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    var windows = await self.clients.matchAll({ type: 'window' });
    await Promise.all(windows.map(function (client) {
      var path = '';
      try { path = new URL(client.url).pathname; } catch (e) {}
      if (path === '/cw-trainer/move' || path === '/cw-trainer/move/') return;
      return client.navigate(client.url);
    }));
    await self.registration.unregister();
  })());
});
