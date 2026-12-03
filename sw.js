const CACHE='soro-mets-map-tiles-v1';
self.addEventListener('install',event=>{self.skipWaiting();});
self.addEventListener('activate',event=>{event.waitUntil(self.clients.claim());});
self.addEventListener('fetch',event=>{
  const u=new URL(event.request.url);
  const isTile=(u.hostname==='tile.openstreetmap.org'||u.hostname.endsWith('.tile.openstreetmap.org')) && event.request.method==='GET';
  if(!isTile)return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const cached=await cache.match(event.request);
    if(cached)return cached;
    try{const response=await fetch(event.request);if(response.ok)cache.put(event.request,response.clone());return response;}
    catch(err){return new Response('',{status:504,statusText:'Offline: kaardiplaat pole varem alla laaditud'});}
  })());
});
