/* INATTY · formulario corto: un paso, 5 preguntas. Solo coaching online (Emmanuel, 25-dic-2026).
   DESTINO son los datos del formulario corto de Google. Si DESTINO.url está vacío, no dice «enviado»: muestra el aviso y el botón de WhatsApp. */
(()=>{const box=document.getElementById('fx');if(!box)return;
const DESTINO={url:'https://docs.google.com/forms/d/e/1FAIpQLSdxCOZN8CrxUZhHaasEWxuk5JFYUbnwJB24ohy_Y3bCV9q_6A/formResponse',objetivo:'1864797153',experiencia:'1887179621',nombre:'663896974',whatsapp:'447438670',correo:'1366741956'};
const KEY='inattyApp2', VIEJO='inattyApp1', TEL='528128730580';
const ORDEN=['objetivo','experiencia','nombre','whatsapp','correo'];
const PARA={'Ganancia de masa muscular':' para ganar músculo','Pérdida de grasa':' para perder grasa','Recomposición corporal':' para recomposición corporal','Competición':' para competir'};
const $=i=>document.getElementById(i), done=box.querySelector('.fdone'), paso=box.querySelector('.fs[data-s="0"]');
const Sb=$('fxS'), M=$('fxM'), WaE=$('fxWaE'); let sending=false;
const ev=(n,p)=>{try{if(window.gtag)gtag('event',n,p||{});}catch(e){}};

/* borrador: se guarda solo en el teléfono de la persona */
let V={};try{V=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){V={};}
try{const o=JSON.parse(localStorage.getItem(VIEJO)||'null');
 if(o){const pasa={objetivo:'1049563099',experiencia:'353812686',nombre:'1710828162'};
  for(const k in pasa)if(!V[k]&&o[pasa[k]])V[k]=o[pasa[k]];
  localStorage.setItem(KEY,JSON.stringify(V));localStorage.removeItem(VIEJO);}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(V));}catch(e){}};

const qs=[...box.querySelectorAll('.fq')];
const val=k=>String(V[k]||'').trim();
function paint(q){const id=q.dataset.id;q.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===V[id])));
 const f=q.querySelector('input.fi');if(f&&document.activeElement!==f)f.value=V[id]||'';}
function mal(q,si){q.classList.toggle('bad',si);q.querySelector('.fe').hidden=!si;const f=q.querySelector('input.fi');if(f)f.setAttribute('aria-invalid',String(si));}
qs.forEach(q=>{const id=q.dataset.id;paint(q);
 q.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;V[id]=b.dataset.v;mal(q,false);paint(q);save();});
 q.addEventListener('input',e=>{V[id]=e.target.value;mal(q,false);save();});});
function ok(q){const v=val(q.dataset.id);if(q.dataset.ty==='tel'){const n=v.replace(/\D/g,'').length;return n>=10&&n<=15;}if(q.dataset.ty==='email')return /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(v);return q.dataset.ty==='text'?v.length>1:!!v;}
function check(){let first=null;qs.forEach(q=>{const g=ok(q);mal(q,!g);if(!g&&!first)first=q;});
 if(first){const r=first.getBoundingClientRect();scrollTo({top:scrollY+r.top-110,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});const f=first.querySelector('input,button');if(f)f.focus({preventScroll:true});}return !first;}

function mensaje(enviada){
 return 'Hola Emmanuel, soy '+val('nombre')+'. '+(enviada?'Acabo de mandar mi aplicación en inattytraining.com. ':'Quiero aplicar desde inattytraining.com. ')
  +'Me interesa el coaching online'+(PARA[val('objetivo')]||'')+'. Llevo '+val('experiencia')+' entrenando.'+(enviada?'':' Mi WhatsApp: '+val('whatsapp')+'. Mi correo: '+val('correo')+'.');}
const liga=t=>'https://wa.me/'+TEL+'?text='+encodeURIComponent(t);
async function enviar(datos){
 if(!DESTINO.url)throw new Error('sin destino');
 const c=new AbortController(), t=setTimeout(()=>c.abort(),20000);
 try{await fetch(DESTINO.url,{method:'POST',mode:'no-cors',body:datos,signal:c.signal});}finally{clearTimeout(t);}
}
function abrirWhatsApp(url){location.href=url;}

box.querySelector('form').addEventListener('submit',async e=>{e.preventDefault();if(sending||!check())return;
 ev('formulario_paso',{paso:1});
 const d=new URLSearchParams();ORDEN.forEach(k=>d.append('entry.'+DESTINO[k],val(k)));d.append('fvv','1');d.append('pageHistory','0');
 sending=true;Sb.disabled=true;Sb.textContent='Enviando…';M.hidden=true;WaE.hidden=true;
 try{await enviar(d);
  ev('generate_lead',{formulario:'aplicar'});ev('formulario_enviado',{servicio:'online'});
  const wl=liga(mensaje(true));$('fxOk').textContent='Listo, '+val('nombre').split(/\s+/)[0]+'.';
  const a=$('fxWa');a.href=wl;a.addEventListener('click',()=>ev('whatsapp_abierto',{desde:'formulario'}));
  paso.hidden=true;Sb.hidden=true;$('fxFin').hidden=true;done.hidden=false;try{const y={at:Date.now()};ORDEN.forEach(k=>{y[k]=val(k);});localStorage.setItem('inattyCorto',JSON.stringify(y));}catch(x){} /* para no volver a preguntar lo mismo en la evaluación, solo en este teléfono */
  V={};try{localStorage.removeItem(KEY);}catch(x){}
  setTimeout(()=>{ev('whatsapp_abierto',{desde:'formulario_auto'});try{abrirWhatsApp(wl);}catch(x){}},2500); /* el WhatsApp se abre solo con el mensaje listo (Emmanuel, 20-dic-2026) */
  const r=box.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.6)scrollTo({top:scrollY+r.top-84});}
 catch(x){M.textContent='No se pudo enviar. Tus respuestas siguen aquí: vuelve a intentar o mándamelas por WhatsApp.';M.hidden=false;WaE.href=liga(mensaje(false));WaE.hidden=false;Sb.textContent='Enviar mi aplicación';}
 sending=false;Sb.disabled=false;});
$('fxWaE').addEventListener('click',()=>ev('whatsapp_abierto',{desde:'formulario_error'}));
})();
