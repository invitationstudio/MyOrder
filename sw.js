/* Offline support. Change VERSION whenever you upload new files. */
const VERSION='gold-v5';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('gold-')&&n!==VERSION).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 const font=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
 if(r.method!=='GET'||(u.origin!==location.origin&&!font))return;
 const fresh=()=>fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(VERSION).then(c=>c.put(r,copy))}return res});
 /* page: newest when online, saved copy when offline. Other files: saved copy first */
 if(r.mode==='navigate')e.respondWith(fresh().catch(()=>caches.match('index.html')));
 else e.respondWith(caches.match(r).then(hit=>hit||fresh()));
});
