// Tiene l'app sul telefono: si apre anche senza internet.
// A ogni modifica aumentare il numero qui e in VER dentro index.html: devono essere uguali.
const VERSIONE='reste-28',FILE=['./','dati.js','manifest.webmanifest'];
// File pesanti che non cambiano: si scaricano una volta sola. Se uno cambia, aumentare il numero di FISSI.
const FISSI='fissi-1',PESANTI=['jspdf.js','qr.js','icona.png','icona-512.png'],VECCHIE=['reste-15','reste-14','reste-13'];
async function scarica(f,v){const r=await fetch(f+'?v='+v,{cache:'reload'});if(!r.ok)throw new Error(f);return r}
async function pesante(c,f){if(await c.match(f))return;
 if(FISSI==='fissi-1')for(const v of VECCHIE)if(await caches.has(v)){const r=await(await caches.open(v)).match(f);if(r)return c.put(f,r)}
 await c.put(f,await scarica(f,FISSI))}
async function installa(){
 const nuovi=await Promise.all(FILE.map(async f=>[f,await scarica(f,VERSIONE)]));
 // se la pagina pubblicata e' ancora quella vecchia non installa: riprova alla prossima apertura
 if(!(await nuovi[0][1].clone().text()).includes("VER='"+VERSIONE+"'"))throw new Error('pagina non ancora aggiornata');
 const p=await caches.open(FISSI);await Promise.all(PESANTI.map(f=>pesante(p,f)));
 const c=await caches.open(VERSIONE);await Promise.all(nuovi.map(([f,r])=>c.put(f,r)));await skipWaiting()}
addEventListener('install',e=>e.waitUntil(installa()));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^(reste|fissi)-/.test(x)&&x!==VERSIONE&&x!==FISSI).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith((async()=>{const q=e.request.mode==='navigate'?'./':e.request,o={ignoreSearch:true};
  return(await(await caches.open(VERSIONE)).match(q,o))||(await(await caches.open(FISSI)).match(q,o))||fetch(e.request)})())});
