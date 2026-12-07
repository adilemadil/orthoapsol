const C='orthoapsol-v5';
const FILES=["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./b01.json", "./b02.json", "./b03.json", "./b04.json", "./b05.json", "./b06.json", "./b07.json", "./b08.json", "./b09.json", "./b10.json", "./b11.json", "./b12.json", "./b13.json", "./b14.json", "./b15.json", "./b16.json", "./b17.json", "./b18.json", "./b19.json", "./b20.json", "./b21.json", "./b22.json", "./b23.json", "./b24.json", "./b25.json", "./b26.json", "./b27.json", "./b28.json", "./b29.json", "./b30.json", "./b31.json", "./b32.json"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
    const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res;
  }).catch(()=>caches.match('./index.html'))));
});
