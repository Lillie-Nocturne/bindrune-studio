const CACHE='bindrune-studio-2026-12-05-v1';
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 const shell=new URL('./',self.registration.scope);
 await c.add(new Request(shell,{cache:'reload',credentials:'same-origin'}));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('bindrune-studio-')&&k!==CACHE)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||event.request.mode!=='navigate'||new URL(event.request.url).origin!==location.origin)return;
 event.respondWith((async()=>{
  try{return await fetch(event.request);}catch(err){
   const cached=await (await caches.open(CACHE)).match(new URL('./',self.registration.scope));
   return cached||Response.error();
  }
 })());
});
