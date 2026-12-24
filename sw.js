/* Gemmer appen på telefonen, så den virker uden internet */
const NAVN="level1-0481c963",FILER=["./","manifest.webmanifest","ikon-180.png","ikon-192.png","ikon-512.png"],SKRIFT="https://fonts.googleapis.com/css2?family=Alegreya:wght@800&family=Alegreya+Sans:wght@400;500;700&family=Scheherazade+New:wght@500;700&display=swap";
const skrift=async c=>{const r=await fetch(SKRIFT,{mode:"cors"});if(!r.ok)return;const css=await r.clone().text();await c.put(SKRIFT,r);
 await Promise.allSettled([...new Set(css.match(/https:\/\/fonts\.gstatic\.com\/[^)"']+/g)||[])].map(u=>c.add(new Request(u,{mode:"cors"}))))};
self.addEventListener("install",e=>e.waitUntil((async()=>{const c=await caches.open(NAVN);await c.addAll(FILER.map(f=>new Request(f,{cache:"reload"})));await skrift(c).catch(()=>{});await self.skipWaiting()})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith("level1-")&&k!==NAVN)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET")return;
 if(q.mode==="navigate"){const net=fetch(q.url,{cache:"no-cache"}).then(async r=>{if(!r.ok||r.redirected)throw r;await(await caches.open(NAVN)).put("./",r.clone());return r});e.waitUntil(net.catch(()=>{}));
  e.respondWith((async()=>{const g=await(await caches.open(NAVN)).match("./");if(!g)return net.catch(()=>fetch(q));return Promise.race([net.catch(()=>g),new Promise(s=>setTimeout(()=>s(g),6000))])})());return}
 e.respondWith((async()=>{const c=await caches.open(NAVN),g=await c.match(q.url);if(g)return g;const r=await fetch(q).catch(()=>Response.error());if(r.ok&&q.url.startsWith("https://fonts."))e.waitUntil(c.put(q.url,r.clone()));return r})())});
