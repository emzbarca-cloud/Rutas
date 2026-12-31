const CACHE='rutas-emz-shell-v13';
const CORE=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-512-maskable.png'];
const CDN=[
'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js',
'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css',
'https://cdnjs.cloudflare.com/ajax/libs/leaflet.markercluster/1.5.3/leaflet.markercluster.js',
'https://cdnjs.cloudflare.com/ajax/libs/leaflet.markercluster/1.5.3/MarkerCluster.css',
'https://cdnjs.cloudflare.com/ajax/libs/leaflet.markercluster/1.5.3/MarkerCluster.Default.css',
'https://unpkg.com/leaflet-rotate@0.6.2/dist/leaflet-rotate.js',
'https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.js',
'https://unpkg.com/maplibre-gl@5.24.0/dist/maplibre-gl.css',
'https://unpkg.com/@maplibre/maplibre-gl-leaflet@0.1.4/leaflet-maplibre-gl.js',
'https://unpkg.com/pmtiles@4.5.0/dist/pmtiles.js',
'https://unpkg.com/@protomaps/basemaps@5.7.2/dist/basemaps.js'
];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);await cache.addAll(CORE);
 // CDN assets are optional for install; once successfully fetched they remain available offline.
 await Promise.all(CDN.map(async url=>{try{const r=await fetch(url,{mode:'cors',cache:'reload'});if(r.ok)await cache.put(url,r)}catch{}}));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('rutas-emz-shell-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;const url=new URL(req.url);const base=new URL(self.registration.scope);
 const isCdn=CDN.includes(url.href);
 const isMapAsset=url.hostname==='protomaps.github.io'&&url.pathname.startsWith('/basemaps-assets/');
 if(url.origin!==self.location.origin&&!isCdn&&!isMapAsset)return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);const hit=await cache.match(req);if(hit)return hit;try{const response=await fetch(req);if(response.ok&&(url.origin===self.location.origin||isCdn||isMapAsset))cache.put(req,response.clone());return response}catch{if(req.mode==='navigate')return (await cache.match('./index.html'))||Response.error();return Response.error()}})());
});
