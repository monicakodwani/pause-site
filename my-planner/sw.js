// Lets the locked page open without a connection. It keeps the encrypted page as it is, and nothing else.
const V='pause-page-1',ME=new URL('./',self.location).href;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim().then(()=>caches.open(V)).then(c=>c.add(ME)).catch(()=>{})));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin+u.pathname.replace(/index\.html$/,'')!==ME)return;
 e.respondWith(Promise.race([fetch(e.request),new Promise((_,no)=>setTimeout(no,6000))]).then(async r=>{if(r.ok)(await caches.open(V)).put(ME,r.clone());return r}).catch(async()=>await caches.match(ME)||fetch(e.request)))});
