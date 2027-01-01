const C='qaima-8113578146',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','data.enc'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
/* نافذة مفتوحة على نسخة قديمة لا تعرف هذه الرسالة: يُعاد تحميلها من هنا */
const tell=c=>new Promise(ok=>{const m=new MessageChannel,t=setTimeout(()=>ok(c.navigate(c.url).catch(()=>{})),1500);m.port1.onmessage=()=>{clearTimeout(t);ok()};c.postMessage({qaima:'8113578146'},[m.port2])});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>{const old=k.filter(x=>x.startsWith('qaima-')&&x!==C);return Promise.all(old.map(x=>caches.delete(x))).then(()=>clients.claim()).then(()=>old.length?clients.matchAll({type:'window'}):[]).then(a=>{a.forEach(tell)})})));
/* الصفحة والبيانات من الشبكة أوّلًا لتصل أحدث نسخة عند الفتح، ومن الجهاز إن غاب الاتّصال أو تأخّر */
const net=(u,ms)=>caches.match(u).then(c=>{const n=fetch(u,{cache:'no-cache'}).then(r=>r.ok?r:c||r);return c?Promise.race([n.catch(()=>c),new Promise(z=>setTimeout(()=>z(c),ms))]):n});
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(e.request.mode==='navigate'?net('./',2500):u.pathname.endsWith('/data.enc')?net('data.enc',6000):caches.match(e.request).then(r=>r||fetch(e.request)))});
