// Portée du dépôt seulement. Aucune réponse du service Google ni photo privée.
const ROOT = new URL('./', self.location);
const PREFIX = 'p2-static:' + ROOT.pathname + ':';
const CACHE = PREFIX + '6';
const page = new URL('index.html', ROOT).href;
const urls = ['index.html','icone.png','style-6.css',
  ...['devant.webp','dos.webp','face.webp','profil.webp','grain.webp','repos.webp',
      'archivo.woff2','manrope.woff2',...Array.from({length:4},(_,i)=>'tour/corps6-'+i+'.webp'),...Array.from({length:4},(_,i)=>'tour/zones6-'+i+'.png')].map(n=>'assets/'+n)
].map(n=>new URL(n,ROOT).href);
// Vues nettes : gardées au premier affichage, pas téléchargées d'avance.
const nettes = Array.from({length:92},(_,i)=>new URL('assets/tour/net6-'+i+'.webp',ROOT).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith(PREFIX)&&name!==CACHE)await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  url.hash='';url.search='';
  const key=url.href===ROOT.href?page:url.href;
  if(!urls.includes(key)&&!nettes.includes(key))return;
  const cache=caches.open(CACHE);
  const remote=fetch(req).then(async response=>{
    if(response.ok&&!response.redirected)await (await cache).put(key,response.clone()).catch(()=>{});
    return response;
  });
  event.waitUntil(remote.catch(()=>{}));
  event.respondWith((async()=>{
    const copy=await (await cache).match(key);
    if(!copy)return remote;
    if(key!==page&&req.cache!=='reload')return copy;
    return Promise.race([remote.then(r=>r.ok?r:copy,()=>copy),new Promise(resolve=>setTimeout(()=>resolve(copy),4000))]);
  })());
});
