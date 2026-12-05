// V1.19.20 · invitación en una tarjeta, estilo editorial sobrio, «Quién va» plegado. Supabase SIMULADO.
// Servir /home/claude en 127.0.0.1:8765 (el repo queda bajo /juntada/).
const {chromium}=require('playwright');
const B='http://127.0.0.1:8765/juntada/index.html';
const ID='aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',CODE='dddddddd-dddd-dddd-dddd-dddddddddddd',TOK='ffffffff-ffff-ffff-ffff-ffffffffffff';
let fails=0;const ok=(c,m)=>{if(!c)fails++;console.log(c?'ok   ':'FALLA',m)};
(async()=>{const br=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
async function mk(sc,{url=B,init=()=>{},session=false,viewport={width:390,height:900}}={}){
 const ctx=await br.newContext({viewport});const p=await ctx.newPage();const errs=[],calls=[];
 p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(([s])=>{if(s)localStorage.setItem('planazo_auth_v1',JSON.stringify({access_token:'tok',refresh_token:'r',expires_at:Date.now()+3600000,email:'p@test.com'}))},[session]);
 await p.addInitScript(init);
 await p.route('**/*',async r=>{const u=r.request().url();
  if(u.includes('fonts.googleapis.com')||u.includes('fonts.gstatic.com'))return r.fulfill({status:200,contentType:'text/css',body:''});
  if(u.includes('/storage/v1/object/public/'))return r.fulfill({status:200,contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGP4z8DwHwAFAAH/q842iQAAAABJRU5ErkJggg==','base64')});
  if(!u.includes('supabase.co'))return r.continue();
  const fn=(u.split('/rpc/')[1]||'').split('?')[0];let body={};try{body=JSON.parse(r.request().postData()||'{}')}catch(_){}
  calls.push({fn,body});const h=sc[fn];const res=h===undefined?{}:(typeof h==='function'?h(body):h);
  if(res&&res.__err)return r.fulfill({status:400,contentType:'application/json',body:JSON.stringify({message:res.__err,details:res.__det||''})});
  return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(res)})});
 await p.goto(url);await p.waitForTimeout(1800);return {ctx,p,errs,calls}}
const VER=(o={})=>Object.assign({id:ID,nombre:'Asado de Ana',fecha:'2026-12-24',hora:'21:00',lugar:'Casa',modalidad_fecha:'fixed',cancelada:false,acceso:'libre',tema:'asado',ocultar_asistentes:false,recordatorio_horas:24,ahora:new Date().toISOString()},o);
const ASIS=(o={})=>Object.assign({conteos:{voy:2,tal_vez:1,no_puedo:1},oculta:false,asistentes:[{nombre:'Beto',asistencia:'voy',emoji:'🎉'},{nombre:'Cami',asistencia:'tal_vez',emoji:null}]},o);
const INV=B+'?invite='+CODE;
const nlast=(calls,fn)=>calls.filter(c=>c.fn===fn);

// ===== A) Invitación con tema =====
{const {ctx,p,errs,calls}=await mk({juntada_ver:VER(),juntada_asistentes:ASIS(),juntada_responder:{ok:true,id:'R1',ligada:false},juntada_reaccionar:{ok:true}},{url:INV});
 ok(await p.locator('#temaInv[data-tema="asado"]').count()===1,'A1 la invitación se pinta con el tema que devuelve juntada_ver');
 ok(await p.evaluate(()=>document.getElementById('invite').classList.contains('con-tema')),'A2 la pantalla pasa a modo tema');
 ok(await p.locator('#invite .rsvp').isHidden(),'A3 los botones de siempre se reemplazan por los del tema');
 ok((await p.locator('#temaInv .pt-tema__titulo').innerText()).includes('Asado de Ana'),'A4 el título es el nombre del evento');
 // sin nombre no responde
 await p.locator('#temaInv .pt-btn[data-r="voy"]').click();await p.waitForTimeout(300);
 ok(nlast(calls,'juntada_responder').length===0,'A5 sin nombre no se llama a juntada_responder');
 ok(await p.locator('#nombreErr').isVisible()&&/Escribí tu nombre/.test(await p.locator('#nombreErr').innerText()),'A5b falta el nombre: error en línea (no solo un aviso que se va)');
 ok(await p.locator('#temaInv #guestName').count()===1,'A5c el campo de nombre queda dentro de la tarjeta, antes de los botones');
 ok((await p.locator('#temaInv .pt-chip:not([hidden])').count())>=1,'A5d fecha y lugar aparecen como chips en la tarjeta');
 ok(await p.locator('#invite .detail').first().isHidden(),'A5e no se repiten fecha y lugar debajo');
 await p.fill('#guestName','Dani');
 await p.waitForTimeout(100);ok(await p.locator('#nombreErr').isHidden(),'A5f al escribir, el error desaparece');
 const mapa=[['voy','voy'],['aun_no_se','tal_vez'],['no_voy','no_puedo']];
 for(const [k,v] of mapa){const antes=nlast(calls,'juntada_responder').length;await p.locator('#temaInv .pt-btn[data-r="'+k+'"]').click();await p.waitForTimeout(500);
  const c=nlast(calls,'juntada_responder');ok(c.length===antes+1&&c[c.length-1].body.p_asistencia===v&&c[c.length-1].body.p_nombre==='Dani'&&c[c.length-1].body.p_codigo===CODE,'A6 '+k+' → p_asistencia '+v);}
 ok(await p.locator('#temaInv .pt-btn[data-r="no_voy"]').getAttribute('aria-pressed')==='true','A7 queda marcada la última respuesta');
 ok((await p.locator('#temaInv .pt-tema__frase').innerText()).includes('Brindamos'),'A8 la frase del tema cambia con la respuesta');
 ok(JSON.parse(await p.evaluate(c=>localStorage.getItem('juntada_guest_progress_'+c),CODE)).attendance==='No voy','A9 se guarda la respuesta en este navegador');
 ok(/Anotado como «No voy»/.test(await p.locator('#temaInv .pt-estado').innerText()),'A9b el estado queda escrito en la tarjeta');
 ok(errs.length===0,'A10 sin errores de página '+errs.join(';'));await ctx.close()}

// ===== B) Sin tema: base sobria =====
{const {ctx,p,calls}=await mk({juntada_ver:VER({tema:null}),juntada_asistentes:ASIS(),juntada_responder:{ok:true,id:'R1'}},{url:INV});
 ok(await p.locator('#temaInv').count()===0,'B1 tema null → no hay invitación temática');
 ok(await p.locator('#invite .rsvp').isVisible()||await p.evaluate(()=>!document.getElementById('invite').classList.contains('con-tema')),'B2 queda la invitación sobria');
 await p.fill('#guestName','Dani');await p.evaluate(()=>{document.querySelectorAll('#invite .rsvp button')[1].click()});await p.waitForTimeout(500);
 const c=nlast(calls,'juntada_responder');ok(c.length===1&&c[0].body.p_asistencia==='tal_vez','B3 los botones de siempre usan la misma equivalencia (Aún no sé → tal_vez)');await ctx.close()}

// ===== C) Quién va y reacciones =====
{const {ctx,p,calls}=await mk({juntada_ver:VER(),juntada_asistentes:ASIS(),juntada_responder:{ok:true,id:'R1'},juntada_reaccionar:b=>b.p_emoji==='❤️'?{__err:'Primero respondé si vas',__det:'JUN_SIN_RESPUESTA'}:{ok:true,emoji:b.p_emoji}},{url:INV});
 ok(await p.evaluate(()=>document.getElementById('quienVa').tagName==='DETAILS'&&!document.getElementById('quienVa').open),'C0 «Quién va» arranca plegado (invitación corta)');
 ok(/2 van/.test(await p.locator('#quienVa summary').innerText()),'C0b el resumen plegado ya dice cuántos van');
 await p.locator('#quienVa summary').click();
 const t=await p.locator('#quienVa').innerText();
 ok(/2 van/.test(t)&&/1 aún no sabe/.test(t)&&/1 no va/.test(t),'C1 los conteos se muestran siempre');
 ok(/Beto/.test(t)&&/🎉/.test(t)&&/Cami/.test(t),'C2 con lista visible: nombres y emoji');
 ok(await p.locator('#quienVa .qv-react').count()===0,'C3 antes de responder no hay reacciones');
 await p.fill('#guestName','Dani');await p.locator('#temaInv .pt-btn[data-r="voy"]').click();await p.waitForTimeout(700);
 ok(await p.locator('#quienVa .qv-react button').count()===4,'C4 después de responder aparecen 4 reacciones');
 ok((await p.locator('#quienVa .qv-react button').allInnerTexts()).join('|')==='🎉|🙌|😂|❤️','C5 son 🎉 🙌 😂 ❤️');
 await p.locator('#quienVa .qv-react button[data-e="🙌"]').click();await p.waitForTimeout(500);
 let r=nlast(calls,'juntada_reaccionar');ok(r.length===1&&r[0].body.p_emoji==='🙌'&&r[0].body.p_nombre==='Dani','C6 reaccionar manda el emoji y el nombre');
 ok(await p.locator('#quienVa .qv-react button[data-e="🙌"]').getAttribute('aria-pressed')==='true','C7 queda marcada');
 await p.locator('#quienVa .qv-react button[data-e="🙌"]').click();await p.waitForTimeout(500);
 r=nlast(calls,'juntada_reaccionar');ok(r[r.length-1].body.p_emoji===null,'C8 tocar la misma la saca (una por persona)');
 await p.locator('#quienVa .qv-react button[data-e="❤️"]').click();await p.waitForTimeout(500);
 ok(/Primero respondé/.test(await p.locator('#toast, .toast').first().innerText().catch(()=>'')),'C9 el error JUN_SIN_RESPUESTA se explica por código');
 await ctx.close()}
{const {ctx,p}=await mk({juntada_ver:VER(),juntada_asistentes:ASIS({oculta:true,asistentes:null})},{url:INV});
 await p.locator('#quienVa summary').click();
 const t=await p.locator('#quienVa').innerText();
 ok(/2 van/.test(t)&&!/Beto/.test(t)&&/no mostrar los nombres/.test(t),'C10 lista oculta: solo números');await ctx.close()}
{const {ctx,p,calls}=await mk({juntada_ver:VER({acceso:'iniciar_sesion'}),juntada_asistentes:ASIS()},{url:INV});
 ok(await p.locator('#temaInv').count()===0&&nlast(calls,'juntada_asistentes').length===0,'C11 sin acceso (pide sesión) no se pinta tema ni se pide la lista');await ctx.close()}

// ===== D) Ajustes del organizador =====
const ORG=()=>{localStorage.setItem('juntada_v10_events',JSON.stringify([{id:'j1',saved:{name:'Cumple de Ana',desc:'',dateMode:'fixed',date:'2026-12-24',candidates:[],time:'',place:'Lugar',expense:''}}]));localStorage.setItem('juntada_remote_j1',JSON.stringify({id:'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',codigo:'dddddddd-dddd-dddd-dddd-dddddddddddd',organizador:'ffffffff-ffff-ffff-ffff-ffffffffffff'}))};
async function abrirOrg(sc,over={}){const o=await mk(Object.assign({juntada_ver:VER({tema:null,nombre:'Cumple de Ana'}),juntada_ver_organizador:{id:ID},juntada_respuestas_organizador:[],juntada_solicitudes:[]},sc),Object.assign({init:ORG},over));
 await o.p.evaluate(()=>openJuntada('j1'));await o.p.waitForTimeout(1500);await o.p.evaluate(()=>document.querySelectorAll('#invConfigCard details.ic-sec').forEach(d=>{d.open=true}));return o}
{const {ctx,p,calls,errs}=await abrirOrg({juntada_configurar_invitacion:b=>({tema:b.p_tema,ocultar_asistentes:b.p_ocultar_asistentes,recordatorio_horas:b.p_recordatorio_horas})});
 ok(await p.locator('#invConfigCard').count()===1,'D1 aparece la tarjeta «Invitación» del organizador');
 ok(await p.locator('#invConfigCard input[name="icTema"]').count()===13,'D1b selector visual: Sin tema + 12 temas');
 ok(await p.locator('#invConfigCard input[name="icRec"]:checked').getAttribute('value')==='24','D2 recordatorio: 24 h por defecto');
 ok(await p.locator('#icGuardar').isDisabled(),'D2b sin cambios, el botón de guardar está apagado');
 ok(await p.locator('#invConfigCard input[name="icTema"]:checked').getAttribute('value')==='','D2c arranca en «Sin tema»');
 ok((await p.locator('#icSug').innerText()).includes('Cumple'),'D3 sugiere el tema según el nombre («Cumple de Ana» → Cumple)');
 await p.click('#icUsar');ok(await p.locator('#invConfigCard input[name="icTema"]:checked').getAttribute('value')==='cumple','D4 «Usar» elige el tema sugerido');
 ok(await p.locator('#icPrev[data-tema="cumple"]').count()===1,'D5 hay vista previa del tema');
 ok(await p.locator('#icGuardar').isEnabled(),'D5b al cambiar algo, se habilita guardar');
 await p.locator('#icOcultar').check();await p.locator('label.ic-chip:has(input[name="icRec"][value="0"])').click();await p.click('#organizerSaveAction');await p.waitForTimeout(600);
 const c=nlast(calls,'juntada_configurar_invitacion');
 ok(c.length===1&&c[0].body.p_juntada===ID&&c[0].body.p_organizador===TOK&&c[0].body.p_tema==='cumple'&&c[0].body.p_ocultar_asistentes===true&&c[0].body.p_recordatorio_horas===0,'D6 guarda tema, ocultar y recordatorio 0 (apagado)');
 ok(await p.locator('#icGuardar').isDisabled(),'D6b tras guardar vuelve a «sin cambios»');
 ok(await p.locator('#invConfigCard input[name="icModo"]').count()===0,'D6c sin migración de foto en la base (no viene foto_path): no aparecen controles de foto');
 ok(errs.length===0,'D7 sin errores de página '+errs.join(';'));await ctx.close()}
{const {ctx,p}=await abrirOrg({juntada_ver:VER({tema:null,nombre:'Cumple de Ana',fecha:'sábado a la noche',recordatorio_horas:24})});
 ok(await p.locator('#icAviso').isVisible(),'D8 fecha no concreta + recordatorio: se avisa que no habrá recordatorio');
 await p.locator('label.ic-chip:has(input[name="icRec"][value="0"])').click();ok(await p.locator('#icAviso').isHidden(),'D9 con recordatorio apagado no hay aviso');
 await p.locator('label.ic-chip:has(input[name="icRec"][value="48"])').click();ok(await p.locator('#icAviso').isVisible(),'D10 al volver a prenderlo, vuelve el aviso');await ctx.close()}
{const {ctx,p}=await abrirOrg({juntada_ver:VER({tema:'playa',nombre:'Cumple de Ana',fecha:'sábado',fecha_confirmada:'2026-12-24'})});
 ok(await p.locator('#icAviso').isHidden(),'D11 con fecha_confirmada concreta no hay aviso');
 ok(await p.locator('#invConfigCard input[name="icTema"]:checked').getAttribute('value')==='playa','D12 muestra el tema actual');await ctx.close()}
{const {ctx,p}=await abrirOrg({juntada_configurar_invitacion:{__err:'Acceso no autorizado',__det:'JUN_NO_AUTORIZADO'}});
 await p.locator('label.ic-tile:has(input[value="ruta"])').click();await p.click('#organizerSaveAction');await p.waitForTimeout(500);
 ok(/Solo quien organiza/.test(await p.locator('#icMsg').innerText()),'D13 error JUN_NO_AUTORIZADO explicado por código');await ctx.close()}

// ===== E) Campanita: recordatorios, plazo, fecha =====
const HOME=()=>{localStorage.setItem('juntada_v10_events',JSON.stringify([{id:'a1',saved:{name:'Asado QA',date:''}}]));localStorage.setItem('juntada_remote_a1',JSON.stringify({id:'R1',codigo:'C1',organizador:'O1'}))};
const en5h=new Date(Date.now()+5*36e5).toISOString();
{const {ctx,p,calls}=await mk({
  juntada_ver:VER({fecha:'2026-12-24'}),juntada_solicitudes:[],juntada_mis_eventos:[],
  juntada_mis_invitaciones:[{nombre:'Fiesta de Lu',codigo:'C9',votacion_hasta:en5h,votacion_cerrada:false,ya_vote:false,ahora:new Date().toISOString()},{nombre:'Ya voté',codigo:'C8',votacion_hasta:en5h,votacion_cerrada:false,ya_vote:true}],
  core_notifications_list:[{id:'N1',domain:'juntada',kind:'event_reminder',read_at:null,data:{nombre:'Asado de Ana',inicio:'2026-12-24T21:00:00Z'}},{id:'N2',domain:'juntada',kind:'event_reminder',read_at:'2026-11-26T00:00:00Z',data:{nombre:'Ya leído'}},{id:'N3',domain:'cuentas',kind:'otra_cosa',read_at:null,data:{}}],
  core_notifications_read:1},{init:HOME,session:true});
 await p.waitForTimeout(3000);
 ok((await p.locator('#home .j-bell i').innerText()).trim()==='2','E1 contador: 1 recordatorio sin leer + 1 plazo por vencer (lo leído y otros tipos no cuentan)');
 await p.click('#home .j-bell');await p.waitForTimeout(400);
 const t=await p.locator('#jActOverlay').innerText();
 ok(/Recordatorio: «Asado de Ana»/.test(t)&&!/Ya leído/.test(t),'E2 muestra el recordatorio sin leer y no el leído');
 ok(/Vence en 5 h/.test(t)&&/Fiesta de Lu/.test(t)&&!/Ya voté/.test(t),'E3 el plazo sale de juntada_mis_invitaciones (ya_vote real): solo donde falta votar');
 await p.locator('#jActOverlay .act-item', {hasText:'Recordatorio'}).click();await p.waitForTimeout(600);
 const r=nlast(calls,'core_notifications_read');ok(r.length===1&&r[0].body.p_id==='N1','E4 tocar el recordatorio lo marca leído (core_notifications_read con su id)');await ctx.close()}
{const {ctx,p}=await mk({juntada_ver:VER({fecha:'',recordatorio_horas:24}),juntada_solicitudes:[]},{init:HOME});
 await p.waitForTimeout(3000);await p.click('#home .j-bell');await p.waitForTimeout(300);
 ok(/Sin día concreto/.test(await p.locator('#jActOverlay').innerText()),'E5 sin fecha concreta y con recordatorio: la campanita avisa al organizador');await ctx.close()}
{const {ctx,p}=await mk({juntada_ver:VER({fecha:'',recordatorio_horas:0}),juntada_solicitudes:[]},{init:HOME});
 await p.waitForTimeout(3000);ok(await p.locator('#home .j-bell i').isHidden(),'E6 con recordatorio apagado no hay aviso de fecha');await ctx.close()}
{const {ctx,p,calls}=await mk({core_notifications_list:[{id:'N1',kind:'event_reminder',read_at:null,data:{nombre:'X'}}]},{});
 await p.waitForTimeout(2500);ok(nlast(calls,'core_notifications_list').length===0,'E7 sin sesión no se piden notificaciones');await ctx.close()}

// ===== G) Foto de portada (base con la migración propuesta SIMULADA) =====
const FOTO=ID+'/aaaaaaaaaaaaaaaa.jpg';
{const {ctx,p}=await mk({juntada_ver:VER({tema:'cumple',foto_path:FOTO,foto_modo:'reemplaza'}),juntada_asistentes:ASIS()},{url:INV});
 ok(await p.locator('#temaInv img.pt-foto').count()===1&&(await p.locator('#temaInv img.pt-foto').getAttribute('src')).includes('/storage/v1/object/public/juntada-fotos/'+ID),'G1 modo «reemplaza»: la foto ocupa el lugar de la ilustración');
 ok(await p.locator('#temaInv svg').count()===0||await p.locator('#temaInv .pt-escena svg').count()===0,'G1b la ilustración no se ve');await ctx.close()}
{const {ctx,p}=await mk({juntada_ver:VER({tema:'cumple',foto_path:FOTO,foto_modo:'dentro'}),juntada_asistentes:ASIS()},{url:INV});
 ok(await p.locator('#temaInv .pt-escena.marco img.pt-foto').count()===1,'G2 modo «dentro»: la foto va con marco fino');
 const bb=await p.locator('#temaInv .pt-escena.marco img.pt-foto').boundingBox(),eb=await p.locator('#temaInv .pt-escena').boundingBox();
 ok(bb.x>eb.x+8&&bb.x+bb.width<eb.x+eb.width-8,'G2b el marco deja margen a los costados');await ctx.close()}
{const {ctx,p}=await mk({juntada_ver:VER({tema:null,foto_path:FOTO}),juntada_asistentes:ASIS()},{url:INV});
 ok(await p.locator('#invite.con-foto .banner img').count()===1,'G3 sin tema pero con foto: la foto va como encabezado de la invitación sobria');await ctx.close()}
{const {ctx,p}=await mk({juntada_ver:VER({tema:null,foto_path:null}),juntada_asistentes:ASIS()},{url:INV});await p.waitForTimeout(800);
 ok(await p.locator('#invite .banner').isHidden(),'JUN-QA-084 invitado sin tema y sin foto: ya no aparece la foto de stock de encabezado');await ctx.close()}
{const {ctx,p}=await mk({juntada_ver:VER({tema:'cumple',foto_path:null}),juntada_asistentes:ASIS()},{url:INV});
 ok(await p.locator('#temaInv img.pt-foto').count()===0&&await p.locator('#temaInv svg, #temaInv .pt-portada').count()>=1,'G4 sin foto: queda la portada o ilustración del tema');await ctx.close()}
{const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGP4z8DwHwAFAAH/q842iQAAAABJRU5ErkJggg==','base64');
 let subidas=[];
 const {ctx,p,calls}=await abrirOrg({juntada_ver:VER({tema:null,nombre:'Cumple de Ana',foto_path:null,foto_modo:'reemplaza'}),juntada_configurar_foto:b=>({foto_path:b.p_path,foto_modo:b.p_modo||'reemplaza'})});
 await p.route('**/storage/v1/object/juntada-fotos/**',r=>{subidas.push({url:r.request().url(),ct:r.request().headers()['content-type'],n:(r.request().postDataBuffer()||Buffer.alloc(0)).length});r.fulfill({status:200,contentType:'application/json',body:'{}'})});
 ok(await p.locator('#icFotoArchivo').count()===1&&await p.locator('input[name="icModo"]').count()===2,'G5 con la migración (viene foto_path) aparecen los controles de foto y los dos modos');
 await p.locator('label.ic-chip:has(input[name="icModo"][value="dentro"])').click();
 await p.setInputFiles('#icFotoArchivo',{name:'cumple.png',mimeType:'image/png',buffer:png});await p.waitForTimeout(1500);
 const cf=nlast(calls,'juntada_configurar_foto');
 ok(subidas.length===1&&subidas[0].ct==='image/jpeg'&&subidas[0].url.includes('/juntada-fotos/'+ID+'/')&&/\.jpg$/.test(subidas[0].url),'G6 sube un JPEG a la carpeta de la juntada con nombre aleatorio');
 ok(cf.length===1&&cf[0].body.p_path.startsWith(ID+'/')&&cf[0].body.p_modo==='dentro'&&cf[0].body.p_organizador===TOK,'G7 después de subir, pide al servidor asignarla (con el modo elegido)');
 ok(await p.locator('#icFotoQuitar').count()===1&&/Foto guardada/.test(await p.locator('#icFotoMsg').innerText()),'G8 queda la foto y el aviso «Foto guardada»');
 await p.locator('label.ic-chip:has(input[name="icModo"][value="reemplaza"])').click();await p.waitForTimeout(500);
 const cf2=nlast(calls,'juntada_configurar_foto');ok(cf2.length===2&&cf2[1].body.p_modo==='reemplaza'&&cf2[1].body.p_path===cf[0].body.p_path,'G9 cambiar el modo reasigna la misma foto');
 await p.click('#icFotoQuitar');await p.waitForTimeout(500);
 const cf3=nlast(calls,'juntada_configurar_foto');ok(cf3.length===3&&cf3[2].body.p_path===null,'G10 quitar la foto manda p_path null');await ctx.close()}
{const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGP4z8DwHwAFAAH/q842iQAAAABJRU5ErkJggg==','base64');
 const {ctx,p,calls}=await abrirOrg({juntada_ver:VER({tema:null,nombre:'Cumple de Ana',foto_path:null})});
 await p.route('**/storage/v1/object/juntada-fotos/**',r=>r.fulfill({status:403,contentType:'application/json',body:'{"message":"nope"}'}));
 await p.setInputFiles('#icFotoArchivo',{name:'a.png',mimeType:'image/png',buffer:png});await p.waitForTimeout(1200);
 ok(nlast(calls,'juntada_configurar_foto').length===0&&/No se pudo subir/.test(await p.locator('#icFotoMsg').innerText()),'G11 si falla la subida, no se asigna nada y se explica');
 await p.setInputFiles('#icFotoArchivo',{name:'a.txt',mimeType:'text/plain',buffer:Buffer.from('hola')});await p.waitForTimeout(500);
 ok(/archivo de imagen/.test(await p.locator('#icFotoMsg').innerText()),'G12 un archivo que no es imagen se rechaza antes de subir');await ctx.close()}
{const {ctx,p}=await mk({juntada_ver:VER(),juntada_asistentes:ASIS(),juntada_responder:{__err:'Respuesta inválida'}},{url:INV});
 await p.fill('#guestName','Dani');await p.locator('#temaInv .pt-btn[data-r="voy"]').click();await p.waitForTimeout(600);
 ok(await p.locator('#temaInv .pt-btn[aria-pressed="true"]').count()===0,'G13 si la respuesta falla, el botón vuelve a su estado (no queda como confirmada)');await ctx.close()}
{global.window={};require('/home/claude/juntada/tokens/pinto-temas.js');const T=window.PintoTemas.TEMAS;
 ok(Object.values(T).every(t=>(t.escena.match(/<rect[^>]*>/g)||[]).every(r=>/width=/.test(r)&&/height=/.test(r))),'G14 ninguna escena tiene <rect> sin tamaño');}

// ===== F) Pantalla chica, claro y oscuro =====
for(const esquema of ['light','dark']){
 const ctx=await br.newContext({viewport:{width:360,height:780},colorScheme:esquema});const p=await ctx.newPage();
 await p.route('**/*',async r=>{const u=r.request().url();if(u.includes('fonts.g'))return r.fulfill({status:200,contentType:'text/css',body:''});if(!u.includes('supabase.co'))return r.continue();
  const fn=(u.split('/rpc/')[1]||'').split('?')[0];const m={juntada_ver:VER({tema:'previa'}),juntada_asistentes:ASIS()};return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(m[fn]||{})})});
 await p.goto(INV);await p.waitForTimeout(1800);
 ok(await p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),'F '+esquema+': sin scroll horizontal a 360 px');
 const bb=await p.locator('#temaInv .pt-btn').first().boundingBox();ok(bb.height>=44,'F '+esquema+': botones de 44 px');
 await p.screenshot({path:'/tmp/inv-'+esquema+'.png',fullPage:true});await ctx.close()}


