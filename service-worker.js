const VERSION='1.0.0';
const CORE_CACHE=`gamepath-core-${VERSION}`;
const RUNTIME_CACHE=`gamepath-runtime-${VERSION}`;
const CORE=[
  './','./index.html','./offline.html','./404.html','./manifest.json',
  './assets/css/styles.css','./assets/js/app.js','./assets/js/db.js','./assets/js/utils.js',
  './assets/icons/icon.svg','./assets/icons/icon-192.png','./assets/icons/icon-512.png',
  './data/games.json','./data/categories.json','./data/guides.json','./data/missions.json','./data/tips.json','./data/controls.json','./data/faq.json','./data/control-presets.json','./data/changelog.json'
];

self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CORE_CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('gamepath-')&&!([CORE_CACHE,RUNTIME_CACHE].includes(k))).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;
  if(request.mode==='navigate'){
    event.respondWith(fetch(request).then(response=>{const copy=response.clone();caches.open(RUNTIME_CACHE).then(c=>c.put(request,copy));return response}).catch(async()=>await caches.match('./index.html')||await caches.match('./offline.html')));
    return;
  }
  if(url.pathname.includes('/data/')){
    event.respondWith(fetch(request).then(response=>{const copy=response.clone();caches.open(RUNTIME_CACHE).then(c=>c.put(request,copy));return response}).catch(()=>caches.match(request)));
    return;
  }
  event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{if(response.ok){const copy=response.clone();caches.open(RUNTIME_CACHE).then(c=>c.put(request,copy))}return response}).catch(()=>caches.match('./offline.html'))));
});
