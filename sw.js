/* Gør, at appen også åbner uden net. Henter altid den nyeste udgave, når der er forbindelse. */
const C='maal-og-coins';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add('./')))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  const slow=new Promise((_,no)=>setTimeout(no,4000));
  const net=fetch(e.request).then(async r=>{if(r.ok){const c=await caches.open(C);await c.put('./',r.clone())}return r});
  net.catch(()=>{});
  e.respondWith(Promise.race([net,slow]).catch(async()=>(await caches.match('./'))||net));
});