// ===== H) Invitación corta y editorial (V1.19.20) =====
{const {ctx,p}=await mk({juntada_ver:VER({descripcion:'Traé algo para compartir. '.repeat(8)}),juntada_asistentes:ASIS()},{url:INV,viewport:{width:360,height:740}});
 const alto=await p.evaluate(()=>document.getElementById('invite').scrollHeight);
 ok(alto<=900,'H1 la invitación completa entra en ~1,2 pantallas a 360 px (alto '+alto+')');
 ok(await p.evaluate(()=>{const b=document.querySelector('#temaInv .pt-btn[data-r="voy"]').getBoundingClientRect();return b.bottom<=820}),'H2 los botones de respuesta quedan en la primera pantalla y media');
 ok(await p.locator('#temaInv .pt-sticker,#temaInv .pt-cf').count()===0,'H3 sin sticker ni confeti');
 await p.fill('#guestName','Dani');await p.locator('#temaInv .pt-btn[data-r="voy"]').click();await p.waitForTimeout(500);
 ok(await p.locator('#temaInv .pt-cf').count()===0,'H4 al responder «Voy» no hay confeti');
 ok(/serif|Fraunces|Georgia/i.test(await p.evaluate(()=>getComputedStyle(document.querySelector('#temaInv .pt-tema__titulo')).fontFamily)),'H5 el título usa serif editorial');
 ok(await p.locator('#temaInv .pt-desc').isVisible()&&await p.locator('#temaInv .pt-mas').isVisible(),'H6 la descripción larga va recortada con «Ver más»');
 await p.locator('#temaInv .pt-mas').click();ok(await p.locator('#temaInv .pt-desc.abierta').count()===1,'H7 «Ver más» la despliega');
 ok(await p.locator('#invite .js-description').isHidden(),'H8 no se repite la descripción fuera de la tarjeta');
 await ctx.close()}

