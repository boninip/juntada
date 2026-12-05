/* V1.19.47 · Pulido de UX (propuesta del 2026-12-03 aprobada por Pau). Solo interfaz: no toca datos ni el servidor. */
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* B1 aviso arriba (no tapa botones) · B3 Compartir primero · B4 contraste de textos secundarios */
const st=document.createElement('style');st.id='pulido-v11947';
st.textContent=
'.toast{top:76px!important;bottom:auto!important}'+
'#share .pad{display:flex;flex-direction:column}#share .pad>*{order:3}#share .pad>h1,#share .pad>.sub:first-of-type{order:0}'+
'#share .pad>.btn{order:1;margin:0 0 10px}#share .pad>.btn:nth-of-type(1){margin-top:6px}'+
'#event .sub,#event .field-hint,#invite .field-hint,#invite .sub{color:#4a666e!important}#event .sub{font-size:13px!important}'+
'html[data-eff="dark"] #event .sub,html[data-eff="dark"] #event .field-hint,html[data-eff="dark"] #invite .field-hint,html[data-eff="dark"] #invite .sub{color:#a9c4ca!important}'+
'#event .hdr-share{border:0;background:transparent;color:#1f5f6b;padding:8px;display:inline-flex;align-items:center;min-width:44px;min-height:44px;justify-content:center;margin-left:auto}'+
'html[data-eff="dark"] #event .hdr-share{color:#6fb8c4}'+
'#invite .rsvp button{min-height:52px;font-size:14px;background:#fff!important;border:1.5px solid #8db5bd!important;color:#1f5f6b!important;transition:background .15s,color .15s}'+
'#invite .rsvp button.on{background:#1f5f6b!important;border-color:#1f5f6b!important;color:#fff!important}'+
'#invite > .pad > h1,#invite .guest-title{font-size:30px!important;font-weight:800!important;line-height:1.1!important;letter-spacing:-.01em}'+
'.v1178-add-row button{width:auto!important}'+
'button:focus:not(:focus-visible),a:focus:not(:focus-visible){outline:none}'+
'#pulidoSig{margin:14px 0 0;display:grid;gap:8px}#pulidoSig .btn{margin:0}#pulidoSig h3{margin:0;font-size:14px}';
document.head.appendChild(st);
const t=$('toast');if(t){t.setAttribute('role','status');t.setAttribute('aria-live','polite')}

/* Botón de compartir en el encabezado del plan (antes solo estaba al final de la pantalla) */
function headerShare(){
 const h=document.querySelector('#event > header');if(!h||h.querySelector('.hdr-share'))return;
 const b=document.createElement('button');b.type='button';b.className='hdr-share';b.setAttribute('aria-label','Compartir invitación');b.title='Compartir invitación';
 b.innerHTML='<span data-icon="share-2"></span>';
 b.onclick=()=>{if(typeof go==='function')go('share')};
 h.appendChild(b);if(typeof renderIcons==='function')renderIcons();
}


/* Esqueleto del plan mientras se arma + tope de espera de 2,5 s (el plan sale cuando termina de cargar, no antes: sin saltos de secciones) */
if(window.JUNTADA_HOLD_MAX==null)window.JUNTADA_HOLD_MAX=2500;
const sk=document.createElement('style');sk.id='pulido-sk';
sk.textContent='#evSk{height:0;position:relative;display:none}#evSk div{position:absolute;top:0;left:0;right:0}#evSk i{display:block;height:66px;border-radius:16px;margin:0 0 12px;background:linear-gradient(90deg,#e6eeee,#f3f7f7,#e6eeee);background-size:200% 100%;animation:evSk 1.1s linear infinite}#evSk i:nth-child(2){opacity:.8}#evSk i:nth-child(3){opacity:.6}#evSk i:nth-child(4){opacity:.4}@keyframes evSk{to{background-position:-200% 0}}#event .pad:has(#antes.fl-hold) #evSk{display:block}@media(prefers-reduced-motion:reduce){#evSk i{animation:none}}';
document.head.appendChild(sk);
function esqueleto(){const a=$('antes');if(!a||$('evSk'))return;const d=document.createElement('div');d.id='evSk';d.setAttribute('aria-hidden','true');d.innerHTML='<div><i></i><i></i><i></i><i></i></div>';a.parentNode.insertBefore(d,a)}

