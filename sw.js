const CACHE="cma-admin-v1781147574";
const ASSETS=["/","/index.html","/manifest.json"];
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS).catch(()=>{})));
  self.skipWaiting();
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  // Network first — always try to get fresh content
  e.respondWith(
    fetch(e.request).then(r=>{
      if(r&&r.status===200){
        var rc=r.clone();
        caches.open(CACHE).then(c=>c.put(e.request,rc));
      }
      return r;
    }).catch(()=>caches.match(e.request))
  );
});