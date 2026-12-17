const V='scuola-facile-v2-0';
const CORE=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const store=(r,res)=>{if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res};
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 if(u.origin===location.origin){
  // Pagina e file dell'app: prima la rete (così gli aggiornamenti arrivano), poi la copia salvata se sei offline.
  e.respondWith(fetch(r).then(res=>store(r,res)).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));
 }else if(u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/')){
  // Librerie Firebase: salvate la prima volta, poi disponibili anche offline.
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>store(r,res))));
 }
});
