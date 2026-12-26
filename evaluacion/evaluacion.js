/* INATTY · evaluación inicial completa: segundo paso, después del formulario corto. Mismas preguntas y mismo formulario de Google de siempre. */
(()=>{const box=document.getElementById('fx');if(!box)return;
const URL_='https://docs.google.com/forms/d/e/1FAIpQLSdaZWx9rqO_kJI7fc-EQJVtnsCO_-Zu2kf1NSggsNr89_s7kg/formResponse', N=8, KEY='inattyEval1';
const steps=[...box.querySelectorAll('.fs[data-s]')].filter(s=>s.dataset.s!=='done'), done=box.querySelector('.fdone');
const P=document.getElementById('fxP'), Sb=document.getElementById('fxS'), M=document.getElementById('fxM');
const KS=["Tú", "Tu cuerpo", "Tu meta", "Tu entrenamiento", "Tu salud", "Tu día a día", "Tu comida", "Para terminar"]; let cur=0, sending=false;
const ev=(n,p)=>{try{if(window.gtag)gtag('event',n,p||{});}catch(e){}};
let V={};try{V=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){V={};}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(V));}catch(e){}};
const qs=[...box.querySelectorAll('.fq')];
/* Segundo paso (?paso=2) y respuestas del formulario corto guardadas en este teléfono: no se preguntan otra vez, pero sí se mandan */
const P2=new URLSearchParams(location.search).get('paso')==='2';
let Y=null;try{Y=JSON.parse(localStorage.getItem('inattyCorto')||'null');}catch(e){}
const YA={nombre:'1710828162',correo:'emailAddress',whatsapp:'687586795',objetivo:'1049563099',experiencia:'353812686'};
if(P2){const h=document.querySelector('#evaluacion .kick'),l=document.querySelector('#evaluacion .lead');if(h)h.textContent='Segundo paso';if(l)l.textContent='Ya aplicaste a tu coaching online. Ahora cuéntame de tu cuerpo, tu entrenamiento, tu salud y tu comida para ver si somos para ti y cómo armar tu plan.';}
if(Y&&Object.keys(YA).every(k=>String(Y[k]||'').trim())){const L=document.querySelector('#evaluacion .apl-l li:nth-child(2)'),l0=L&&L.textContent;
 const qY=qs.filter(q=>Object.values(YA).includes(q.dataset.id));for(const k in YA)V[YA[k]]=Y[k];
 qY.forEach(q=>{q.style.display='none';});if(L)L.textContent='14 respuestas son obligatorias y las demás son opcionales';
 const c=document.createElement('div');c.className='fya';const t=document.createElement('p');t.textContent='Ya tengo tu nombre, correo, WhatsApp, objetivo y experiencia, '+String(Y.nombre).trim().split(/\s+/)[0]+'. No te los vuelvo a pedir.';
 const b=document.createElement('button');b.type='button';b.textContent='Cambiar esos datos';b.addEventListener('click',()=>{qY.forEach(q=>{q.style.display='';});if(L)L.textContent=l0;c.remove();});
 c.append(t,b);const h3=steps[0].querySelector('.fh');h3.after(c);}
/* Segundo paso en otro teléfono: solo pide el correo; nombre, contacto, objetivo y experiencia los completa el Apps Script (conCorto) con el formulario corto */
else if(P2){const L=document.querySelector('#evaluacion .apl-l li:nth-child(2)'),l0=L&&L.textContent,qC=qs.filter(q=>[YA.nombre,YA.whatsapp,YA.objetivo,YA.experiencia].includes(q.dataset.id)),qE=qs.find(q=>q.dataset.id===YA.correo),pE=qE.previousElementSibling,nE=qE.querySelector('.fn'),n0=nE.textContent;
 qC.forEach(q=>{q.hidden=true;});if(L)L.textContent='15 respuestas son obligatorias y las demás son opcionales';nE.textContent='El mismo correo que pusiste en tu primer formulario.';
 const c=document.createElement('div');c.className='fya';const t=document.createElement('p');t.textContent='Pon el mismo correo de tu primer formulario. Así no vuelves a escribir tu nombre, tu WhatsApp, tu objetivo ni tu experiencia.';
 const b=document.createElement('button');b.type='button';b.textContent='No lo llené o usé otro correo';b.addEventListener('click',()=>{qC.forEach(q=>{q.hidden=false;});if(L)L.textContent=l0;nE.textContent=n0;pE.after(qE);c.remove();});
 c.append(t,b);steps[0].querySelector('.fh').after(c);c.after(qE);}
function gender(){return V['1831235503']||'';}
function syncFat(){const g=gender();qs.forEach(q=>{if(q.dataset.g)q.hidden=g?q.dataset.g!==g:q.dataset.g!=='Hombre';});}
function paint(q){const id=q.dataset.id,v=V[id];q.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===v)));
 const o=q.querySelector('.oth');if(o){o.hidden=v!=='__other_option__';o.value=V[id+'o']||'';}
 const f=q.querySelector('input.fi:not(.oth),textarea.fi');if(f&&document.activeElement!==f)f.value=V[id]||'';}
