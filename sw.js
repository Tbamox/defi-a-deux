/* Fichiers de l'application : réseau d'abord (mises à jour immédiates), cache si hors ligne.
   Les échanges avec Supabase ne passent jamais par ce cache. */
const CACHE="defi-app-7";
const FICHIERS=["./","config.js","supabase.js","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
const POLICES=["fonts.googleapis.com","fonts.gstatic.com"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window"}).then(l=>l[0]?l[0].focus():clients.openWindow("./")));});
self.addEventListener("fetch",e=>{
  const req=e.request, url=new URL(req.url);
  if(req.method!=="GET") return;
  const garder=r=>{if(r.ok||r.type==="opaque"){const copie=r.clone();caches.open(CACHE).then(c=>c.put(req,copie));}return r;};
  if(POLICES.includes(url.hostname)){e.respondWith(caches.match(req).then(r=>r||fetch(req).then(garder)));return;}
  if(url.origin!==location.origin) return;
  const reseau=fetch(req.url,{cache:"no-cache"}).then(r=>{if(!r.ok) throw r;return garder(r);});
  const secours=()=>caches.match(req,{ignoreSearch:true}).then(r=>r||(req.mode==="navigate"?caches.match("./"):undefined));
  e.respondWith(Promise.race([reseau,new Promise((_,ko)=>setTimeout(ko,4000))])
    .catch(()=>secours().then(r=>r||reseau.catch(x=>x instanceof Response?x:Response.error()))));
});
