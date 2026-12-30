// Web sürümü kapandı. Eski kurulumların önbelleğini siler ve kendini kaldırır.
// Kayıtlara (IndexedDB, localStorage) dokunmaz.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("hh-")).map(x=>caches.delete(x)))).then(()=>self.clients.claim()).then(()=>self.registration.unregister()).then(()=>self.clients.matchAll({type:"window"})).then(p=>Promise.all(p.filter(c=>new URL(c.url).pathname.startsWith("/gelir-gider-app/")).map(c=>c.navigate(c.url).catch(()=>{})))))});
