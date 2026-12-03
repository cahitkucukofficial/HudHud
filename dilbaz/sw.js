const V='dilbaz-v28';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-192-yuvarlak.png','icon-512-yuvarlak.png','apple-touch-icon.png','favicon.svg','favicon.ico','favicon-32.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(res=>{
    if(res.ok&&e.request.url.startsWith(self.location.origin)){const cp=res.clone();caches.open(V).then(c=>c.put(e.request,cp))}
    return res}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
