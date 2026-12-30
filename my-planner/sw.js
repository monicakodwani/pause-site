// Opens the locked page from the copy kept here, at once, and fetches a newer one behind the scenes for the next time. It keeps the encrypted page as it is, and nothing else.
const V='pause-page-2',ME=new URL('./',self.location).href;
const fresh=async()=>{const r=await fetch(ME,{cache:'no-cache'});if(!r.ok||r.redirected)throw 0;await(await caches.open(V)).put(ME,r.clone());return r};
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(fresh().catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(L=>Promise.all(L.filter(k=>/^pause-page-/.test(k)&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin+u.pathname.replace(/index\.html$/,'')!==ME)return;
 const net=fresh();e.waitUntil(net.catch(()=>{}));e.respondWith(caches.open(V).then(c=>c.match(ME)).then(r=>r||net).catch(()=>net))});
