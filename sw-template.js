/* Generated release manifest: only byte-verified static files may enter this cache. */
const MANIFEST = __ASSET_MANIFEST__;
const CACHE = 'connexus-shell-' + '__RELEASE__';
const ROOT = new URL('./', self.location.href);
const assetURL = path => new URL(path, ROOT).href;
const digests = new Map(MANIFEST.map(item => [assetURL(item.path), item.hash]));
const hex = bytes => Array.from(new Uint8Array(bytes), x => x.toString(16).padStart(2, '0')).join('');
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    try {
      const responses = [];
      for (const item of MANIFEST) {
        const url = assetURL(item.path);
        const response = await fetch(url, {cache: 'no-store', credentials: 'same-origin', redirect: 'error'});
        if (!response.ok || response.type === 'opaque') throw Error('Asset unavailable');
        const bytes = await response.arrayBuffer();
        if (hex(await crypto.subtle.digest('SHA-256', bytes)) !== item.hash) throw Error('Asset integrity mismatch');
        const headers = new Headers(response.headers);
        headers.delete('content-encoding'); headers.delete('content-length');
        responses.push([url, new Response(bytes, {status: 200, headers})]);
      }
      const cache = await caches.open(CACHE);
      for (const [url, response] of responses) await cache.put(url, response);
    } catch (error) {
      await caches.delete(CACHE);
      throw error;
    }
    // No skipWaiting: existing unlocked clients stay on their coherent release.
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) if (name.startsWith('connexus-shell-') && name !== CACHE) await caches.delete(name);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (url.origin !== ROOT.origin || request.method !== 'GET') return;
  let target = new URL(url.pathname, ROOT.origin).href;
  if (request.mode === 'navigate' && (url.pathname === ROOT.pathname || url.pathname === ROOT.pathname + 'index.html')) target = assetURL('index.html');
  if (!digests.has(target)) return; // Never cache authentication, arbitrary URLs or user data.
  event.respondWith((async () => {
    const response = await (await caches.open(CACHE)).match(target);
    if (!response) return new Response('Offline installation is incomplete. Reconnect and reopen the collection.', {status: 503, headers: {'Content-Type': 'text/plain'}});
    const bytes = await response.clone().arrayBuffer();
    if (hex(await crypto.subtle.digest('SHA-256', bytes)) !== digests.get(target)) return new Response('Cached application integrity check failed. Reconnect and reinstall the offline copy.', {status: 503, headers: {'Content-Type': 'text/plain'}});
    return response;
  })());
});
