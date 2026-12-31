/* 오늘의 요리: 인터넷이 없어도 열리게 하는 파일.
   앱 파일은 항상 서버에서 최신을 먼저 확인하고(안 되면 저장된 것),
   그림(img/)은 한 번 받으면 폰에 저장해 두고 바로 보여줍니다. */
const C="oneul-v3",IMG="oneul-img-v1",CORE=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./apple-touch-icon.png","./img/ui/yuki-peek.webp"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:"no-cache"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==IMG).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const cacheFirst=(r,name)=>caches.open(name).then(c=>c.match(r).then(m=>m||fetch(r).then(n=>{if(n.ok||n.type==="opaque")c.put(r,n.clone());return n})));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(cacheFirst(r,C));return}
  if(u.origin!==location.origin)return;
  if(u.pathname.includes("/img/")){e.respondWith(cacheFirst(r,IMG));return}
  e.respondWith(fetch(r.url,{cache:"no-cache"}).then(n=>{if(n.ok){const cp=n.clone();caches.open(C).then(c=>c.put(r,cp))}return n}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match("./index.html"))))});
