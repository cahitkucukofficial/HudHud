const C="hh-2e8ec824";const F=["app.css", "app.js", "icon-180.png", "icon-192.png", "icon-512.png", "index.html", "kasa-bildirim.js", "kasa-dosya.js", "kasa-magaza.js", "kasa-pdf.js", "kasa-yedek.js", "manifest.webmanifest"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./"].concat(F))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