qs.forEach(q=>{const id=q.dataset.id;paint(q);
 q.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;V[id]=b.dataset.v;q.classList.remove('bad');q.querySelector('.fe').hidden=true;paint(q);if(id==='1831235503')syncFat();save();
  const o=q.querySelector('.oth');if(o&&!o.hidden)o.focus();});
 q.addEventListener('input',e=>{const t=e.target;if(t.classList.contains('oth'))V[id+'o']=t.value;else V[id]=t.value;q.classList.remove('bad');q.querySelector('.fe').hidden=true;save();});});
syncFat();
function show(i){cur=i;steps.forEach((s,k)=>s.hidden=k!==i);P.hidden=i===0;Sb.textContent=i===N-1?'Enviar mi evaluación':'Siguiente';
 document.getElementById('fxN').textContent='Paso '+(i+1)+' de '+N;document.getElementById('fxK').textContent=KS[i];document.getElementById('fxB').style.width=((i+1)/N*100).toFixed(1)+'%';
 M.hidden=true;const r=box.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.6)scrollTo({top:scrollY+r.top-84,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
function ok(q){if(q.hidden||q.dataset.req!=='1')return true;const v=(V[q.dataset.id]||'').trim();if(!v)return false;if(v==='__other_option__'&&!(V[q.dataset.id+'o']||'').trim())return false;
 if(q.dataset.ty==='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v))return false;if(q.dataset.ty==='num'&&!/^\d+([.,]\d+)?$/.test(v))return false;return true;}
function check(i){let first=null;steps[i].querySelectorAll('.fq').forEach(q=>{const g=ok(q);q.classList.toggle('bad',!g);q.querySelector('.fe').hidden=g;if(!g&&!first)first=q;});
 if(first){const r=first.getBoundingClientRect();scrollTo({top:scrollY+r.top-110,behavior:'smooth'});const f=first.querySelector('input,textarea,button');if(f)f.focus({preventScroll:true});}return !first;}
P.addEventListener('click',()=>{if(cur>0)show(cur-1);});
Sb.addEventListener('click',async()=>{if(sending)return;if(!check(cur))return;ev('evaluacion_paso',{paso:cur+1});if(cur<N-1){show(cur+1);return;}
 const d=new URLSearchParams();qs.forEach(q=>{if(q.hidden)return;const id=q.dataset.id,v=(V[id]||'').trim();if(!v)return;
  if(q.dataset.ty==='date'){const m=v.match(/^(\d{4})-(\d{2})-(\d{2})$/);if(m){d.append('entry.'+id+'_year',m[1]);d.append('entry.'+id+'_month',String(+m[2]));d.append('entry.'+id+'_day',String(+m[3]));}return;}
  d.append(/^\d+$/.test(id)?'entry.'+id:id,v);if(v==='__other_option__')d.append('entry.'+id+'.other_option_response',(V[id+'o']||'').trim());});
 d.append('entry.66260604','Coaching Online — Seguimiento 1 a 1 y planificación personalizada a distancia.');d.append('fvv','1');d.append('pageHistory',[...Array(N).keys()].join(','));
 sending=true;Sb.disabled=true;Sb.textContent='Enviando…';
 try{await fetch(URL_,{method:'POST',mode:'no-cors',body:d});
  ev('evaluacion_enviada',{servicio:'online'});
  const n=(V['1710828162']||'').trim().split(/\s+/)[0];document.getElementById('fxOk').textContent=n?('Listo, '+n+'.'):'Listo.';
  steps.forEach(s=>s.hidden=true);done.hidden=false;P.hidden=true;Sb.hidden=true;box.querySelector('.fhd').hidden=true;try{localStorage.removeItem(KEY);localStorage.removeItem('inattyCorto');}catch(e){}
  {const nm=(V['1710828162']||'').trim(),em=(V['emailAddress']||'').trim();
   const tx='Hola Emmanuel, '+(nm?'soy '+nm+'. Ya':'ya')+' mandé mi evaluación inicial en inattytraining.com.'+(em?' Mi correo: '+em+'.':'');
   const wl='https://wa.me/528123720970?text='+encodeURIComponent(tx);const a=document.getElementById('fxWa');a.href=wl;a.addEventListener('click',()=>ev('whatsapp_abierto',{desde:'evaluacion'}));
   setTimeout(()=>{ev('whatsapp_abierto',{desde:'evaluacion_auto'});try{location.href=wl;}catch(e){}},2500);} /* el WhatsApp se abre solo con el mensaje listo (Emmanuel, 20-dic-2026) */
  const r=box.getBoundingClientRect();if(r.top<0)scrollTo({top:scrollY+r.top-84});}
 catch(e){M.textContent='No se pudo enviar. Tus respuestas siguen guardadas en este teléfono. Revisa tu conexión y vuelve a tocar «Enviar mi evaluación».';M.hidden=false;Sb.textContent='Enviar mi evaluación';}
 sending=false;Sb.disabled=false;});
})();