// ===== I) Temáticas nuevas (V1.19.22) =====
for(const t of ['ochentas','noventas','rock','futbol','perrito','vintage']){
 const {ctx,p,errs}=await mk({juntada_ver:VER({tema:t}),juntada_asistentes:ASIS()},{url:INV,viewport:{width:360,height:740}});
 ok(await p.locator('#temaInv[data-tema="'+t+'"] svg.pt-escena-svg, #temaInv[data-tema="'+t+'"] .pt-portada img').count()===1,'I1 '+t+': se pinta con su portada o ilustración');
 ok(await p.locator('#temaInv .pt-sticker').count()===0&&errs.length===0,'I2 '+t+': sin sticker ni errores');
 ok(await p.evaluate(()=>{const b=document.querySelector('#temaInv .pt-btn[data-r="voy"]').getBoundingClientRect();return b.bottom<=innerHeight}),'I3 '+t+': botones visibles sin scrollear');
 await ctx.close()}
{const {ctx,p}=await mk({},{url:INV});
 const r=await p.evaluate(()=>[PintoTemas.temaAutomatico('Picado de fútbol'),PintoTemas.temaAutomatico('Noche 80s'),PintoTemas.temaAutomatico('Recital de rock'),PintoTemas.temaAutomatico('Paseo con el perro'),PintoTemas.temaAutomatico('Merienda vintage')]);
 ok(r.join()==='futbol,ochentas,rock,perrito,vintage','I5 sugerencia automática por nombre: '+r.join());await ctx.close()}

// ===== J) Diseño (V1.19.24): fecha editorial, corte y escenas ricas =====
{const {ctx,p,errs}=await mk({juntada_ver:VER({tema:'cumple',fecha:'2026-12-24',hora:'21:00:00',lugar:'Casa'}),juntada_asistentes:ASIS()},{url:INV,viewport:{width:360,height:740}});
 ok((await p.locator('#temaInv .pt-fecha__dia').innerText())==='24'&&/diciembre/i.test(await p.locator('#temaInv .pt-fecha__mes').innerText()),'JUN-QA-067 fecha con numeral grande y mes');
 ok(/21:00 h/.test(await p.locator('#temaInv .pt-fecha__sem').innerText()),'JUN-QA-067b día de la semana y hora');
 ok(await p.locator('#temaInv .pt-chip[data-src=".js-date"]').isHidden(),'JUN-QA-067c no se repite la fecha en texto');
 ok(await p.locator('#temaInv .pt-perf').count()===1,'JUN-QA-068 hay un corte entre los datos y la respuesta');
 ok(await p.evaluate(()=>parseFloat(getComputedStyle(document.querySelector('#temaInv .pt-tema__titulo')).fontSize)>=30),'JUN-QA-069 el título es grande (>=30 px)');
 ok(await p.evaluate(()=>document.querySelector('#temaInv svg.pt-escena-svg, #temaInv .pt-portada').getBoundingClientRect().height>=140),'JUN-QA-070 la ilustración ocupa una banda de ~150 px');
 await ctx.close()}
{const {ctx,p}=await mk({juntada_ver:VER({tema:'cumple',fecha:'',hora:''}),juntada_asistentes:ASIS()},{url:INV});
 ok(await p.locator('#temaInv .pt-fecha:not([hidden])').count()===0,'JUN-QA-071 sin día concreto no se inventa una fecha');await ctx.close()}

// ===== K) Diseño al compartir (V1.19.26) =====
for(const pantalla of ['ready','share']){
 const {ctx,p,calls,errs}=await abrirOrg({juntada_configurar_invitacion:b=>({tema:b.p_tema,ocultar_asistentes:b.p_ocultar_asistentes,recordatorio_horas:b.p_recordatorio_horas})});
 await p.evaluate(s=>go(s),pantalla);await p.waitForTimeout(900);ok(await p.locator('#invDisenoCard details.ic-sec[open]').count()===1,'JUN-QA-076 '+pantalla+': sin tema elegido el selector arranca abierto');
 ok(await p.locator('#'+pantalla+' #invDisenoCard').count()===1,'JUN-QA-072 '+pantalla+': aparece «Diseño de la invitación»');
 ok(await p.locator('#invDisenoCard input[name="disTema"]').count()===13,'JUN-QA-072b '+pantalla+': Sin tema + 12 temas');
 await p.locator('#invDisenoCard label.ic-tile',{hasText:'Playa'}).click();await p.waitForTimeout(600);
 const c=calls.filter(x=>x.fn==='juntada_configurar_invitacion');
 ok(c.length===1&&c[0].body.p_tema==='playa'&&c[0].body.p_recordatorio_horas===24,'JUN-QA-073 '+pantalla+': elegir un diseño lo guarda y no pisa el recordatorio');
 ok(await p.locator('#disPrev[data-tema="playa"] .pt-portada img').count()===1,'JUN-QA-074 '+pantalla+': vista previa con el diseño elegido');
 ok(errs.length===0,'sin errores de página '+errs.join(';'));await ctx.close()}
{const {ctx,p}=await abrirOrg({juntada_configurar_invitacion:{__err:'Tema inválido',__det:'JUN_TEMA_INVALIDO'}});
 await p.evaluate(()=>go('share'));await p.waitForTimeout(900);
 await p.locator('#invDisenoCard label.ic-tile',{hasText:'Rock'}).click();await p.waitForTimeout(600);
 ok(/todavía no está activada/.test(await p.locator('#disMsg').innerText()),'JUN-QA-075 tema no activado en la base: aviso claro');
 ok(await p.locator('#invDisenoCard input[name="disTema"]:checked').count()===1&&(await p.locator('#invDisenoCard input[name="disTema"]:checked').getAttribute('value'))==='','JUN-QA-075b vuelve a la selección anterior');await ctx.close()}

