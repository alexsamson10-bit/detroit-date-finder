const C="ddf-1";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","app.bin","events.bin","leaflet.js","leaflet.css","map/area.json","map/major.json","manifest.webmanifest","icon-192.png"])))});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
 const put=r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r};
 if(/\/(map)\//.test(u.pathname))e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(put)));
 else e.respondWith(fetch(e.request,{cache:"no-cache"}).then(put).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||Response.error())))});
