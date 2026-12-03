/* Network-first: always fresh when online, last copy when offline. */
const CACHE='gulume-v2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  /* pages: always revalidate with the server so updates show at once */
  const net=req.mode==='navigate'?fetch(req.url,{cache:'no-cache',credentials:'same-origin'}):fetch(req);
  e.respondWith(net.then(res=>{
    if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy));}
    return res;
  }).catch(async()=>(await caches.match(req))||(await caches.match('./?jar'))||Response.error()));
});