/* B2 siguiente paso del invitado */
const pad=n=>String(n).padStart(2,'0');
function fechaEvento(){
 try{
  const s=window.saved||(typeof saved!=='undefined'?saved:null);if(!s)return null;
  let d=s.dateMode==='vote'?(typeof confirmedDate!=='undefined'?confirmedDate:''):s.date;
  d=String(d||'').slice(0,10);if(!/^\d{4}-\d\d-\d\d$/.test(d))return null;
  return {d,h:/^\d\d:\d\d/.test(s.time||'')?String(s.time).slice(0,5):'',name:s.name||'Juntada',place:s.place||''};
 }catch(_){return null}
}
function ics(ev){
 const ymd=ev.d.replace(/-/g,'');const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Juntada//ES','BEGIN:VEVENT','UID:'+ymd+(ev.h||'')+'-'+Math.random().toString(36).slice(2,8)+'@juntada'];
 const now=new Date();L.push('DTSTAMP:'+now.getUTCFullYear()+pad(now.getUTCMonth()+1)+pad(now.getUTCDate())+'T'+pad(now.getUTCHours())+pad(now.getUTCMinutes())+'00Z');
 if(ev.h){const [H,M]=ev.h.split(':').map(Number);const f=new Date(ev.d+'T'+ev.h+':00');const e=new Date(f.getTime()+2*3600e3);
  L.push('DTSTART:'+ymd+'T'+pad(H)+pad(M)+'00','DTEND:'+e.getFullYear()+pad(e.getMonth()+1)+pad(e.getDate())+'T'+pad(e.getHours())+pad(e.getMinutes())+'00')}
 else{const e=new Date(ev.d+'T12:00:00');e.setDate(e.getDate()+1);L.push('DTSTART;VALUE=DATE:'+ymd,'DTEND;VALUE=DATE:'+e.getFullYear()+pad(e.getMonth()+1)+pad(e.getDate()))}
 const x=s=>String(s).replace(/[\;,]/g,m=>'\\'+m).replace(/\r?\n/g,'\\n');
 L.push('SUMMARY:'+x(ev.name));if(ev.place)L.push('LOCATION:'+x(ev.place));L.push('END:VEVENT','END:VCALENDAR');
 return L.join('\r\n');
}
function bajarIcs(){
 const ev=fechaEvento();if(!ev){if(typeof toast==='function')toast('Todavía no hay fecha confirmada');return}
 const blob=new Blob([ics(ev)],{type:'text/calendar;charset=utf-8'});const a=document.createElement('a');
 a.href=URL.createObjectURL(blob);a.download='juntada.ics';document.body.appendChild(a);a.click();
 setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);
}
function siguiente(att){
 const inv=$('invite');if(!inv)return;
 let b=$('pulidoSig');
 if(!b){b=document.createElement('div');b.id='pulidoSig';
  const tm=$('temaInv');const ancla=(tm&&tm.dataset.tema)?tm:(document.querySelector('#invite .rsvp-section')||tm||document.querySelector('#invite .guest-identity'));
  if(!ancla||!ancla.parentNode)return;ancla.parentNode.insertBefore(b,ancla.nextSibling)}
 const cal=(att!=='No voy')&&fechaEvento();
 b.innerHTML='<h3>¿Y ahora?</h3>'+
  (cal?'<button type="button" class="btn secondary" id="pulidoCal">Agregar al calendario</button>':'')+
  '<button type="button" class="btn secondary" id="pulidoComp">Compartir con otros</button>'+
  '<a class="btn outline" id="pulidoProp" href="'+esc(location.pathname)+'" style="text-align:center;text-decoration:none">Organizá tu propia juntada</a>';
 const c=$('pulidoCal');if(c)c.onclick=bajarIcs;
 $('pulidoComp').onclick=()=>{if(typeof shareCurrentInvitation==='function')shareCurrentInvitation()};
}
const NORM={'Tal vez':'Aún no sé','No puedo':'No voy'};
function hook(){
 const prev=window.saveGuestProgress;
 if(typeof prev==='function'&&!prev.__p47){
  const w=function(u){const r=prev.apply(this,arguments);try{if(u&&u.attendance)siguiente(NORM[u.attendance]||u.attendance)}catch(_){}return r};
  w.__p47=true;window.saveGuestProgress=w;
 }
}
function previo(){
 try{const c=new URLSearchParams(location.search).get('invite');if(!c)return;
  const s=JSON.parse(localStorage.getItem('juntada_guest_progress_'+c)||'null');
  if(s&&s.attendance&&s.name)siguiente(NORM[s.attendance]||s.attendance)}catch(_){}
}

