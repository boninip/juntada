/* V1.18.8 · Plazo de votación y recordatorios. El servidor decide (hora del servidor); acá solo se muestra y se pide. */
(()=>{
'use strict';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let skew=0; // servidor - reloj local, en ms
const sync=ahora=>{const t=Date.parse(ahora);if(!isNaN(t))skew=t-Date.now()};
const nowS=()=>Date.now()+skew;
const fmt=iso=>new Date(iso).toLocaleString('es-AR',{weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
function resta(iso){
 const ms=Date.parse(iso)-nowS();if(ms<=0)return null;
 const m=Math.floor(ms/6e4),h=Math.floor(m/60),d=Math.floor(h/24);
 if(d>=2)return d+' días';if(h>=2)return h+' horas';if(h>=1)return '1 hora';return Math.max(1,m)+' minutos';
}
function estado(d){
 if(!d||!d.votacion_hasta)return null;
 if(d.ahora)sync(d.ahora);
 const r=resta(d.votacion_hasta);
 return r?{abierta:true,texto:'La votación cierra en '+r+' ('+fmt(d.votacion_hasta)+').'}:{abierta:false,texto:'La votación cerró el '+fmt(d.votacion_hasta)+'. Decide quien organiza.'};
}
/* ---------- Invitado ---------- */
let invDatos=null;
function pintarInvitado(){
 const sec=document.getElementById('invite');if(!sec)return;
 let n=document.getElementById('plazoInvitado');
 const e=estado(invDatos);
 if(!e){if(n)n.remove();return}
 if(!n){n=document.createElement('div');n.id='plazoInvitado';n.setAttribute('role','status');n.style.cssText='margin:12px 0;padding:12px 14px;border-radius:14px;font-weight:600';const pad=sec.querySelector('.pad');(pad||sec).prepend(n)}
 n.dataset.e=e.abierta?'a':'c';n.textContent=e.texto;n.style.background=e.abierta?'#eafaff':'#fff1e6';n.style.color=e.abierta?'#1f5f6b':'#8a4a12';
 if(!e.abierta&&invDatos.ya_vote===false)n.textContent+=' No llegaste a votar.';
}
async function cargarInvitado(){
 const code=new URLSearchParams(location.search).get('invite');if(!code||typeof rpc!=='function')return;
 try{invDatos=await rpc('juntada_ver',{p_codigo:code});pintarInvitado();setInterval(pintarInvitado,6e4)}catch(_){}
}
/* ---------- Organizador ---------- */
let orgDatos=null;
const link=()=>window.juntadaLinkInvitacion(remoteEvent.codigo||'');
function textoRecordar(){
 const nom=(typeof saved!=='undefined'&&saved.name)||'la juntada';
 const h=orgDatos&&orgDatos.votacion_hasta&&!orgDatos.votacion_cerrada?' Se puede votar hasta el '+fmt(orgDatos.votacion_hasta)+'.':'';
 return 'Te recuerdo votar en «'+nom+'».'+h;
}
function card(){
 let c=document.getElementById('plazoCard');
 if(!c){const a=document.querySelector('#event .organizer-actions');if(!a)return null;c=document.createElement('div');c.id='plazoCard';c.className='card organizer-collapsible';a.before(c)}
 return c;
}
(function(){if(document.getElementById('plazo-css-v11932'))return;const st=document.createElement('style');st.id='plazo-css-v11932';st.textContent='.ic-ico-row{display:flex;gap:10px}.ic-ico{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:12px 4px;min-height:68px;border:1.5px solid var(--borde,#c9d6d8);border-radius:14px;background:transparent;color:var(--navy,#1f5f6b);font:inherit;font-size:13px;font-weight:600;text-decoration:none;cursor:pointer}.ic-ico:active{transform:scale(.97)}.ic-ico:focus-visible{outline:3px dashed var(--primario,#1f5f6b);outline-offset:2px}#plazoCard details.plz{margin:0;border-top:0}#plazoCard details.plz>summary{min-height:47px}';document.head.appendChild(st)})();
const ICO={share:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.7l7.4-4.3M8.3 13.3l7.4 4.3"/></svg>',link:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1"/></svg>',mail:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>'};
function inyectarRecordar(){
 const pad=document.querySelector('#share .pad');if(!pad)return;
 const viejo=document.getElementById('recShareBox');if(viejo)viejo.remove();
 if(!document.getElementById('plazoCard')||typeof orgDatos==='undefined'||!orgDatos)return;
 const b=document.createElement('div');b.id='recShareBox';b.className='card';b.style.marginTop='16px';
 b.innerHTML='<h3 style="margin:0 0 4px">Recordar a quienes no usan Pintó</h3><p class="sub" style="margin:0 0 10px">Mandales un recordatorio para que voten. A quienes dijeron «Voy» con Pinto ID les avisamos solos.</p>'
  +'<div class="ic-ico-row"><button type="button" class="ic-ico" id="recCompartir">'+ICO.share+'<span>Compartir</span></button><button type="button" class="ic-ico" id="recCopiar">'+ICO.link+'<span>Copiar link</span></button><a class="ic-ico" id="recMail" href="#">'+ICO.mail+'<span>Por mail</span></a></div><p class="field-hint" id="recMsg" role="status"></p>';
 pad.append(b);
 const rmsg=x=>{b.querySelector('#recMsg').textContent=x};const t=textoRecordar();
 b.querySelector('#recMail').href='mailto:?subject='+encodeURIComponent('Recordatorio: votá en la juntada')+'&body='+encodeURIComponent(t+'\n'+link());
 b.querySelector('#recCompartir').onclick=async()=>{try{if(navigator.share)await navigator.share({text:t,url:link()});else{await navigator.clipboard.writeText(t+' '+link());rmsg('Tu navegador no comparte: copié el mensaje.')}}catch(_){}};
 b.querySelector('#recCopiar').onclick=async()=>{try{await navigator.clipboard.writeText(t+' '+link());rmsg('Link copiado.')}catch(_){rmsg('No pude copiar. Mantené apretado el link para copiarlo.')}};
}
{const g0=window.go;if(typeof g0==='function')window.go=function(id){const r=g0.apply(this,arguments);if(id==='share')setTimeout(inyectarRecordar,60);return r}}
function pintarOrg(){
 if(typeof remoteEvent==='undefined'||!remoteEvent||!remoteEvent.organizador||!orgDatos)return;
 const c=card();if(!c)return;
 const e=estado(orgDatos);
 const votando=typeof saved!=='undefined'&&saved.dateMode==='vote';
 const abierta=window.__plazoAbierto===true;
 c.innerHTML='<details class="ic-sec plz" data-k="Plazo"'+(abierta?' open':'')+'><summary><span class="fold-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12M6 21h12M7 3v3a5 5 0 0 0 2 4l3 2-3 2a5 5 0 0 0-2 4v3M17 3v3a5 5 0 0 1-2 4l-3 2 3 2a5 5 0 0 1 2 4v3"/></svg></span><span class="t">Plazo de votación</span><span class="r">'+esc(e?(e.abierta?'Con plazo':'Cerrado'):'Sin plazo')+'</span></summary><div class="ic-sec-b">'
  +'<p id="plazoEstado" class="sub" role="status">'+esc(e?e.texto:'Sin plazo: se puede votar hasta que decidas.')+'</p>'
  +'<div style="display:flex;gap:8px;flex-wrap:wrap"><div style="flex:1;min-width:140px"><label for="plazoDia">Día</label><input id="plazoDia" type="date"></div><div style="flex:1;min-width:110px"><label for="plazoHora">Hora</label><input id="plazoHora" type="time" value="23:59"></div></div>'
  +'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button type="button" class="btn secondary" id="plazoFijar">'+(e?'Cambiar plazo':'Fijar plazo')+'</button>'+(e?'<button type="button" class="btn outline" id="plazoQuitar">Quitar plazo</button>':'')+'</div>'
  +'<p class="field-hint" id="plazoMsg" role="status"></p></div></details>';
 {const d=c.querySelector('details.plz');d.addEventListener('toggle',()=>{window.__plazoAbierto=d.open})}
 const hoy=new Date(nowS()),d=n=>new Date(hoy.getTime()+n*864e5);const iso=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');
 const dia=c.querySelector('#plazoDia');dia.min=iso(hoy);dia.max=iso(d(30));
 if(orgDatos.votacion_hasta){const x=new Date(orgDatos.votacion_hasta);dia.value=iso(x);c.querySelector('#plazoHora').value=String(x.getHours()).padStart(2,'0')+':'+String(x.getMinutes()).padStart(2,'0')}
 const msg=t=>{c.querySelector('#plazoMsg').textContent=t};
 const enviar=async hasta=>{try{const r=await rpc('juntada_fijar_plazo',{p_juntada:remoteEvent.id,p_organizador:remoteEvent.organizador,p_hasta:hasta});orgDatos.votacion_hasta=r&&r.votacion_hasta!==undefined?r.votacion_hasta:hasta;orgDatos.votacion_cerrada=false;if(r&&r.ahora)orgDatos.ahora=r.ahora;pintarOrg();document.getElementById('plazoMsg').textContent=hasta?'Plazo guardado.':'Plazo quitado.'}catch(er){msg(er.detail==='JUN_PLAZO_INVALIDO'?'Ese plazo no vale: tiene que ser dentro de las próximas 1 hora a 30 días.':er.detail==='JUN_NO_DISPONIBLE'?'La juntada no está disponible.':'No se pudo guardar: '+er.message)}};
 c.querySelector('#plazoFijar').onclick=()=>{const dv=dia.value,hv=c.querySelector('#plazoHora').value;if(!dv||!hv){msg('Elegí día y hora.');return}const t=new Date(dv+'T'+hv);if(isNaN(t)||t.getTime()<=nowS()){msg('Elegí un momento futuro.');return}enviar(t.toISOString())};
 const q=c.querySelector('#plazoQuitar');if(q)q.onclick=()=>enviar(null);
}
function engancharOrg(){
 if(typeof loadResponses!=='function'||window.__plazoHook)return;window.__plazoHook=1;
 const prev=loadResponses;
 loadResponses=async function(g){
  await prev(g);
  if(typeof remoteEvent==='undefined'||!remoteEvent||!remoteEvent.organizador)return;
  try{const d=await rpc('juntada_ver_organizador',{p_juntada:remoteEvent.id,p_organizador:remoteEvent.organizador});if(d&&d.id===remoteEvent.id){orgDatos=d;if(d.ahora)sync(d.ahora);pintarOrg()}}catch(_){}
 };
}
document.addEventListener('DOMContentLoaded',()=>{engancharOrg();cargarInvitado()});
if(document.readyState!=='loading'){engancharOrg();cargarInvitado()}
setInterval(()=>{if(orgDatos&&document.getElementById('plazoEstado')){const e=estado(orgDatos);if(e)document.getElementById('plazoEstado').textContent=e.texto}},6e4);
})();
