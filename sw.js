/* Gør, at appen også åbner uden net. Siden hentes altid frisk, når der er forbindelse. Stilarterne gemmes. */
const C='maal-og-coins',VERS={"retro": "12c1c1c8", "pastel": "54e413a3", "gradient": "53e2a20c", "modern": "33d47ab0", "ink": "bda7ac41", "classic": "84a89d35"},SK=Object.entries(VERS).map(([s,v])=>`skins/${s}.json?v=${v}`);
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{await c.add('./');for(const u of SK)if(!await c.match(u))await c.add(u).catch(()=>{})}))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{const c=await caches.open(C);for(const r of await c.keys())if(r.url.includes('/skins/')&&!SK.some(u=>r.url.endsWith(u)))await c.delete(r);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
  if(e.request.url.includes('/skins/')){e.respondWith((async()=>{const c=await caches.open(C),h=await c.match(e.request);if(h)return h;const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r})());return}
  if(e.request.mode!=='navigate')return;
  const slow=new Promise((_,no)=>setTimeout(no,4000));
  const net=fetch(e.request).then(async r=>{if(r.ok){const c=await caches.open(C);await c.put('./',r.clone())}return r});
  net.catch(()=>{});
  e.respondWith(Promise.race([net,slow]).catch(async()=>(await caches.match('./'))||net));
});
