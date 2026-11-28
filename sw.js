// Shore Vis offline cache. Bump VERSION when files change.
const VERSION="shore-vis-v7";
const FILES=["./", "index.html", "manifest.webmanifest", "lib/leaflet.js", "lib/leaflet.css", "spots.json", "fish/bream.jpg", "fish/coraltrout.jpg", "fish/drummer.jpg", "fish/fish.json", "fish/flathead.jpg", "fish/groper.jpg", "fish/jack.jpg", "fish/kingfish.jpg", "fish/luderick.jpg", "fish/mackerel.jpg", "fish/parrotfish.jpg", "fish/queenfish.jpg", "fish/sweetlip.jpg", "fish/tailor.jpg", "fish/tarwhine.jpg", "fish/trevally.jpg", "fish/tuskfish.jpg", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "sat/area-brisbane.jpg", "sat/area-byron.jpg", "sat/area-gold.jpg", "sat/area-northern.jpg", "sat/area-sunshine.jpg", "sat/area-tweed.jpg", "sat/overview.jpg", "sat/sat.json", "sat/spot-angourie.jpg", "sat/spot-arkwright.jpg", "sat/spot-burleigh.jpg", "sat/spot-cabarita.jpg", "sat/spot-cartwright.jpg", "sat/spot-evans.jpg", "sat/spot-fingal.jpg", "sat/spot-flatrock.jpg", "sat/spot-hastings.jpg", "sat/spot-lennox.jpg", "sat/spot-lookout.jpg", "sat/spot-moffat.jpg", "sat/spot-mudjimba.jpg", "sat/spot-narrowneck.jpg", "sat/spot-noosa.jpg", "sat/spot-seaway.jpg", "sat/spot-snapper.jpg", "sat/spot-stumers.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return; // live forecasts and fonts go straight to the network
  // app files: network first so updates show up, cache when offline
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{const c=r.clone();caches.open(VERSION).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html"))));
});
