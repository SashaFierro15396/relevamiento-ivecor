// Permite abrir el formulario sin señal después de haberlo abierto una vez.
const C='relev-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.add('./')).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  e.respondWith((async()=>{const c=await caches.open(C);
    try{const r=await fetch(e.request,{signal:AbortSignal.timeout(6000)});if(r.ok)await c.put('./',r.clone());return r}
    catch(x){return(await c.match('./'))||Response.error()}})());
});
