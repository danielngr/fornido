const C='fornido-a797e80a',A=["index.html", "three.min.js", "GLTFLoader.js", "forja_body.glb", "lib.json", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-180.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./'].concat(A))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put('./',k));return r}).catch(()=>caches.match('./')));return}
 e.respondWith(caches.match(q).then(m=>m||fetch(q).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(q,k));return r})))});
