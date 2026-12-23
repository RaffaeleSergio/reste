// Dati salvati sul telefono (localStorage), un documento per chiave
{
const PRE='reste:',err=c=>Object.assign(new Error(c),{code:c});
const ogg=v=>v&&typeof v==='object'&&!Array.isArray(v);
const unisci=(a,b)=>{const o={...(ogg(a)?a:{})};for(const k of Object.keys(b))if(k!=='__proto__')o[k]=ogg(b[k])?unisci(o[k],b[k]):b[k];return o};
const leggi=p=>{const t=localStorage.getItem(PRE+p);return t?JSON.parse(t):undefined};
const chiavi=()=>{const a=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(PRE))a.push(k.slice(PRE.length))}return a.sort()};
const vivi=new Set(),agg=c=>{for(const l of vivi)if(!c||l.c===c)l.leggi()};
addEventListener('storage',()=>agg());
const db={
 doc:p=>{const scrivi=async d=>{try{localStorage.setItem(PRE+p,JSON.stringify(unisci(leggi(p),d)))}catch{throw err('quota_exceeded')}agg(p.slice(0,p.lastIndexOf('/')))};
  return{get:async()=>{const d=leggi(p);return{exists:!!d,data:()=>d}},set:scrivi,update:scrivi}},
 collection:c=>({onSnapshot(f){const l={c,leggi(){const docs=chiavi().filter(k=>k.startsWith(c+'/')&&!k.slice(c.length+1).includes('/')).map(k=>{const d=leggi(k);return{id:k.slice(c.length+1),exists:true,data:()=>d}});
   f({docs,empty:!docs.length,size:docs.length,metadata:{fromCache:false,hasPendingWrites:false}})}};
  vivi.add(l);setTimeout(()=>vivi.has(l)&&l.leggi());return()=>vivi.delete(l)}})};
// foglio di condivisione dell'iPhone; dove manca, scarica il file
async function condividi(file){
 if(navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});return}catch(e){if(e.name==='AbortError')throw err('declined')}}
 const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}
window.claude={use:async n=>({db,downloads:{save:({filename,data})=>condividi(new File([data],filename,{type:'application/pdf'}))}})[n]??null};
window.telefono={condividi,
 tutto:()=>Object.fromEntries(chiavi().map(k=>[k,leggi(k)])),
 sostituisci(d){const prima=chiavi().map(k=>[k,localStorage.getItem(PRE+k)]);
  try{for(const[k]of prima)localStorage.removeItem(PRE+k);for(const[k,v]of Object.entries(d))localStorage.setItem(PRE+k,JSON.stringify(v))}
  catch(e){for(const k of chiavi())localStorage.removeItem(PRE+k);for(const[k,v]of prima)localStorage.setItem(PRE+k,v);throw e}}};
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