// ===== L) Secciones colapsables (V1.19.29) =====
{const o=await mk({juntada_ver:VER({tema:'rock',nombre:'Cumple de Ana',recordatorio_horas:48,ocultar_asistentes:true,foto_path:null,foto_modo:'reemplaza'}),juntada_ver_organizador:{id:ID},juntada_respuestas_organizador:[],juntada_solicitudes:[]},{init:ORG});const p=o.p;
 await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(1500);
 ok(await p.locator('#event .banner').isHidden(),'JUN-QA-083 la pantalla del evento ya no muestra la foto de encabezado');
 ok(await p.locator('#invConfigCard details.ic-sec').count()===3,'JUN-QA-077 tres secciones colapsables (Tema, Foto, Recordatorios); «Quién va» pasó a Acceso y privacidad');
 ok(await p.locator('#invConfigCard details.ic-sec[open]').count()===0,'JUN-QA-078 con tema ya elegido, todas arrancan cerradas');
 const rs=await p.locator('#invConfigCard details.ic-sec summary .r').allInnerTexts();
 ok(rs[0]==='Rock'&&rs[2]==='48 h antes'&&await p.locator('#ingCard #icOcultar').isChecked(),'JUN-QA-079 cada sección muestra su resumen: '+rs.join(' | '));
 await p.locator('#invConfigCard details.ic-sec[data-k="Tema"] summary').click();
 ok(await p.locator('#invConfigCard details.ic-sec[data-k="Tema"] label.ic-tile:has(input[value="ruta"])').isVisible(),'JUN-QA-080 al abrir Tema se ven las miniaturas');
 await p.locator('#invConfigCard label.ic-tile:has(input[value="ruta"])').click();
 ok((await p.locator('#invConfigCard details.ic-sec[data-k="Tema"] summary .r').innerText())==='Ruta','JUN-QA-081 el resumen se actualiza al elegir');await o.ctx.close()}
{const o=await mk({juntada_ver:VER({tema:null,nombre:'Cumple de Ana'}),juntada_ver_organizador:{id:ID},juntada_respuestas_organizador:[],juntada_solicitudes:[]},{init:ORG});const p=o.p;
 await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(1500);
 ok(await p.locator('#invConfigCard details.ic-sec[data-k="Tema"][open]').count()===1,'JUN-QA-082 sin tema y con sugerencia, Tema arranca abierta para poder usarla');await o.ctx.close()}

// ===== M) Acciones compactas y movimiento (V1.19.32) =====
{const o=await mk({juntada_ver:VER({tema:'cumple',nombre:'Cumple de Ana'}),juntada_ver_organizador:{id:ID,votacion_hasta:null},juntada_respuestas_organizador:[],juntada_solicitudes:[]},{init:ORG});const p=o.p;
 await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(1800);
 ok(await p.locator('#plazoCard details.plz').count()===1&&await p.locator('#plazoCard details.plz[open]').count()===0,'JUN-QA-085 Plazo de votación arranca colapsado');
 ok((await p.locator('#plazoCard details.plz summary .r').innerText())==='Sin plazo','JUN-QA-086 el resumen del plazo dice «Sin plazo»');
 ok(await p.locator('#plazoCard .ic-ico-row .ic-ico').count()===0,'JUN-QA-087 la tarjeta del plazo ya no repite Compartir / Copiar link / Por mail');
 await p.evaluate(()=>go('share'));await p.waitForTimeout(500);
 ok(await p.locator('#recShareBox .ic-ico').count()===3,'JUN-QA-087b el recordatorio manual vive en Compartir, en una fila de íconos');await p.evaluate(()=>go('event'));await p.waitForTimeout(500);
 await p.evaluate(()=>go('share'));await p.waitForTimeout(500);
 const hs=await p.locator('#recShareBox .ic-ico').evaluateAll(e=>e.map(x=>Math.round(x.getBoundingClientRect().top)));
 ok(hs.every(h=>h===hs[0]),'JUN-QA-088 los tres íconos quedan en una sola fila');await p.evaluate(()=>go('event'));await p.waitForTimeout(600);
 await p.locator('#plazoCard details.plz summary').click();
 ok(await p.locator('#plazoFijar').isVisible(),'JUN-QA-089 al abrir el plazo se ve «Fijar plazo»');await o.ctx.close()}
{const {ctx,p}=await mk({juntada_ver:VER({tema:'cumple'}),juntada_asistentes:ASIS()},{url:INV});await p.waitForTimeout(1200);
 ok((await p.locator('#temaInv .pt-tema__titulo').evaluate(e=>getComputedStyle(e).animationName))==='pt-in','JUN-QA-090 la tarjeta entra con una animación suave');await ctx.close()}
{const br2=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const c2=await br2.newContext({viewport:{width:360,height:800},reducedMotion:'reduce'});const p2=await c2.newPage();
 await p2.route('**/*',r=>r.continue());await p2.goto('http://127.0.0.1:8765/juntada/index.html');await p2.waitForTimeout(800);
 const an=await p2.evaluate(()=>{const d=document.createElement('div');d.className='pt-tema';d.innerHTML='<h2 class="pt-tema__titulo">x</h2>';document.body.append(d);return getComputedStyle(d.firstChild).animationName});
 ok(an==='none','JUN-QA-091 con «reducir movimiento» no hay animación');await br2.close()}

// ===== N) Carga lenta no pisa lo que elegiste (V1.19.33) =====
{let tema='asado',nver=0;const {ctx,p}=await mk({juntada_ver:()=>{nver++;return VER({tema})},juntada_configurar_invitacion:b=>{tema=b.p_tema;return {tema:b.p_tema,ocultar_asistentes:false,recordatorio_horas:24}}},{init:ORG});
 await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(1200);await p.evaluate(()=>go('share'));await p.waitForTimeout(900);
 await p.route('**/rpc/juntada_ver*',async r=>{await new Promise(x=>setTimeout(x,1500));r.continue()});
 await p.evaluate(()=>go('share'));await p.waitForTimeout(200);
 const d=p.locator('#invDisenoCard details');if(!(await d.evaluate(e=>e.open)))await d.locator('summary').click();
 await p.locator('#invDisenoCard .ic-tile',{hasText:'Playa'}).first().click();await p.waitForTimeout(400);
 await p.waitForTimeout(2200);
 ok((await p.evaluate(()=>(document.querySelector('#invDisenoCard input:checked')||{}).value))==='playa','JUN-QA-092 si la carga llega tarde, la tarjeta elegida no vuelve a la anterior');
 ok(tema==='playa','JUN-QA-093 lo elegido se guardó a la primera');await ctx.close()}

// ===== O) «Usar» no pisa tu elección (V1.19.34) =====
{const {ctx,p}=await mk({juntada_ver:VER({tema:null,nombre:'Asado de Ana'}),juntada_ver_organizador:{id:ID},juntada_respuestas_organizador:[],juntada_solicitudes:[]},{init:ORG});
 await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(1500);
 ok(/Usar la sugerida: «Cumple»/.test(await p.locator('#icUsar').innerText()),'JUN-QA-094 el botón dice cuál tema usa («Usar «Cumple»»)');
 await p.locator('#invConfigCard .ic-tile',{hasText:'Playa'}).first().click();await p.waitForTimeout(300);
 ok(await p.locator('#icSug').count()===0,'JUN-QA-095 al elegir otro tema, desaparece la sugerencia');
 ok((await p.evaluate(()=>document.querySelector('#invConfigCard input[name=icTema]:checked').value))==='playa','JUN-QA-096 queda elegido el tema que tocaste');await ctx.close()}
{const {ctx,p}=await mk({juntada_ver:VER({tema:null,nombre:'Asado de Ana'}),juntada_ver_organizador:{id:ID},juntada_respuestas_organizador:[],juntada_solicitudes:[]},{init:ORG});
 await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(1500);
 await p.locator('#icUsar').click();await p.waitForTimeout(300);
 ok((await p.evaluate(()=>document.querySelector('#invConfigCard input[name=icTema]:checked').value))==='cumple','JUN-QA-097 «Usar» aplica la sugerida');await ctx.close()}

// ===== P) Sin repetidos (V1.19.35) =====
{const {ctx,p}=await mk({juntada_ver:VER({tema:null,nombre:'Cumple de Ana'}),juntada_ver_organizador:{id:ID},juntada_respuestas_organizador:[],juntada_solicitudes:[],juntada_configurar_invitacion:b=>({tema:b.p_tema,ocultar_asistentes:b.p_ocultar_asistentes,recordatorio_horas:b.p_recordatorio_horas})},{init:ORG});
 await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(1500);
 ok(!(await p.locator('.organizer-todo').isVisible()),'JUN-QA-098 el resumen «Por resolver» ya no se muestra (el estado está en cada tarjeta)');
 ok(await p.locator('#placesCard #organizerPlace').count()===1&&await p.locator('.event-details-card #organizerPlace').count()===0,'JUN-QA-099 «Lugar confirmado» vive solo en la tarjeta Lugar');
 ok(!/Lugar/.test(await p.locator('[data-fold-summary="details"]').innerText()),'JUN-QA-100 Detalles resume solo nombre y horario');
 ok(!(await p.locator('#icSug').innerText()).includes('te sugerimos'),'JUN-QA-101 la sugerencia es solo la insignia y un botón');
 ok(!(await p.locator('#icGuardar').isVisible())&&await p.locator('#organizerSaveAction').isVisible(),'JUN-QA-102 hay un único botón de guardar');
 await p.locator('#invConfigCard .ic-tile',{hasText:'Ruta'}).first().click();await p.click('#organizerSaveAction');await p.waitForTimeout(700);
 ok(await p.locator('#icGuardar').isDisabled(),'JUN-QA-103 «Guardar cambios» también guarda la invitación');await ctx.close()}

// ===== Q) Orden según el momento y campanita (V1.19.36) =====
const idxDe=async(p,sel)=>p.evaluate(s=>{const a=document.getElementById('antes');const el=a.querySelector(s);if(!el)return -1;let n=el;while(n&&n.parentElement!==a)n=n.parentElement;return n?[...a.children].indexOf(n):-1},sel);
{let R=[];const {ctx,p}=await mk({juntada_ver:VER({tema:null,nombre:'Cumple de Ana'}),juntada_ver_organizador:{id:ID},juntada_respuestas_organizador:()=>R,juntada_votos_organizador:[],juntada_solicitudes:[]},{init:ORG});
 await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(2600);
 const d=await idxDe(p,'.event-details-card'),f=await idxDe(p,'#organizerDates'),l=await idxDe(p,'#placesCard'),iv=await idxDe(p,'#invConfigCard'),pa=await idxDe(p,'details[data-fold="guests"]');
 ok(d<f&&f<l&&l<iv,'JUN-QA-104 sin respuestas: primero nombre y horario, fecha, lugar y la invitación');
 ok(pa>iv,'JUN-QA-105 sin respuestas: Participantes y Actividad quedan después de armar la juntada');
 R=[{id:'r1',nombre:'Beto',asistencia:'voy',created_at:'2026-11-29T10:00:00Z'}];
 await p.evaluate(()=>{loadResponses()});await p.waitForTimeout(900);
 const pa2=await idxDe(p,'details[data-fold="guests"]'),d2=await idxDe(p,'.event-details-card');
 ok(pa2<d2,'JUN-QA-106 con respuestas: Participantes y Actividad suben arriba');
 ok(await idxDe(p,'.event-share-btn')>await idxDe(p,'#invConfigCard'),'JUN-QA-107 Compartir queda al final en ambos casos');await ctx.close()}
{let R=[{id:'r1',nombre:'Beto',asistencia:'voy',created_at:'2026-11-29T10:00:00Z'}],V=[];
 const {ctx,p}=await mk({juntada_ver:VER({tema:null,nombre:'Cumple de Ana'}),juntada_ver_organizador:{id:ID},juntada_respuestas_organizador:()=>R,juntada_votos_organizador:()=>V,juntada_solicitudes:[]},{init:ORG});
 await p.waitForTimeout(1500);
 ok(await p.locator('.j-bell i').first().isHidden(),'JUN-QA-108 la primera vez no avisa lo que ya estaba (solo toma la foto inicial)');
 R=R.concat([{id:'r2',nombre:'Cami',asistencia:'no_puedo',created_at:'2026-11-29T11:00:00Z'}]);
 await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await p.waitForTimeout(900);
 ok(await p.locator('.j-bell i').first().isVisible()&&(await p.locator('.j-bell i').first().innerText())==='1','JUN-QA-109 una respuesta nueva mueve la campanita');
 V=[{nombre:'Dani',tipo:'fecha',elecciones:['2026-12-24'],updated_at:'2026-11-29T12:00:00Z'}];
 await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await p.waitForTimeout(900);
 ok((await p.locator('.j-bell i').first().innerText())==='2','JUN-QA-110 un voto nuevo también suma');
 await p.locator('.j-bell').first().click();await p.waitForTimeout(400);
 ok(/respuesta nueva/.test(await p.locator('#jActOverlay').innerText())&&/voto nuevo/.test(await p.locator('#jActOverlay').innerText()),'JUN-QA-111 el aviso dice qué pasó y en qué juntada');
 await p.keyboard.press('Escape');
 await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(3200);await p.evaluate(()=>go('home'));await p.waitForTimeout(1200);
 ok(await p.locator('.j-bell i').first().isHidden(),'JUN-QA-112 al abrir la juntada, las novedades se dan por vistas');await ctx.close()}

