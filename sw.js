const CACHE='foreman-free-pwa-v1';
const BASE=new URL('./',self.location.href);
const HOME=new URL('./index.html',BASE).href;
const ASSETS=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'].map(p=>new URL(p,BASE).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('foreman-free-pwa-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const r=event.request;const u=new URL(r.url);if(r.method!=='GET'||u.origin!==BASE.origin||!u.pathname.startsWith(BASE.pathname))return;
if(r.mode==='navigate'){event.respondWith(fetch(r).then(async res=>{if(!res.ok)throw Error('navigation unavailable');const cache=await caches.open(CACHE);if(u.pathname===BASE.pathname||u.pathname===new URL(HOME).pathname)await cache.put(HOME,res.clone());return res;}).catch(()=>caches.match(HOME)));return;}
if(ASSETS.includes(u.href)){event.respondWith(fetch(r).then(async res=>{if(!res.ok)throw Error('asset unavailable');const cache=await caches.open(CACHE);await cache.put(r,res.clone());return res;}).catch(()=>caches.match(r)));}
});
