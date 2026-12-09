const C="hh-41cadc8b";const F=["app.css", "app.js", "index.html", "kasa-bildirim.js", "kasa-dosya.js", "kasa-magaza.js", "kasa-pdf.js", "kasa-yedek.js", "manifest.webmanifest", "simge-krem-180.png", "simge-krem-192.png", "simge-krem-512.png", "surum.json"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./"].concat(F))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;if(e.request.url.indexOf("surum.json")>-1){e.respondWith(fetch(e.request,{cache:"no-store"}));return}e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
