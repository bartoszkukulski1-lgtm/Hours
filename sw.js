const CACHE='hours-tracker-v61';
const FILES=['./','./index.html','./manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('hours-tracker-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 if(e.request.mode==='navigate'){
 e.respondWith(fetch(e.request,{cache:'no-store'}).then(async response=>{if(!response.ok)throw Error('Network response');const c=await caches.open(CACHE);await c.put('./index.html',response.clone());return response;}).catch(async()=>await caches.match('./index.html')||await caches.match('./')||Response.error()));
 }else{e.respondWith(fetch(e.request).catch(async()=>await caches.match(e.request)||Response.error()));}
});