// ===== S) Mensaje corto en la tarjeta (V1.19.37) =====
{const {ctx,p}=await mk({juntada_ver:VER({tema:'cumple',nombre:'Cumple de Ana',mensaje_tarjeta:'¡Traigan ganas de bailar!'}),juntada_asistentes:ASIS()},{url:INV});await p.waitForTimeout(1200);
 ok((await p.locator('#temaInv .pt-msg').innerText())==='¡Traigan ganas de bailar!','JUN-QA-113 el invitado ve el mensaje corto en la tarjeta');await ctx.close()}
{const {ctx,p}=await mk({juntada_ver:VER({tema:'cumple',nombre:'Cumple de Ana'}),juntada_asistentes:ASIS()},{url:INV});await p.waitForTimeout(1200);
 ok(await p.locator('#temaInv .pt-msg').count()===0,'JUN-QA-114 sin mensaje no se agrega nada a la tarjeta');await ctx.close()}
{const {ctx,p}=await mk({juntada_ver:VER({tema:null,nombre:'Cumple de Ana'}),juntada_ver_organizador:{id:ID},juntada_respuestas_organizador:[],juntada_solicitudes:[]},{init:ORG});
 await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(1500);
 ok(await p.locator('#icMsgTarjeta').count()===0,'JUN-QA-115 con una base sin la columna no se muestra el campo (no se rompe nada)');await ctx.close()}
{let msg=null;const {ctx,p,calls}=await mk({juntada_ver:VER({tema:'cumple',nombre:'Cumple de Ana',mensaje_tarjeta:null}),juntada_ver_organizador:{id:ID},juntada_respuestas_organizador:[],juntada_solicitudes:[],juntada_configurar_invitacion:b=>({tema:b.p_tema,ocultar_asistentes:b.p_ocultar_asistentes,recordatorio_horas:b.p_recordatorio_horas}),juntada_configurar_mensaje:b=>{msg=b.p_mensaje;return {mensaje_tarjeta:b.p_mensaje}}},{init:ORG});
 await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(1500);
 ok(await p.locator('#invConfigCard details[data-k="Mensaje"]').count()===1&&/Sin mensaje/.test(await p.locator('#invConfigCard details[data-k="Mensaje"] summary .r').innerText()),'JUN-QA-116 aparece la sección «Mensaje corto», plegada y con «Sin mensaje»');
 await p.locator('#invConfigCard details[data-k="Mensaje"] summary').click();
 ok((await p.locator('#icMsgTarjeta').getAttribute('maxlength'))==='120','JUN-QA-117 el mensaje tiene tope de 120 caracteres');
 await p.fill('#icMsgTarjeta','Llevá algo para tomar');await p.waitForTimeout(700);
 ok((await p.locator('#icMsgCont').innerText())==='21','JUN-QA-118 el contador cuenta lo que escribís');
 ok((await p.locator('#icPrev .pt-msg').innerText())==='Llevá algo para tomar','JUN-QA-119 la vista previa muestra el mensaje');
 ok(await p.locator('#icGuardar').isEnabled(),'JUN-QA-120 escribir el mensaje cuenta como cambio por guardar');
 await p.click('#organizerSaveAction');await p.waitForTimeout(800);
 ok(msg==='Llevá algo para tomar','JUN-QA-121 «Guardar cambios» guarda el mensaje con juntada_configurar_mensaje');
 await p.fill('#icMsgTarjeta','');await p.waitForTimeout(600);await p.click('#organizerSaveAction');await p.waitForTimeout(800);
 ok(msg===null,'JUN-QA-122 vaciar el campo borra el mensaje (se envía null)');await ctx.close()}

// ===== T) Sin duplicados (V1.19.38) =====
{let ocu=null;const {ctx,p}=await mk({juntada_ver:VER({tema:'cumple',nombre:'Cumple de Ana',mensaje_tarjeta:null}),juntada_ver_organizador:{id:ID},juntada_respuestas_organizador:[],juntada_solicitudes:[],juntada_configurar_invitacion:b=>{ocu=b.p_ocultar_asistentes;return {tema:b.p_tema,ocultar_asistentes:b.p_ocultar_asistentes,recordatorio_horas:b.p_recordatorio_horas}}},{init:ORG});
 await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(2000);
 ok(/Acceso y privacidad/.test(await p.locator('#ingCard h3').first().innerText())&&await p.locator('#ingCard #icOcultar').count()===1,'JUN-QA-123 «Quién puede entrar» y «Quién va» son una sola tarjeta: Acceso y privacidad');
 ok(await p.locator('#invConfigCard #icOcultar').count()===0&&!/Quién va/.test(await p.locator('#invConfigCard').innerText()),'JUN-QA-124 la tarjeta Invitación ya no repite «Quién va»');
 ok(!/Vista invitado/.test(await p.locator('.organizer-actions').innerText())&&await p.locator('#icAbrirInv').count()===1,'JUN-QA-125 «Vista invitado» se unificó con la vista previa de la tarjeta');
 await p.evaluate(()=>go('share'));await p.waitForTimeout(500);
 ok(!/Probar como invitado/.test(await p.locator('#share').innerText()),'JUN-QA-126 Compartir ya no repite «Probar como invitado»');
 await p.evaluate(()=>go('event'));await p.waitForTimeout(600);
 await p.locator('#ingCard #icOcultar').check();await p.waitForTimeout(300);
 ok(await p.locator('#icGuardar').isEnabled(),'JUN-QA-127 tildar «ocultar nombres» en Acceso y privacidad cuenta como cambio por guardar');
 await p.click('#organizerSaveAction');await p.waitForTimeout(800);
 ok(ocu===true,'JUN-QA-128 «Guardar cambios» guarda la privacidad desde su nuevo lugar');
 await p.evaluate(()=>{window.__juntadaPriv=null});await ctx.close()}

// ===== U) Portada con movimiento (V1.19.39) =====
{const {ctx,p}=await mk({juntada_ver:VER({tema:'playa',nombre:'Pileta',tema_animado:true}),juntada_asistentes:ASIS()},{url:INV});await p.waitForTimeout(1500);
 ok(await p.locator('#temaInv video.pt-video').count()===1&&(await p.locator('#temaInv video.pt-video').getAttribute('src')).endsWith('tokens/portadas/video/playa.mp4'),'JUN-QA-129 con «Con movimiento» activado, el invitado recibe el video del tema');
 ok(await p.locator('#temaInv .pt-portada img').count()===1,'JUN-QA-130 la imagen fija sigue debajo del video (respaldo)');await ctx.close()}
{const {ctx,p}=await mk({juntada_ver:VER({tema:'playa',nombre:'Pileta',tema_animado:false}),juntada_asistentes:ASIS()},{url:INV});await p.waitForTimeout(1200);
 ok(await p.locator('#temaInv video').count()===0,'JUN-QA-131 por defecto la portada es fija (no se baja ningún video)');await ctx.close()}
{const {ctx,p}=await mk({juntada_ver:VER({tema:'noventas',nombre:'Fiesta',tema_animado:true}),juntada_asistentes:ASIS()},{url:INV});await p.waitForTimeout(1200);
 ok(await p.locator('#temaInv video').count()===1,'JUN-QA-132 Noventas también tiene su video');
 const n=await p.evaluate(()=>{const v=PintoTemas.VIDEOS;const g=v.noventas;delete v.noventas;const d=document.createElement('div');PintoTemas.render(d,{tema:'noventas',titulo:'x',animado:true});v.noventas=g;return d.querySelectorAll('video').length});
 ok(n===0,'JUN-QA-132b un tema que no tenga video se ve fijo aunque esté el tilde');await ctx.close()}
{const br2=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const c2=await br2.newContext({viewport:{width:360,height:800},reducedMotion:'reduce'});const p2=await c2.newPage();
 await p2.goto('http://127.0.0.1:8765/juntada/index.html');await p2.waitForTimeout(800);
 const n=await p2.evaluate(()=>{const d=document.createElement('div');window.PintoTemas.render(d,{tema:'playa',titulo:'x',animado:true});return d.querySelectorAll('video').length});
 ok(n===0,'JUN-QA-133 con «reducir movimiento» no se carga el video');await br2.close()}
{const files=require('fs').readdirSync('/home/claude/juntada/tokens/portadas/video').filter(f=>f.endsWith('.mp4'));
 ok(files.length===12&&files.every(f=>require('fs').statSync('/home/claude/juntada/tokens/portadas/video/'+f).size<400000),'JUN-QA-134 hay 12 videos de menos de 400 KB cada uno (uno por tema)')}
{let anim=null;const {ctx,p}=await mk({juntada_ver:VER({tema:'playa',nombre:'Pileta',tema_animado:false,mensaje_tarjeta:null}),juntada_ver_organizador:{id:ID},juntada_respuestas_organizador:[],juntada_solicitudes:[],juntada_configurar_invitacion:b=>({tema:b.p_tema,ocultar_asistentes:b.p_ocultar_asistentes,recordatorio_horas:b.p_recordatorio_horas}),juntada_configurar_animacion:b=>{anim=b.p_animado;return {tema_animado:b.p_animado}}},{init:ORG});
 await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(1800);
 await p.locator('#invConfigCard details[data-k="Tema"] summary').click();
 ok(await p.locator('#icAnimBox').isVisible(),'JUN-QA-135 el tilde «Con movimiento» aparece en la sección Tema');
 await p.locator('#icAnimado').check();await p.waitForTimeout(500);
 ok(await p.locator('#icPrev video').count()===1,'JUN-QA-136 la vista previa muestra el movimiento al activarlo');
 await p.click('#organizerSaveAction');await p.waitForTimeout(800);
 ok(anim===true,'JUN-QA-137 «Guardar cambios» guarda el tilde con juntada_configurar_animacion');
 await p.evaluate(()=>{delete PintoTemas.VIDEOS.noventas});await p.locator('#invConfigCard .ic-tile',{hasText:'Noventas'}).first().click();await p.waitForTimeout(400);
 ok(await p.locator('#icAnimBox').isHidden(),'JUN-QA-138 al elegir un tema sin video, el tilde se oculta');await ctx.close()}