/* P1 una sola consulta por lectura repetida · P2 mostrar lo último conocido al instante y revalidar atrás.
   Seguridad: cualquier escritura vacía todo; el servidor sigue siendo la fuente (la caché es solo de memoria, 5 min). */
const LEE=new Set(['juntada_ver','juntada_ver_organizador','juntada_respuestas_organizador','juntada_votos_organizador','juntada_asistentes','juntada_solicitudes','juntada_mis_eventos','juntada_mis_invitaciones','juntada_coorganizadores']);
const SWR=new Set(['juntada_respuestas_organizador','juntada_votos_organizador','juntada_ver_organizador','juntada_asistentes','juntada_solicitudes','juntada_coorganizadores']);
const CORTA=window.JUNTADA_READ_REUSE||2000;
const TTL=window.JUNTADA_SWR_TTL||300000;
const vuelo=new Map(),cache=new Map();
/* lo último conocido también se guarda en este dispositivo (6 h) para abrir el plan al instante; las claves van en hash (no llevan el código del organizador) */
let ep=0,entrada=0;
/* lo guardado solo se muestra primero al ENTRAR a un plan; los chequeos de novedades (campanita, actualizar) siempre piden datos frescos */
const entrando=()=>Date.now()-entrada<1500;
const esSWR=fn=>entrando()&&(SWR.has(fn)||(fn==='juntada_ver'&&typeof isGuestLink!=='undefined'&&!isGuestLink));
const LSP='juntada_swr_',LSTTL=6*3600e3;
const hash=t=>{let h=5381;for(let i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))|0;return (h>>>0).toString(36)+t.length.toString(36)};
const leerLS=(k,fn)=>{if(!esSWR(fn))return null;try{const r=JSON.parse(localStorage.getItem(LSP+hash(k))||'null');if(r&&r.k===hash(k)&&Date.now()-r.t<LSTTL)return {t:r.t,j:r.j}}catch(_){}return null};
const guardarLS=(k,fn,j)=>{if(!esSWR(fn))return;try{localStorage.setItem(LSP+hash(k),JSON.stringify({k:hash(k),t:Date.now(),j}))}catch(_){}};
const purgarLS=()=>{try{Object.keys(localStorage).filter(x=>x.startsWith(LSP)).forEach(x=>localStorage.removeItem(x))}catch(_){}};
let refrescar=null;
const quien=()=>{try{return typeof pintoBearer==='function'&&pintoBearer()?'u':'a'}catch(_){return 'a'}};
function refresco(){
 clearTimeout(refrescar);
 refrescar=setTimeout(()=>{const e=$('event');if(e&&e.classList.contains('active')&&typeof loadResponses==='function')loadResponses()},120);
}
const limpiar=()=>{cache.clear();vuelo.clear()};
['visibilitychange','focus','online','pageshow'].forEach(e=>{(e==='visibilitychange'?document:window).addEventListener(e,limpiar,true)});
function instalar(){
 const r0=window.rpc;if(typeof r0!=='function'||r0.__p47)return;
 const w=function(fn,args){
  if(!LEE.has(fn)){if(/^juntada_/.test(String(fn))){ep++;vuelo.clear();cache.clear();purgarLS()}return r0.apply(this,arguments)}
  const k=fn+'|'+quien()+'|'+JSON.stringify(args||{});
  let hit=cache.get(k);if(!hit){const l=leerLS(k,fn);if(l){hit=l;cache.set(k,{t:l.t,j:l.j})}}
  const pedir=(bg)=>{
   let p=vuelo.get(k);
   if(!p){window.__juntadaBg=!!bg;try{p=r0.call(this,fn,args)}finally{window.__juntadaBg=false}vuelo.set(k,p);
    const lim=()=>{if(vuelo.get(k)===p)vuelo.delete(k)};p.then(lim,lim)}
   return p;
  };
  if(hit&&Date.now()-hit.t<CORTA)return Promise.resolve(JSON.parse(hit.j));
  if(window.JUNTADA_SWR!==false&&hit&&esSWR(fn)&&Date.now()-hit.t<TTL){
   const e0=ep;pedir(true).then(d=>{if(e0!==ep)return;const j=JSON.stringify(d);const cur=cache.get(k);cache.set(k,{t:Date.now(),j,d});guardarLS(k,fn,j);if(cur&&cur.j!==j)refresco()},()=>{});
   return Promise.resolve(JSON.parse(hit.j));
  }
  const e1=ep;return pedir(false).then(d=>{if(e1===ep){const j=JSON.stringify(d);cache.set(k,{t:Date.now(),j,d});guardarLS(k,fn,j)}return d});
 };
 w.__p47=true;window.rpc=w;
 /* actualizar a mano (fuera de la entrada al plan) siempre pide datos frescos */
 const ra=window.refreshOrganizer;if(typeof ra==='function'&&!ra.__p47){const q=function(){if(!entrando()){cache.clear();vuelo.clear()}return ra.apply(this,arguments)};q.__p47=true;window.refreshOrganizer=q}
}

