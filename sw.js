/* 离线外壳：在线时优先取最新首页，离线时回退到最近一次成功缓存。 */
const SCOPE = self.registration.scope;
const PREFIX = 'night-date-shell-v3:' + SCOPE + '|';
const CACHE = PREFIX + '45296a6e2e8b16f2';
const FILES = [
  "game.js?v=b5872129cafa75d7",
  "story-pack.js?v=d05b1fabdcd48ba4",
  "src/assets/scenes/gym.webp?v=d415dcac93d2bddd",
  "src/assets/scenes/gaming.webp?v=da6a79c1bc001a02",
  "src/assets/scenes/music.webp?v=7fd665629f35d7cd",
  "src/assets/scenes/bar.webp?v=fbe2e9e067813612",
  "src/assets/scenes/rooftop.webp?v=f8f5511bdf34aba7",
  "src/assets/scenes/basement.webp?v=179524409f91915a",
  "src/assets/scenes/living.webp?v=fb0aaa1c61fafd3f",
  "src/assets/scenes/study.webp?v=975ce06ad8ebb2af",
  "src/assets/scenes/garden.webp?v=becebc013f9528f1",
  "src/assets/scenes/pool.webp?v=704ee89b7ce1ee33",
  "src/assets/scenes/kitchen.webp?v=3a8077b85a7b05b2",
  "src/assets/scenes/balcony.webp?v=dd76abfa84ebc1fe",
  "src/assets/chars/lin.webp?v=e05c0a26674511ca",
  "src/assets/chars/shen.webp?v=f16f205a71b4bab2",
  "src/assets/chars/gu.webp?v=be2e4bb2d7432cc8",
  "src/assets/chars/xu.webp?v=64c29161895d55ad",
  "src/assets/chars/jiang.webp?v=c5bd1d84d19d0ab9",
  "src/assets/chars/su.webp?v=1b00b0bd585756d5",
  "src/assets/chars/wen.webp?v=6dd7a125ad28a1f4",
  "src/assets/chars/lu.webp?v=8c1d930faca9d95d"
];
const INDEX = new URL('index.html', SCOPE).href;
const ASSETS = [...FILES, 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png']
  .map(file => new URL(file, SCOPE).href);

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll([new Request(INDEX, { cache: 'reload' }),
        ...ASSETS.map(url => new Request(url, { cache: 'force-cache', priority: 'low' }))]))
      .then(() => self.skipWaiting())
  );
});

async function removeLegacyShell() {
  const keys = await caches.keys();
  await Promise.all(keys.filter(key => key === 'night-date-shell-v2:' + SCOPE ||
    (key.startsWith(PREFIX) && key !== CACHE)).map(key => caches.delete(key)));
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
      // 旧 worker 不缓存依赖新版脚本的首页，避免更新途中断网无法启动。
      return copy.clone().text().then(html => {
        if (html.includes(FILES[0])) return caches.open(CACHE).then(cache => cache.put(INDEX, copy));
      });
    }).catch(() => {}));
    event.respondWith(network.catch(() => caches.match(INDEX, { cacheName: CACHE })));
  } else if (ASSETS.includes(request.url)) {
    event.respondWith(
      caches.match(request, { cacheName: CACHE }).catch(() => null).then(hit => hit || fetch(request))
    );
  }
});