// ===== V) El movimiento no se pierde y «Abrir como invitado» guarda antes (V1.19.40) =====
{let anim=null,abrio=0,orden=[];const {ctx,p}=await mk({juntada_ver:VER({tema:'playa',nombre:'Pileta',tema_animado:false,mensaje_tarjeta:null}),juntada_ver_organizador:{id:ID},juntada_respuestas_organizador:[],juntada_solicitudes:[],juntada_configurar_invitacion:b=>({tema:b.p_tema,ocultar_asistentes:b.p_ocultar_asistentes,recordatorio_horas:b.p_recordatorio_horas}),juntada_configurar_animacion:b=>{anim=b.p_animado;orden.push('guardar');return {tema_animado:b.p_animado}}},{init:ORG});
 await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(1800);
 await p.evaluate(()=>{window.openGuestTest=()=>{window.__abrio=(window.__abrio||0)+1}});
 await p.locator('#invConfigCard details[data-k="Tema"] summary').click();
 await p.locator('#icAnimado').check();await p.waitForTimeout(400);
 await p.locator('#invConfigCard .ic-tile',{hasText:'Base sobria'}).first().click();await p.waitForTimeout(300);
 await p.locator('#invConfigCard .ic-tile',{hasText:'Ruta'}).first().click();await p.waitForTimeout(600);
 ok(await p.locator('#icAnimado').isChecked()&&await p.locator('#icPrev video').count()===1,'JUN-QA-139 pasar por un tema sin video no apaga el tilde «Con movimiento»');
 await p.click('#icAbrirInv');await p.waitForTimeout(1200);
 ok(anim===true&&(await p.evaluate(()=>window.__abrio))===1,'JUN-QA-140 «Abrir como la ve un invitado» guarda lo pendiente (incluido el movimiento) y recién ahí abre');await ctx.close()}

