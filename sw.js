// Erst Netz, sonst letzter Stand: So startet die Tafel auch bei Internetausfall.
const C='tafel';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 const key=e.request.url.split('?')[0].split('#')[0];
 e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(a=>{if(a.ok&&a.status===200){const k=a.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,k)))}return a}).catch(()=>caches.match(key).then(a=>a||Response.error())));
});
