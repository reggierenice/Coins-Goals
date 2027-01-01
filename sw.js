/* Gør, at appen også åbner uden net. Siden hentes altid frisk, når der er forbindelse. Stilarterne gemmes. */
const C='maal-og-coins',V='43eb19cf',SK=['pastel','gradient','modern','ink','classic'].map(s=>`skins/${s}.json?v=${V}`);
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{await c.add('./');await Promise.allSettled(SK.map(u=>c.add(u)))}))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{const c=await caches.open(C);for(const r of await c.keys())if(r.url.includes('/skins/')&&!r.url.endsWith(V))await c.delete(r);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
  if(e.request.url.includes('/skins/')){e.respondWith((async()=>{const c=await caches.open(C),h=await c.match(e.request);if(h)return h;const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r})());return}
  if(e.request.mode!=='navigate')return;
  const slow=new Promise((_,no)=>setTimeout(no,4000));
  const net=fetch(e.request).then(async r=>{if(r.ok){const c=await caches.open(C);await c.put('./',r.clone())}return r});
  net.catch(()=>{});
  e.respondWith(Promise.race([net,slow]).catch(async()=>(await caches.match('./'))||net));
});
