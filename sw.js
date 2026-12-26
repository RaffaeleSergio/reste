// Tiene l'app sul telefono: si apre anche senza internet.
// A ogni modifica aumentare il numero qui e in VER dentro index.html: devono essere uguali.
const VERSIONE='reste-14',FILE=['./','dati.js','jspdf.js','qr.js','icona.png','icona-512.png','manifest.webmanifest'];
async function installa(){
 const nuovi=await Promise.all(FILE.map(async f=>{const r=await fetch(f+'?v='+VERSIONE,{cache:'reload'});if(!r.ok)throw new Error(f);return[f,r]}));
 // se la pagina pubblicata e' ancora quella vecchia non installa: riprova alla prossima apertura
 if(!(await nuovi[0][1].clone().text()).includes("VER='"+VERSIONE+"'"))throw new Error('pagina non ancora aggiornata');
 const c=await caches.open(VERSIONE);await Promise.all(nuovi.map(([f,r])=>c.put(f,r)));await skipWaiting()}
addEventListener('install',e=>e.waitUntil(installa()));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('reste-')&&x!==VERSIONE).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(VERSIONE).then(async c=>(await c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true}))||fetch(e.request)))});
