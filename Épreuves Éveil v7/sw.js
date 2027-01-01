/* Fichiers de l'application : réseau d'abord (mises à jour immédiates), cache si hors ligne.
   Les échanges avec Supabase ne passent jamais par ce cache. */
const CACHE="defi-app-12";
const FICHIERS=["./","config.js","supabase.js","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
const POLICES=["fonts.googleapis.com","fonts.gstatic.com"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const BADGE="data:image/png;base64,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";
self.addEventListener("push",e=>{
  let d={};try{d=e.data.json();}catch(x){}
  e.waitUntil(self.registration.showNotification(d.titre||"Épreuves d'Éveil",{body:d.texte||"",tag:d.tag||"eveil",renotify:true,icon:"icon-192.png",badge:BADGE,vibrate:[120,60,120],data:{onglet:d.onglet==="stats"?"stats":"journal"}}));
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();const o=e.notification.data?.onglet||"";
  e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>{
    const c=l.find(x=>x.url.startsWith(self.registration.scope));
    if(c){if(o)c.postMessage({onglet:o});return c.focus();}
    return clients.openWindow(o?"./#"+o:"./");
  }));
});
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
