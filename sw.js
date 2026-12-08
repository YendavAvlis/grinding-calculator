'use strict';
const RELEASE='13.9.0';
const CACHE=`injustice-dashboard-v${RELEASE}-shell`;
const ROOT=new URL('./',self.location.href);
const url=p=>new URL(p,ROOT).href;
const INDEX=url('index.html');
const CORE=['runtime.js','style.css','script.js','tracker.js','charts.js','analytics.js','characters.js','synergy.js','supports.js','gears.js','loadouts.js','counters.js','performance.js','validation.js','promotions.js','resources.js','roster.js','advanced.js','workspace.js','ux-plus.js','intelligence.js','intelligence-ui.js','ledger.js','ledger-ui.js'].map(p=>url(`${p}?v=${RELEASE}`));
const D3=url(`vendor/d3.min.js?v=${RELEASE}`);
const ASSETS=[INDEX,...CORE,...['manifest.webmanifest','icon-192.png','icon-512.png','characters.json','synergy.json','supports.json','gears.json'].map(url)];
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(ASSETS.map(p=>new Request(p,{cache:'reload'})));
  try {await cache.add(new Request(D3,{cache:'reload'}));} catch {} // Native SVG fallback.
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  // Keep one previous release for already-open clients; never clear browser storage.
  const keys=(await caches.keys()).filter(k=>k.startsWith('injustice-dashboard-')&&k!==CACHE);
  await Promise.all(keys.slice(0,-1).map(k=>caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const req=event.request,u=new URL(req.url);
  if(u.origin!==ROOT.origin||!u.href.startsWith(ROOT.href))return;
  if(req.mode==='navigate'){
    event.respondWith((async()=>{
      try {const response=await fetch(req,{cache:'no-store'}); if(response.ok)return response;} catch {}
      return (await (await caches.open(CACHE)).match(INDEX))||Response.error();
    })());return;
  }
  if(ASSETS.includes(u.href)||u.href===D3){
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE), hit=await cache.match(u.href);
      if(hit)return hit;
      try{const response=await fetch(req,{cache:'reload'});if(response.ok)await cache.put(u.href,response.clone());return response;}catch{return Response.error();}
    })());return;
  }
  // A previous open tab may still request its versioned resources.
  if(u.searchParams.has('v'))event.respondWith((async()=>{const hit=await caches.match(req);if(hit)return hit;return fetch(req);})());
});