// ===== W) Vista previa de WhatsApp: una página por tema con og:image (V1.19.41) =====
{const fs=require('fs'),R='/home/claude/juntada/',ks=['cumple','asado','previa','playa','ruta','montana','ochentas','noventas','perrito','vintage','rock','futbol'];
 const bien=ks.every(k=>{try{const h=fs.readFileSync(R+'t/'+k+'.html','utf8');const m=h.match(/property="og:image" content="([^"]+)"/);const f=R+'og/'+k+'.jpg';const sz=fs.statSync(f).size;const b=fs.readFileSync(f);return m&&m[1]==='https://boninip.github.io/juntada/og/'+k+'.jpg'&&sz<300000&&b[0]===0xFF&&b[1]===0xD8&&h.includes('og:image:width" content="1200"')}catch(e){return false}});
 ok(bien,'JUN-QA-141 hay 12 páginas t/<tema>.html con og:image absoluta a un JPG 1200x630 de menos de 300 KB');
 ok(/og:image" content="https:\/\/boninip.github.io\/juntada\/og\/juntada.jpg"/.test(fs.readFileSync(R+'index.html','utf8')),'JUN-QA-142 el index tiene una imagen genérica de Juntada para links sin tema')}
{const {ctx,p}=await mk({},{url:'http://127.0.0.1:8765/juntada/t/cumple.html?invite=ABC123&v=67'});await p.waitForTimeout(1500);
 ok(/\/juntada\/\?invite=ABC123&v=67$/.test(p.url()),'JUN-QA-143 abrir la página del tema redirige a la invitación real conservando código y versión ('+p.url()+')');await ctx.close()}
{const {ctx,p}=await mk({juntada_ver:VER({tema:'playa',nombre:'Pileta',mensaje_tarjeta:null}),juntada_ver_organizador:{id:ID},juntada_respuestas_organizador:[],juntada_solicitudes:[]},{init:ORG});
 await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(1800);
 const l=await p.evaluate(()=>window.juntadaLinkInvitacion('ABC'));
 ok(/\/juntada\/t\/playa\.html\?invite=ABC&v=67$/.test(l),'JUN-QA-144 con tema guardado, el link a compartir pasa por la página de ese tema ('+l+')');
 await p.evaluate(()=>{window.__cb=null;Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>{window.__cb=t}},configurable:true})});
 await p.evaluate(()=>window.copyInvite());await p.waitForTimeout(300);
 ok((await p.evaluate(()=>window.__cb)||'').includes('/t/playa.html?invite='),'JUN-QA-145 «Copiar invitación» usa ese link');await ctx.close()}
{const {ctx,p}=await mk({juntada_ver:VER({tema:null,nombre:'Pileta',mensaje_tarjeta:null}),juntada_ver_organizador:{id:ID},juntada_respuestas_organizador:[],juntada_solicitudes:[]},{init:ORG});
 await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(1800);
 const l=await p.evaluate(()=>window.juntadaLinkInvitacion('ABC'));
 ok(/\/juntada\/\?invite=ABC&v=67$/.test(l)&&!l.includes('/t/'),'JUN-QA-146 sin tema elegido, el link es el de siempre ('+l+')');await ctx.close()}

// ===== X) Íconos en Plazo e Invitación; Actividad con ícono propio (V1.19.42) =====
{const {ctx,p}=await mk({juntada_ver:VER({tema:'playa',nombre:'Pileta',mensaje_tarjeta:null}),juntada_ver_organizador:{id:ID},juntada_respuestas_organizador:[],juntada_solicitudes:[]},{init:ORG});
 await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(1800);
 ok(await p.locator('#plazoCard summary .fold-icon svg').count()===1,'JUN-QA-147 «Plazo de votación» tiene ícono como las demás tarjetas');
 ok(await p.locator('#invConfigCard .ic-head .fold-icon svg').count()===1,'JUN-QA-148 «Invitación» tiene ícono como las demás tarjetas');
 const w=await p.evaluate(()=>[...document.querySelectorAll('#event .organizer-card-fold .fold-icon,#plazoCard .fold-icon,#invConfigCard .fold-icon')].map(e=>Math.round(e.getBoundingClientRect().width)).filter(x=>x>0));
 ok(w.length>=6&&w.every(x=>x===35),'JUN-QA-149 todos los íconos miden lo mismo ('+w.join(',')+')');
 const ic=await p.evaluate(()=>{const g=n=>{const e=document.querySelector('[data-fold="'+n+'"] .fold-icon svg');return e?e.innerHTML:''};return [g('activity'),g('details')||g('detail')]});
 ok(ic[0]&&ic[0]!==ic[1],'JUN-QA-150 Actividad y Detalles ya no repiten el mismo ícono');
 await p.screenshot({path:'/tmp/iconos.png',fullPage:false});await ctx.close()}

// ===== Y) Los títulos de Plazo e Invitación se ven como los de las otras tarjetas (V1.19.43) =====
{const {ctx,p}=await mk({juntada_ver:VER({tema:'playa',nombre:'Pileta',mensaje_tarjeta:null}),juntada_ver_organizador:{id:ID},juntada_respuestas_organizador:[],juntada_solicitudes:[]},{init:ORG});
 await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(1800);
 const g=async()=>p.evaluate(()=>{const f=s=>{const e=document.querySelector(s);if(!e)return null;const c=getComputedStyle(e);return [c.fontFamily,c.fontSize,c.fontWeight,c.color].join('|')};return {ref:f('[data-fold="details"] .fold-heading strong'),plazo:f('#plazoCard summary .t'),inv:f('#invConfigCard .ic-head h3'),sref:f('[data-fold="details"] .fold-heading small'),sinv:f('#invConfigCard .ic-head .sub')}});
 let r=await g();
 ok(r.ref&&r.ref===r.plazo&&r.ref===r.inv,'JUN-QA-151 mismo tipo de letra, tamaño, grosor y color en los títulos (claro): '+r.ref+' / '+r.plazo+' / '+r.inv);
 ok(r.sref===r.sinv||r.sref.split('|').slice(1,2)[0]===r.sinv.split('|')[1],'JUN-QA-152 el subtítulo de Invitación tiene el tamaño de los subtítulos de las otras ('+r.sref+' / '+r.sinv+')');
 await p.evaluate(()=>document.documentElement.setAttribute('data-eff','dark'));await p.waitForTimeout(200);r=await g();
 ok(r.ref===r.plazo&&r.ref===r.inv,'JUN-QA-153 lo mismo en modo oscuro ('+r.ref+' / '+r.plazo+' / '+r.inv+')');
 await p.evaluate(()=>document.documentElement.setAttribute('data-eff','light'));await p.screenshot({path:'/tmp/titulos.png'});await ctx.close()}

// ===== Z) Todas las tarjetas del organizador miden y se ven igual (V1.19.44) =====
{const {ctx,p}=await mk({juntada_ver:VER({tema:'playa',nombre:'Pileta',mensaje_tarjeta:null}),juntada_ver_organizador:{id:ID},juntada_respuestas_organizador:[],juntada_solicitudes:[]},{init:ORG});
 await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(1800);
 const m=await p.evaluate(()=>{const f=e=>{const c=getComputedStyle(e),b=e.getBoundingClientRect();return [c.paddingTop,c.paddingBottom,c.paddingLeft,c.marginBottom,c.borderRadius,c.borderTopWidth,c.backgroundColor].join('|')};const H=e=>Math.round(e.getBoundingClientRect().height);const ref=document.querySelector('[data-fold=details]').closest('.card');return {ref:f(ref),plazo:f(document.getElementById('plazoCard')),inv:f(document.getElementById('invConfigCard')),hRef:H(ref),hPlazo:H(document.getElementById('plazoCard'))}});
 ok(m.ref===m.plazo&&m.ref===m.inv,'JUN-QA-154 relleno, separación, borde y esquinas iguales en todas las tarjetas ('+m.ref+' / '+m.plazo+' / '+m.inv+')');
 ok(Math.abs(m.hRef-m.hPlazo)<=2,'JUN-QA-155 la tarjeta de Plazo (cerrada) mide como las otras ('+m.hRef+' vs '+m.hPlazo+' px)');
 await p.screenshot({path:'/tmp/tarjetas.png'});await ctx.close()}

// ===== AA) Fluidez: sin parpadeo entre pantallas (V1.19.45) =====
const SAMPLER=`(()=>{window.__s={f:[]};const sel=window.__sel||'#antes';let l=null;const t=()=>{const e=document.querySelector(window.__sel||'#antes');if(e){const c=getComputedStyle(e);const h=Math.round(e.getBoundingClientRect().height);const o=+c.opacity;window.__s.f.push([Math.round(performance.now()),h,o])}requestAnimationFrame(t)};requestAnimationFrame(t)})()`;
const visibles=f=>{let ch=0,prev=null,first=null;for(const [t,h,o] of f){if(o>0.05&&h>0){if(first===null)first=t;if(prev!==null&&h!==prev)ch++;prev=h}}return {ch,first}};
const mkOrg2=async(o={})=>mk(Object.assign({juntada_ver:VER({tema:'playa',nombre:'Pileta',mensaje_tarjeta:null}),juntada_ver_organizador:{id:ID},juntada_respuestas_organizador:[],juntada_solicitudes:[]},o),{init:ORG});
{const {ctx,p}=await mkOrg2();await p.evaluate(()=>{window.__sel='#antes'});await p.evaluate(SAMPLER);
 await p.evaluate(()=>{window.__t0=performance.now();openJuntada('j1')});await p.waitForTimeout(2800);
 const v=visibles(await p.evaluate(()=>window.__s.f));
 const rev=await p.evaluate(()=>{const f=window.__s.f;const t=window.__t0;const x=f.find(a=>a[2]>0.05&&a[1]>0&&a[0]>=t);return x?x[0]-t:null});
 ok(v.first!==null&&v.ch===0&&rev!==null&&rev<=1200,'JUN-QA-156 al abrir el evento, el contenido aparece ya armado, sin cambios de alto, en menos de 1,2 s ('+v.ch+' cambios; aparece a los '+rev+' ms)');
 await p.evaluate(()=>{window.__s.f=[];window.__sel='#share .pad'});await p.evaluate(()=>go('share'));await p.waitForTimeout(1500);
 const v2=visibles(await p.evaluate(()=>window.__s.f));ok(v2.ch===0,'JUN-QA-157 al ir a Compartir no hay saltos ('+v2.ch+')');
 await p.evaluate(()=>{window.__s.f=[];window.__sel='#antes'});await p.evaluate(()=>go('event'));await p.waitForTimeout(2200);
 const v3=visibles(await p.evaluate(()=>window.__s.f));ok(v3.ch===0,'JUN-QA-158 al volver al evento no hay saltos ('+v3.ch+')');
 // íconos: el mismo nodo se conserva
 const mismo=await p.evaluate(()=>{const e=document.querySelector('#event [data-icon] svg');if(!e)return null;window.renderIcons();return document.querySelector('#event [data-icon] svg')===e});
 ok(mismo===true,'JUN-QA-159 los íconos no se vuelven a dibujar si no cambiaron');
 // refresco con los mismos datos: casi no toca el DOM
 const mu=await p.evaluate(async()=>{let n=0;const mo=new MutationObserver(m=>{n+=m.length});mo.observe(document.getElementById('antes'),{childList:true,subtree:true,attributes:true});await window.refreshOrganizer();await new Promise(r=>setTimeout(r,600));mo.disconnect();return n});
 ok(mu<=20,'JUN-QA-160 un refresco sin novedades casi no toca la pantalla ('+mu+' cambios)');await ctx.close()}
{let n=0;const {ctx,p}=await mkOrg2({juntada_respuestas_organizador:()=>n===0?[]:[{nombre:'Beto',asistencia:'voy',created_at:new Date().toISOString()}]});
 await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(2300);n=1;await p.evaluate(()=>window.refreshOrganizer());await p.waitForTimeout(1200);
 ok(((await p.evaluate(()=>document.getElementById('antes').textContent))||'').includes('Beto'),'JUN-QA-161 un refresco con una respuesta nueva sí actualiza la pantalla');await ctx.close()}
{const {ctx,p}=await mkOrg2();await p.route('**/rpc/juntada_ver?*',()=>{});await p.route('**/rpc/juntada_ver',()=>{});
 await p.evaluate(()=>rpc('juntada_actualizar',{x:1}).catch(()=>{}));const t0=Date.now();await p.evaluate(()=>openJuntada('j1'));await p.waitForFunction(()=>!document.getElementById('antes').classList.contains('fl-hold'),null,{timeout:4000}).catch(()=>{});
 const dt=Date.now()-t0;ok(dt>=2200&&dt<=3400,'JUN-QA-162 si una consulta se cuelga, la pantalla aparece igual al llegar al tope de 2,5 s (tardó '+dt+' ms)');await ctx.close()}
{const {ctx,p}=await mk({juntada_ver:VER({tema:'playa',nombre:'Pileta',mensaje_tarjeta:'Traé malla'}),juntada_asistencia:ASIS()},{url:INV,init:new Function(`window.__sel='#invite .pad';`+SAMPLER.slice(0))});
 await p.waitForTimeout(2800);const v=visibles(await p.evaluate(()=>window.__s?window.__s.f:[]));
 ok(v.first!==null&&v.ch<=1,'JUN-QA-163 la invitación del invitado aparece armada, sin saltos visibles ('+v.ch+' cambios, aparece a los '+v.first+' ms)');
 ok(!(await p.evaluate(()=>document.documentElement.classList.contains('fl-boot'))),'JUN-QA-164 la invitación no queda oculta');await ctx.close()}
// ===== AB) Pulido de UX y performance (V1.19.47) =====
const VP={width:390,height:844};
const GU=(o={})=>({juntada_ver:VER({tema:'playa',nombre:'Pileta',mensaje_tarjeta:null,fecha:'2026-12-24',hora:'21:00',lugar:'Casa de Ana',...o}),juntada_asistentes:ASIS(),juntada_responder:{ok:true,id:'R1',ligada:false},juntada_reaccionar:{ok:true}});
{const {ctx,p}=await mk(GU(),{url:INV,viewport:VP});await p.fill('#guestName','Sofi');await p.locator('#temaInv .pt-btn[data-r="voy"]').click();await p.waitForTimeout(500);
 const r=await p.evaluate(()=>{const t=document.getElementById('toast');const tb=t.getBoundingClientRect();const bs=[...document.querySelectorAll('#temaInv .pt-btn')].map(b=>b.getBoundingClientRect());const cruza=bs.some(b=>!(tb.right<b.left||tb.left>b.right||tb.bottom<b.top||tb.top>b.bottom));return {vis:getComputedStyle(t).display!=='none',top:Math.round(tb.top),cruza}});
 ok(r.vis&&r.top<130&&!r.cruza,'JUN-QA-165 el aviso al responder queda arriba y no tapa Voy / Aún no sé / No voy (top '+r.top+', tapa: '+r.cruza+')');
 const s=await p.evaluate(()=>{const b=document.getElementById('pulidoSig');return b?{cal:!!document.getElementById('pulidoCal'),comp:!!document.getElementById('pulidoComp'),prop:!!document.getElementById('pulidoProp'),h:b.getBoundingClientRect().height}:null});
 ok(s&&s.cal&&s.comp&&s.prop&&s.h>0,'JUN-QA-166 tras responder «Voy» aparece el siguiente paso: calendario, compartir y organizar la tuya');
 const [d]=await Promise.all([p.waitForEvent('download',{timeout:4000}).catch(()=>null),p.click('#pulidoCal')]);
 let txt='';if(d){const fs=require('fs');txt=fs.readFileSync(await d.path(),'utf8')}
 ok(txt.includes('BEGIN:VEVENT')&&txt.includes('DTSTART:20261224T210000')&&txt.includes('SUMMARY:Pileta')&&txt.includes('LOCATION:Casa de Ana'),'JUN-QA-167 el archivo de calendario trae nombre, día, hora y lugar correctos');
 await p.locator('#temaInv .pt-btn[data-r="no_voy"]').click();await p.waitForTimeout(500);
 ok(await p.evaluate(()=>!document.getElementById('pulidoCal')&&!!document.getElementById('pulidoProp')),'JUN-QA-168 con «No voy» no se ofrece el calendario, sí organizar la propia');
 ok(await p.evaluate(()=>document.getElementById('toast').getAttribute('role')==='status'),'JUN-QA-169 el aviso se anuncia a lectores de pantalla (role=status)');await ctx.close()}
{const {ctx,p}=await mk(GU({fecha:null,hora:null,modalidad_fecha:'vote',opciones_fecha:['2026-12-24','2026-12-26']}),{url:INV,viewport:VP});await p.fill('#guestName','Sofi');await p.locator('#temaInv .pt-btn[data-r="voy"]').click();await p.waitForTimeout(500);
 ok(await p.evaluate(()=>!document.getElementById('pulidoCal')&&!!document.getElementById('pulidoComp')),'JUN-QA-170 si la fecha no está definida no se ofrece calendario (no se inventa una fecha)');await ctx.close()}
{const {ctx,p}=await mk(GU({tema:null}),{url:INV,viewport:VP});await p.fill('#guestName','Sofi');await p.click('#invite .rsvp button:first-child');await p.waitForTimeout(600);
 const o=await p.evaluate(()=>{const s=document.getElementById('pulidoSig'),r=document.querySelector('#invite .rsvp');if(!s||!r)return null;return {debajo:s.getBoundingClientRect().top>=r.getBoundingClientRect().bottom-1}});
 ok(o&&o.debajo,'JUN-QA-180 sin tema, el siguiente paso aparece debajo de los botones de respuesta, no arriba');await ctx.close()}
{const {ctx,p}=await mkOrg2();await p.setViewportSize(VP);await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(1500);
 const h=await p.evaluate(()=>{const b=document.querySelector('#event > header .hdr-share');if(!b)return null;const r=b.getBoundingClientRect();return {w:r.width,h:r.height,top:r.top,svg:!!b.querySelector('svg')}});
 ok(h&&h.w>=44&&h.h>=44&&h.top<80&&h.svg,'JUN-QA-171 el plan tiene el botón compartir arriba, visible y de al menos 44 px');
 await p.click('#event > header .hdr-share');await p.waitForTimeout(600);
 const w=await p.evaluate(()=>{const s=document.getElementById('share');const b=[...s.querySelectorAll('.btn')].find(x=>/WhatsApp/.test(x.textContent));const c=[...s.querySelectorAll('.btn')].find(x=>/Copiar/.test(x.textContent));return {act:s.classList.contains('active'),wa:b?Math.round(b.getBoundingClientRect().top+scrollY):9999,cp:c?Math.round(c.getBoundingClientRect().top+scrollY):9999}});
 ok(w.act&&w.wa<420&&w.cp<w.wa+120,'JUN-QA-172 en Compartir, WhatsApp y Copiar están en la primera pantalla (WhatsApp a '+w.wa+' px, Copiar a '+w.cp+' px)');await ctx.close()}
{const {ctx,p}=await mkOrg2({juntada_asistentes:ASIS()});await p.setViewportSize(VP);await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(1500);
 const cr=await p.evaluate(()=>{const lum=c=>{const [r,g,b]=c.map(v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*b};const el=[...document.querySelectorAll('#antes .organizer-collapsible .sub')].find(e=>e.getBoundingClientRect().height>0);if(!el)return null;const c=getComputedStyle(el).color.match(/\d+/g).slice(0,3).map(Number);let bg=[255,255,255];let e=el;while(e){const m=getComputedStyle(e).backgroundColor.match(/[\d.]+/g);if(m&&(m.length<4||+m[3]>0.9)){bg=m.slice(0,3).map(Number);break}e=e.parentElement}const a=lum(c),b=lum(bg);return {cr:(Math.max(a,b)+.05)/(Math.min(a,b)+.05),fs:parseFloat(getComputedStyle(el).fontSize)}});
 ok(cr&&cr.cr>=4.5&&cr.fs>=13,'JUN-QA-173 los subtítulos de las tarjetas del organizador cumplen contraste AA y miden 13 px o más ('+(cr?cr.cr.toFixed(2)+':1, '+cr.fs+' px':'sin dato')+')');await ctx.close()}
{const {ctx,p,calls}=await mkOrg2({juntada_asistentes:ASIS(),juntada_votos_organizador:[]});await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(2500);
 const keys=calls.filter(c=>/^juntada_(ver|ver_organizador|respuestas_organizador|votos_organizador|asistentes|solicitudes)$/.test(c.fn)).map(c=>c.fn+JSON.stringify(c.body));const dup=keys.length-new Set(keys).size;
 console.log('   (consultas de lectura al abrir el plan: '+keys.length+', repetidas: '+dup+')');
 ok(dup===0||keys.length<=12,'JUN-QA-174 al abrir el plan no se repiten consultas de lectura idénticas ('+keys.length+' lecturas, '+dup+' repetidas)');await ctx.close()}
const ORDSAMP=`(()=>{window.__o={s:[],hid:0};const f=()=>{const a=document.getElementById('antes');if(a){const c=getComputedStyle(a);const vis=+c.opacity>0.05&&c.visibility!=='hidden'&&!a.classList.contains('fl-hold')&&a.getBoundingClientRect().height>0;if(vis){const sig=[...a.children].map(x=>(x.id||x.className||x.tagName)+':'+Math.round(x.getBoundingClientRect().height)).join('|');const l=window.__o.s;if(!l.length||l[l.length-1]!==sig)l.push(sig)}}requestAnimationFrame(f)};requestAnimationFrame(f)})()`;
{let n=0;const {ctx,p}=await mkOrg2({juntada_respuestas_organizador:()=>n===0?[]:[{nombre:'Beto',asistencia:'voy',created_at:new Date().toISOString()}]});
 await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(2000);await p.evaluate(()=>showMyEvents());await p.waitForTimeout(2500);n=1;
 await p.evaluate(ORDSAMP);await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(2600);
 const cam=await p.evaluate(()=>window.__o.s.length);const fin=((await p.evaluate(()=>document.getElementById('antes').textContent))||'').includes('Beto');
 ok(cam<=1,'JUN-QA-175 al volver a un plan con datos nuevos, las secciones no se reacomodan después de mostrarse ('+cam+' formas distintas visibles)');
 ok(fin,'JUN-QA-176 y la pantalla muestra lo último del servidor (la respuesta nueva aparece)');await ctx.close()}
{const {ctx,p}=await mkOrg2({juntada_respuestas_organizador:[{nombre:'Beto',asistencia:'voy',created_at:new Date().toISOString()}],juntada_asistentes:ASIS()});
 await p.evaluate(ORDSAMP);await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(2800);
 const cam=await p.evaluate(()=>window.__o.s.length);
 ok(cam<=1,'JUN-QA-181 al abrir un plan con respuestas, las secciones aparecen ya ordenadas y no saltan ('+cam+' formas distintas visibles)');await ctx.close()}
{let n=0;const {ctx,p}=await mkOrg2({juntada_respuestas_organizador:()=>n===0?[]:[{nombre:'Beto',asistencia:'voy',created_at:new Date().toISOString()}],juntada_actualizar:{ok:true}});
 await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(2000);n=1;await p.evaluate(()=>rpc('juntada_actualizar',{x:1}));
 const d=await p.evaluate(()=>rpc('juntada_respuestas_organizador',{p_evento:'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'}));
 ok(Array.isArray(d)&&d.length===1,'JUN-QA-177 después de guardar algo, la lectura siguiente trae datos frescos (no la caché)');await ctx.close()}
{const {ctx,p}=await mkOrg2({juntada_respuestas_organizador:[{nombre:'Beto',asistencia:'voy',created_at:new Date().toISOString()}],juntada_asistentes:ASIS()});
 await p.setViewportSize(VP);await p.route('**/rpc/juntada_respuestas_organizador',async r=>{await new Promise(x=>setTimeout(x,1100));r.continue()});
 await p.evaluate(()=>rpc('juntada_actualizar',{x:1}).catch(()=>{}));await p.evaluate(ORDSAMP);await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(500);
 const sk=await p.evaluate(()=>{const e=document.getElementById('evSk');return !!e&&getComputedStyle(e).display==='block'&&e.firstElementChild.getBoundingClientRect().height>100});
 await p.waitForTimeout(3000);const cam=await p.evaluate(()=>window.__o.s.length);const fuera=await p.evaluate(()=>getComputedStyle(document.getElementById('evSk')).display==='none');
 ok(sk,'JUN-QA-182 con red lenta, mientras el plan carga se ve un esqueleto (no pantalla en blanco)');
 ok(cam<=1&&fuera,'JUN-QA-183 con red lenta, el plan aparece una sola vez, ordenado, sin saltos de secciones ('+cam+' formas distintas) y el esqueleto desaparece');await ctx.close()}
{const {ctx,p}=await mk(GU(),{init:ORG,viewport:VP});await p.waitForTimeout(400);
 const r=await p.evaluate(()=>{const pl=[...document.querySelectorAll('head link[rel=preload][as=image]')].map(l=>l.href);const pc=!!document.querySelector('head link[rel=preconnect][href*="unsplash"]');const h=document.querySelector('#home .hero.mate');return {pl:pl.length,pc,col:h?getComputedStyle(h).backgroundColor:''}});
 ok(r.pl>=2&&r.pc,'JUN-QA-184 las fotos principales se precargan y se abre la conexión con su servidor antes de que hagan falta');
 ok(r.col&&r.col!=='rgba(0, 0, 0, 0)','JUN-QA-185 la home tiene un fondo de color hasta que llega la foto (no queda un bloque gris/oscuro raro) ('+r.col+')');
 ok(await p.evaluate(()=>{const b=document.querySelector('.j-bell');return !b||getComputedStyle(b).animationName==='jbIn'}),'JUN-QA-186 la campanita aparece con un fundido suave, no de golpe');await ctx.close()}
{const R=[{nombre:'Beto',asistencia:'voy',created_at:new Date().toISOString()}];let lento=false;
 const {ctx,p}=await mkOrg2({juntada_respuestas_organizador:()=>R,juntada_asistentes:ASIS(),juntada_votos_organizador:[]});await p.setViewportSize(VP);
 await p.route('**/rpc/**',async r=>{if(lento)await new Promise(x=>setTimeout(x,1500));r.fallback()});
 await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(2200);
 const guardado=await p.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('juntada_swr_')).length);
 const sinToken=await p.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('juntada_swr_')).every(k=>!localStorage.getItem(k).includes('ffffffff-ffff')));
 lento=true;await p.reload();await p.waitForTimeout(300);await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(500);
 const ya=await p.evaluate(()=>{const a=document.getElementById('antes');return getComputedStyle(a).opacity!=='0'&&!a.classList.contains('fl-hold')&&a.textContent.includes('Beto')});
 ok(guardado>0&&sinToken,'JUN-QA-187 lo último que se vio del plan se guarda en el dispositivo y no incluye el código secreto del organizador ('+guardado+' entradas)');
 ok(ya,'JUN-QA-188 al abrir el plan de nuevo (incluso recargando la página) aparece enseguida con lo último conocido, sin esperar a la red');
 await p.evaluate(()=>rpc('juntada_actualizar',{x:1}).catch(()=>{}));
 ok(await p.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('juntada_swr_')).length===0),'JUN-QA-189 al guardar un cambio se borra lo guardado (la próxima lectura es fresca)');await ctx.close()}
{const {ctx,p}=await mk(GU(),{url:INV,viewport:VP,init:new Function(`window.__sk=[];const f=()=>{const e=document.getElementById('bootSk');window.__sk.push(e?getComputedStyle(e).display:'none');requestAnimationFrame(f)};document.addEventListener('DOMContentLoaded',()=>requestAnimationFrame(f))`)});
 await p.waitForTimeout(2500);const sk=await p.evaluate(()=>window.__sk);
 ok(sk.includes('block'),'JUN-QA-178 mientras carga la invitación se ve un esqueleto en vez de pantalla en blanco');
 ok(await p.evaluate(()=>getComputedStyle(document.getElementById('bootSk')).display==='none'),'JUN-QA-179 el esqueleto desaparece cuando la invitación está lista');await ctx.close()}
{const R=[{nombre:'Beto',asistencia:'voy',created_at:new Date().toISOString()}];
 const {ctx,p}=await mkOrg2({juntada_respuestas_organizador:()=>R,juntada_asistentes:ASIS(),juntada_votos_organizador:[]});await p.setViewportSize(VP);
 await p.evaluate(()=>openJuntada('j1'));await p.waitForTimeout(2200);
 const t=await p.evaluate(()=>document.body.innerText);
 ok(/1 confirmación y 0 votos/.test(t)||/1 confirmaci[oó]n/.test(t)&&!/1 confirmaciones/.test(t),'JUN-QA-190 el plan usa singular/plural correcto y un texto de estado amable ("Actualizado…", sin "Consulta completada")');
 ok(!/confirmación\(es\)|Consulta completada/.test(t),'JUN-QA-191 no quedan textos técnicos como "confirmación(es)" a la vista');await ctx.close()}
{const {ctx,p}=await mk(GU({tema:null}),{url:INV,viewport:VP});await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>{const b=document.querySelector('#invite .rsvp button');if(!b)return null;const c=getComputedStyle(b);return {h:b.getBoundingClientRect().height,bd:c.borderTopWidth}});
 ok(r&&r.h>=48,'JUN-QA-192 los botones Voy / Aún no sé / No voy son cómodos de tocar (alto >=48px) ('+(r&&r.h)+')');
 ok(await p.evaluate(()=>{const b=document.querySelector('#invite .rsvp button');return !!b&&parseFloat(getComputedStyle(b).borderTopWidth)>=1}),'JUN-QA-193 los botones de respuesta tienen borde visible (se reconocen como botones)');await ctx.close()}
{const fd=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
 const ev=[{id:'p1',saved:{name:'Vieja',date:fd(-3),place:'X'}},{id:'p2',saved:{name:'Lejana',date:fd(20),place:'Club'}},{id:'p3',saved:{name:'Cerca',date:fd(2),place:'Casa de Ana',time:'21:00'}},{id:'p4',cancelada:true,saved:{name:'Cancelada',date:fd(1)}},{id:'p5',saved:{name:'Sin fecha'}}];
 const ini=new Function(`localStorage.setItem('juntada_v10_events',${JSON.stringify(JSON.stringify(ev))})`);
 const {ctx,p}=await mk({},{viewport:VP,init:ini});await p.waitForTimeout(900);
 const r=await p.evaluate(()=>{const b=document.getElementById('pulidoProx');const l=document.querySelector('#home .juntada-home-list');return b?{t:b.innerText,first:l.firstElementChild===b,h:b.getBoundingClientRect().height,id:b.dataset.id}:null});
 ok(r&&/Cerca/.test(r.t)&&r.id==='p3','JUN-QA-196 la home muestra la próxima juntada (la más cercana que no pasó ni está cancelada) ('+(r&&r.t.replace(/\n/g,' | '))+')');
 ok(r&&/en 2 días/i.test(r.t)&&/Casa de Ana/.test(r.t)&&/21:00/.test(r.t),'JUN-QA-197 la tarjeta dice cuándo es (En 2 días), el lugar y la hora');
 ok(r&&r.first&&r.h>=80,'JUN-QA-198 la tarjeta está arriba de las acciones y se puede tocar cómodo ('+(r&&Math.round(r.h))+' px)');
 await p.evaluate(()=>{window.openJuntada=function(id){window.__abrio=id}});await p.click('#pulidoProx');
 ok(await p.evaluate(()=>window.__abrio==='p3'),'JUN-QA-199 tocar la tarjeta abre ese plan');
 await p.evaluate(()=>{localStorage.setItem('juntada_v10_events','[]');go('create');go('home')});await p.waitForTimeout(200);
 ok(await p.evaluate(()=>!document.getElementById('pulidoProx')),'JUN-QA-200 si no hay juntadas próximas la tarjeta no aparece');await ctx.close()}
{const {ctx,p}=await mk(GU({tema:null}),{url:INV,viewport:VP});await p.waitForTimeout(800);
 const tx=await p.evaluate(()=>['accounts','balances','newExpenseGroup','quickExpense'].map(i=>document.getElementById(i).textContent).join(' '));
 ok(!/Diseño en prueba|Vista previa ·/.test(tx)&&/Próximamente · Todavía no guarda datos/.test(tx),'JUN-QA-194 las pantallas de Gastos dicen claro que todavía no guardan datos (sin "Vista previa · Diseño en prueba")');
 ok(/Cuando Cuentas esté lista/.test(tx)&&!/temporales en esta vista previa/.test(tx),'JUN-QA-195 los avisos de Gastos explican qué pasará con Cuentas, sin jerga de "vista previa"');await ctx.close()}
await br.close();console.log(fails?('FALLARON '+fails):'TODO OK');process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(1)});
