/* 离线外壳：在线时优先取最新首页，离线时回退到最近一次成功缓存。 */
const SCOPE = self.registration.scope;
const CACHE = 'night-date-shell-v2:' + SCOPE;
const INDEX = new URL('index.html', SCOPE).href;
const ASSETS = ['manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png']
  .map(file => new URL(file, SCOPE).href);

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll([INDEX, ...ASSETS]))
      .then(() => self.skipWaiting())
  );
});

async function removeLegacyShell() {
  // v1 按域名共享，仅移除当前部署目录的旧资源。
  const legacy = 'night-date-shell-v1';
  if (!await caches.has(legacy)) return;
  const cache = await caches.open(legacy);
  await Promise.all([SCOPE, INDEX, ...ASSETS].map(url => cache.delete(url)));
  if (!(await cache.keys()).length) await caches.delete(legacy);
}

self.addEventListener('activate', event => {
  event.waitUntil(removeLegacyShell().then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  url.search = url.hash = '';

  if (request.mode === 'navigate' && (url.href === SCOPE || url.href === INDEX)) {
    // 写入放在后台，存储空间不足时仍可返回在线页面。
    const network = fetch(request);
    event.waitUntil(network.then(response => {
      if (response.status !== 200 || response.redirected ||
          !/^text\/html\b/i.test(response.headers.get('Content-Type') || '')) return;
      const copy = response.clone();
      return caches.open(CACHE).then(cache => cache.put(INDEX, copy));
    }).catch(() => {}));
    event.respondWith(network.catch(() => caches.match(INDEX, { cacheName: CACHE })));
  } else if (ASSETS.includes(request.url)) {
    event.respondWith(
      caches.match(request, { cacheName: CACHE }).catch(() => null).then(hit => hit || fetch(request))
    );
  }
});
