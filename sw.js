'use strict';
const CACHE='injustice-dashboard-v10.5.5-shell';
const ROOT=new URL('./',self.location.href).href;
const ASSETS=['index.html','style.css','script.js','tracker.js','charts.js','analytics.js','vendor/d3.min.js','manifest.webmanifest','icon-192.png','icon-512.png'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('injustice-dashboard-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;const url=new URL(event.request.url);if(url.origin!==self.location.origin||!url.href.startsWith(ROOT))return;const asset=event.request.mode==='navigate'?ASSETS[0]:ASSETS.find(p=>p===url.href);if(!asset)return;event.respondWith(fetch(event.request).then(async response=>{if(response.ok){const cache=await caches.open(CACHE);await cache.put(asset,response.clone());}return response;}).catch(async()=>await caches.match(asset)||Response.error()));});
