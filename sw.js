// Tiene l'app sul telefono: si apre anche senza internet. Cambiando un file, aumentare VERSIONE.
const VERSIONE='reste-1',FILE=['./','dati.js','jspdf.js','icona.png','icona-512.png','manifest.webmanifest'];
addEventListener('install',e=>{e.waitUntil(caches.open(VERSIONE).then(c=>c.addAll(FILE.map(f=>new Request(f,{cache:'reload'})))));skipWaiting()});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('reste-')&&x!==VERSIONE).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(VERSIONE).then(async c=>(await c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true}))||fetch(e.request)))});
