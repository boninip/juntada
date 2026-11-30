/* V1.19.36 · Orden de la pantalla del organizador según el momento: antes de compartir, primero armar (nombre y horario, fecha, lugar, invitación, ajustes); cuando ya hay respuestas, Participantes y Actividad suben arriba. Solo mueve tarjetas que ya existen. */
(()=>{
'use strict';
const A=()=>document.getElementById('antes');
const q=(a,s)=>a.querySelector(':scope > '+s);
function tarjetas(a){
 const g=a.querySelector('details[data-fold="guests"]');const gc=g&&g.closest('.card');
 return {P:[gc,q(a,'#v117Activity')].filter(Boolean),
  base:[q(a,'.event-details-card'),q(a,'#organizerDates'),q(a,'#placesCard'),q(a,'#plazoCard'),q(a,'#invConfigCard'),q(a,'#ingCard')].filter(Boolean),
  fin:[q(a,'.organizer-actions'),q(a,'.event-share-btn')].filter(Boolean)};
}
const hayRespuestas=()=>{try{return typeof guestResponses!=='undefined'&&Object.keys(guestResponses||{}).length>0}catch(_){return false}};
let busy=false;
function ordenar(){
 const a=A();if(!a||busy)return;const t=tarjetas(a);
 const orden=hayRespuestas()?t.P.concat(t.base,t.fin):t.base.concat(t.P,t.fin);
 if(!orden.length)return;
 const lista=new Set(orden);let ref=null;
 for(const c of a.children){if(lista.has(c))break;ref=c}
 busy=true;
 let prev=ref;
 for(const n of orden){const sig=prev?prev.nextElementSibling:a.firstElementChild;if(sig!==n){if(prev)prev.after(n);else a.prepend(n)}prev=n}
 setTimeout(()=>{busy=false},0);
}
let tm=0;const dif=()=>{clearTimeout(tm);tm=setTimeout(ordenar,120)};
function iniciar(){const a=A();if(!a)return;new MutationObserver(dif).observe(a,{childList:true,subtree:true});dif()}
const go0=window.go;if(typeof go0==='function')window.go=function(id){const r=go0.apply(this,arguments);if(id==='event'){dif();setTimeout(ordenar,600);setTimeout(ordenar,1800)}return r};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar);else iniciar();
})();
