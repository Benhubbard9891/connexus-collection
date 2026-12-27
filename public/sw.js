/* Generated release manifest: only byte-verified static files may enter this cache. */
const MANIFEST = [{"path":"index.html","hash":"2ed1bf506bfd1e5d7964f4dd24510f959aa7f8e21be6e16deac3c11d7aee26d1"},{"path":"style.css","hash":"f266fbee77235bc2b5d1e351c470c924b73af9e6fce4ed3f326992606322141f"},{"path":"catalog.js","hash":"78f0cff9de769aa3e6462b9068f0360b93c72ebe74e33089509694e46a619f80"},{"path":"core.js","hash":"0962c4238aabdae7be133c90faf40fb29969ec325e62a99392db40a376e49673"},{"path":"app.js","hash":"17c338d1a4bbc4c7907a348226ae65c95be19b249efdecaf834cc0cdd2559496"},{"path":"offline.js","hash":"c98302d1b68297e05c26756346043836a94bc511d89768f91630e27fce9f466f"},{"path":"security.html","hash":"0f6779898459a5ab2749221ac6ca4ce6c37984956e039446dd5d06b66d2f647f"}];
const CACHE = 'connexus-shell-' + '6bd2d37fa8d92c15b60fe6d2';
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
