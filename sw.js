/* APescanelloStretto – funzionamento senza rete.
   App e fondali: dalla cache, aggiornati in background.
   Dati meteo, mare, mareografi, Copernicus: prima la rete, se manca l'ultima risposta salvata.
   Mappe: le tessere già viste restano disponibili (massimo ~3000). */
const V='ms-v101',APP=['./','./index.html','./vecchia.html','./manifest.webmanifest','./icon-192.png','./fondali/fondali_fill.png','./fondali/prof.png','./fondali/isobate.json','./vincoli/traghetti.json','./vincoli/laghi.json','./vincoli/localita.json','./vincoli/refoli.json','./vincoli/navigazione.json',
 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js','https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V+'-app').then(c=>c.addAll(APP.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>!k.startsWith(V)).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const DATA=/overpass|open-meteo\.com|ioc-sealevelmonitoring|wmts\.marine\.copernicus|emodnet-bathymetry|raw\.githubusercontent/;
const TILE=/tile\.openstreetmap|arcgisonline|openseamap|ows\.emodnet|elevation-tiles-prod/;
async function trim(name,max){const c=await caches.open(name),k=await c.keys();for(let i=0;i<k.length-max;i++)await c.delete(k[i])}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=r.url;
 if(DATA.test(u)){e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V+'-data').then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(m=>m||Response.error())));return}
 if(TILE.test(u)){e.respondWith(caches.match(r).then(m=>(m&&!(m.type==='opaque'&&r.mode==='cors'))?m:fetch(r).then(res=>{const cp=res.clone();caches.open(V+'-tiles').then(c=>c.put(r,cp)).then(()=>trim(V+'-tiles',3000));return res})));return}
 if(r.mode==='navigate'||(u.startsWith(self.location.origin)&&/\.(html|webmanifest)$|\/$|refoli\.json$/.test(new URL(u).pathname))){e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(V+'-app').then(c=>c.put(r.mode==='navigate'&&/\/(index\.html)?$/.test(new URL(u).pathname)?'./index.html':r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'))));return}
 if(u.startsWith(self.location.origin)||/cdnjs|fonts\.g/.test(u)){e.respondWith(caches.match(r).then(m=>{const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(V+'-app').then(c=>c.put(r,cp))}return res}).catch(()=>m);return m||net}))}
});
