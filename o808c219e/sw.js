const A="okd-1";
self.addEventListener("install",e=>{e.waitUntil(caches.open(A).then(c=>Promise.all(["./","s.png"].map(u=>fetch(u,{cache:"reload"}).then(r=>{if(!r.ok)throw 0;return c.put(u,r)})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",e=>{if(e.request.mode!=="navigate")return;
e.respondWith((async()=>{const c=await caches.open(A),h=await c.match("./");
const ag=fetch(e.request.url.split("#")[0],{cache:"no-cache"}).then(async r=>{if(r.ok)await c.put("./",r.clone());return r});
if(!h)return ag;return Promise.race([ag,new Promise((_,j)=>setTimeout(j,4000))]).catch(()=>h)})())});
