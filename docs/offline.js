// Offline setup caches application assets only. Vault records never enter Cache Storage.
const offlineStatusNode = document.getElementById('offline-status');
const setStatus = text => { if (offlineStatusNode) offlineStatusNode.textContent = text; };
if (location.protocol === 'file:') {
  setStatus('Portable · offline ready');
} else if ('serviceWorker' in navigator && isSecureContext) {
  setStatus('Preparing offline access…');
  navigator.serviceWorker.register('./sw.js', {scope: './', updateViaCache: 'none'}).then(reg => {
    let ready = false;
    const show = () => { if (!ready) return; setStatus(reg.waiting ? 'Update ready · close all collection tabs' : navigator.onLine ? 'Offline ready' : 'Offline mode · ready'); };
    navigator.serviceWorker.ready.then(() => {ready=true;show()});
    reg.addEventListener('updatefound', () => { const worker=reg.installing;worker?.addEventListener('statechange', () => {
      if (worker.state === 'redundant' && !reg.active) setStatus('Offline setup failed · use the portable file');
      show();
    })});
    addEventListener('online', show);
    addEventListener('offline', show);
  }).catch(() => setStatus('Offline setup unavailable · use the portable file'));
} else {
  setStatus('Use the portable file for offline access');
}
