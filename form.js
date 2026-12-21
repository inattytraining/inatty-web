
(()=>{const box=document.getElementById('fx');if(!box)return;
const URL_='https://docs.google.com/forms/d/e/1FAIpQLSdaZWx9rqO_kJI7fc-EQJVtnsCO_-Zu2kf1NSggsNr89_s7kg/formResponse', N=8, KEY='inattyApp1';
const steps=[...box.querySelectorAll('.fs[data-s]')].filter(s=>s.dataset.s!=='done'), done=box.querySelector('.fdone');
const P=document.getElementById('fxP'), Sb=document.getElementById('fxS'), M=document.getElementById('fxM');
const KS=["Tú", "Tu cuerpo", "Tu meta", "Tu entrenamiento", "Tu salud", "Tu día a día", "Tu comida", "Para terminar"]; let cur=0, sending=false;
const ev=(n,p)=>{try{if(window.gtag)gtag('event',n,p||{});}catch(e){}};
let V={};try{V=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){V={};}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(V));}catch(e){}};
const qs=[...box.querySelectorAll('.fq')];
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
function show(i){cur=i;steps.forEach((s,k)=>s.hidden=k!==i);P.hidden=i===0;Sb.textContent=i===N-1?'Enviar mi aplicación':'Siguiente';
 document.getElementById('fxN').textContent='Paso '+(i+1)+' de '+N;document.getElementById('fxK').textContent=KS[i];document.getElementById('fxB').style.width=((i+1)/N*100).toFixed(1)+'%';
 M.hidden=true;const r=box.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.6)scrollTo({top:scrollY+r.top-84,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
function ok(q){if(q.hidden||q.dataset.req!=='1')return true;const v=(V[q.dataset.id]||'').trim();if(!v)return false;if(v==='__other_option__'&&!(V[q.dataset.id+'o']||'').trim())return false;
 if(q.dataset.ty==='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v))return false;if(q.dataset.ty==='num'&&!/^\d+([.,]\d+)?$/.test(v))return false;return true;}
function check(i){let first=null;steps[i].querySelectorAll('.fq').forEach(q=>{const g=ok(q);q.classList.toggle('bad',!g);q.querySelector('.fe').hidden=g;if(!g&&!first)first=q;});
 if(first){const r=first.getBoundingClientRect();scrollTo({top:scrollY+r.top-110,behavior:'smooth'});const f=first.querySelector('input,textarea,button');if(f)f.focus({preventScroll:true});}return !first;}
P.addEventListener('click',()=>{if(cur>0)show(cur-1);});
Sb.addEventListener('click',async()=>{if(sending)return;if(!check(cur))return;ev('formulario_paso',{paso:cur+1});if(cur<N-1){show(cur+1);return;}
 const d=new URLSearchParams();qs.forEach(q=>{if(q.hidden)return;const id=q.dataset.id,v=(V[id]||'').trim();if(!v)return;
  if(q.dataset.ty==='date'){const m=v.match(/^(\d{4})-(\d{2})-(\d{2})$/);if(m){d.append('entry.'+id+'_year',m[1]);d.append('entry.'+id+'_month',String(+m[2]));d.append('entry.'+id+'_day',String(+m[3]));}return;}
  d.append(/^\d+$/.test(id)?'entry.'+id:id,v);if(v==='__other_option__')d.append('entry.'+id+'.other_option_response',(V[id+'o']||'').trim());});
 d.append('fvv','1');d.append('pageHistory',[...Array(N).keys()].join(','));
 sending=true;Sb.disabled=true;Sb.textContent='Enviando…';
 try{await fetch(URL_,{method:'POST',mode:'no-cors',body:d});
  ev('generate_lead',{formulario:'aplicar'});ev('formulario_enviado',{servicio:(V['66260604']||'').startsWith('Coaching Online')?'online':'presencial'});
  const n=(V['1710828162']||'').trim().split(/\s+/)[0];document.getElementById('fxOk').textContent=n?('Listo, '+n+'.'):'Listo.';
  steps.forEach(s=>s.hidden=true);done.hidden=false;P.hidden=true;Sb.hidden=true;box.querySelector('.fhd').hidden=true;try{localStorage.removeItem(KEY);}catch(e){}
  {const nm=(V['1710828162']||'').trim(),sv=(V['66260604']||'').startsWith('Coaching Online')?'coaching online':'coaching presencial',ob=(V['1049563099']||'').trim(),em=(V['emailAddress']||'').trim();
   const tx='Hola Emmanuel, soy '+(nm||'')+'. Acabo de mandar mi aplicación en inattytraining.com. Me interesa el '+sv+(ob&&ob!=='__other_option__'?' para '+ob.toLowerCase():'')+'.'+(em?' Mi correo: '+em+'.':'');
   const wl='https://wa.me/528128730580?text='+encodeURIComponent(tx);const a=document.getElementById('fxWa');a.href=wl;a.addEventListener('click',()=>ev('whatsapp_abierto',{desde:'formulario'}));
   setTimeout(()=>{ev('whatsapp_abierto',{desde:'formulario_auto'});try{location.href=wl;}catch(e){}},2500);} /* el WhatsApp se abre solo con el mensaje listo (Emmanuel, 20-dic-2026) */
  const r=box.getBoundingClientRect();if(r.top<0)scrollTo({top:scrollY+r.top-84});}
 catch(e){M.textContent='No se pudo enviar. Revisa tu conexión y vuelve a tocar «Enviar», o usa el formulario de Google de abajo.';M.hidden=false;Sb.textContent='Enviar mi aplicación';}
 sending=false;Sb.disabled=false;});
})();
