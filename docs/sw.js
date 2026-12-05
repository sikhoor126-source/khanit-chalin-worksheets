// Offline cache for คณิตชาลิน. Bump VERSION when files change.
const VERSION='kc-v5';
const FILES=["./","apple-touch-icon.png","exams/data.js","gen.js","gen2.js","gen3.js","helpers.js","icon-512.png","index.html","manifest.json","sets/p2/C1.js","sets/p2/G1.js","sets/p2/M1.js","sets/p2/P1.js","sets/p2/P2.js","sets/p2/T1.js","sets/p2/T2.js","sets/p2/T3.js","sets/p2/U1.js","sets/p3/C1.js","sets/p3/G1.js","sets/p3/M1.js","sets/p3/P1.js","sets/p3/P2.js","sets/p3/T1.js","sets/p3/T2.js","sets/p3/T3.js","sets/p3/U1.js","sets/p3/W1.js","sets/p3/W2.js","sets/p3/W3.js","sets/p3/W4.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{
  const u=e.request.url; if(r.ok||r.type==='opaque'){if(u.includes('fonts.g')||u.startsWith(self.location.origin)){const cp=r.clone();caches.open(VERSION).then(c=>c.put(e.request,cp));}}
  return r;}).catch(()=>caches.match('./'))));
});
