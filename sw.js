const C='carundy-m447-diag',F=['./','index.html','hero-art.png','fonts.js','online.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-1024.png','apple-touch-icon.png','icon-maskable-192.png','icon-maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{const get=f=>c.add(new Request(f,{cache:'reload'}));await get('index.html');await Promise.allSettled(F.map(get))}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('carundy')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
/* Newest copy when online; saved copy when offline or the network is slow */
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
if(/fonts\.js$/.test(q.url))return e.respondWith(caches.match(q,{ignoreSearch:true}).then(r=>r||fetch(q)));
const net=fetch(q).then(async r=>{if(r.ok)await(await caches.open(C)).put(q,r.clone());return r});
const old=()=>caches.match(q,{ignoreSearch:true}).then(r=>r||(q.mode==='navigate'?caches.match('index.html'):undefined));
e.waitUntil(net.catch(()=>{}));
e.respondWith(Promise.race([net,new Promise((_,no)=>setTimeout(no,3500))]).catch(()=>old().then(r=>r||net)))});