function envolverEntrada(){const o=window.openJuntada;if(typeof o!=='function'||o.__p47)return;const w=function(){entrada=Date.now();return o.apply(this,arguments)};w.__p47=true;window.openJuntada=w}
function proxima(){
 if(window.JUNTADA_PROXIMA===false)return;
 const h=document.getElementById('home');if(!h)return;
 const lista=h.querySelector('.juntada-home-list');if(!lista)return;
 let prev=document.getElementById('pulidoProx');
 let all=[];try{all=(typeof getJuntadas==='function'?getJuntadas():[])}catch(e){}
 const hoy=new Date();hoy.setHours(0,0,0,0);
 let mejor=null;
 for(const x of all){
  if(!x||!x.id||!x.saved||!x.saved.name||!x.saved.date||x.cancelada)continue;
  const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(x.saved.date);if(!m)continue;
  const d=new Date(+m[1],+m[2]-1,+m[3]);if(isNaN(d)||d<hoy)continue;
  if(!mejor||d<mejor.d)mejor={x,d};
 }
 if(!mejor){if(prev)prev.remove();return}
 const dias=Math.round((mejor.d-hoy)/86400000);
 const cuando=dias===0?'Hoy':dias===1?'Mañana':'En '+dias+' días';
 const f=mejor.d.toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'});
 const hora=mejor.x.saved.time||mejor.x.saved.hora||'';
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const html='<span class="px-k">'+cuando+(mejor.x.suspendida?' · En pausa':'')+'</span><strong>'+esc(mejor.x.saved.name)+'</strong><small>'+esc(f.charAt(0).toUpperCase()+f.slice(1))+(hora?' · '+esc(hora)+' h':'')+(mejor.x.saved.place?' · '+esc(mejor.x.saved.place):'')+'</small>';
 if(!prev){prev=document.createElement('button');prev.type='button';prev.id='pulidoProx';prev.setAttribute('aria-label','Abrir tu próxima juntada');lista.insertBefore(prev,lista.firstChild)}
 prev.dataset.id=mejor.x.id;prev.innerHTML=html;
 prev.onclick=()=>{try{openJuntada(mejor.x.id)}catch(e){}};
}
function estiloProxima(){if(document.getElementById('pulidoProxCss'))return;const s=document.createElement('style');s.id='pulidoProxCss';s.textContent='#pulidoProx{display:flex;flex-direction:column;align-items:flex-start;gap:3px;width:100%;text-align:left;background:linear-gradient(135deg,#1f5f6b,#2b7f8c);color:#fff;border:0;border-radius:18px;padding:16px 18px;margin:0 0 14px;min-height:88px;box-shadow:0 6px 18px #1f5f6b33}#pulidoProx .px-k{font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#bfe6ec}#pulidoProx strong{font-size:20px;line-height:1.2;color:#fff}#pulidoProx small{font-size:14px;color:#e4f4f6}';document.head.appendChild(s)}
function envolverGo(){const g=window.go;if(typeof g!=='function'||g.__px)return;const w=function(id){const r=g.apply(this,arguments);if(id==='home')try{proxima()}catch(e){}return r};w.__px=true;window.go=w}
const ini=()=>{estiloProxima();envolverGo();setTimeout(proxima,50);envolverEntrada();instalar();headerShare();esqueleto();hook();setTimeout(previo,900)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ini);else ini();
window.__juntadaPulido47={siguiente,ics,fechaEvento};
})();
