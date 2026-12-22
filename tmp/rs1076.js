/* ---------- INATTY · v1076 · Relojes del Diario como openGym (Emmanuel, 21-dic-2026) ----------
   1) Franja fija arriba mientras el entreno está iniciado: entreno, tiempo, series hechas, «Terminar» y barra de avance.
   2) La pausa corre dentro de la franja amarilla «Pausa entre series» de «Por ejercicio» (amarillo original), con −15 s, +15 s, pausar y Saltar.
      Si el ejercicio no tiene pausa escrita (no hay franja), sigue la cápsula de abajo.
   3) Ejercicios por segundos: la casilla de repeticiones es el cronómetro (▶ meta → ■ corriendo → anota los segundos). Reemplaza el recuadro de v1075. */
(function () {
 const OR = '#F2912D', GR = '#6E9E8B';
 const A = () => window.APP;
 const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
 const dk = () => (((A().store || {}).theme) || 'Oscuro') !== 'Claro';
 const ms = (s) => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
 const st = document.createElement('style'); st.id = 'rs76-css';
 st.textContent = `[data-sw75]{display:none!important}body.rs76s #drest{display:none!important}body.rs76h #fin-bar,body.rs76h #fin-bar2{display:none!important}
#rs76h{position:fixed;left:0;right:0;z-index:9300;font-family:Archivo,system-ui,sans-serif;box-sizing:border-box}
#rs76h .w{max-width:520px;margin:0 auto;padding:8px max(14px,env(safe-area-inset-right,0px)) 8px max(14px,env(safe-area-inset-left,0px))}
#rs76h button,[data-rs76] button,[data-rs76c]{font-family:Archivo,system-ui,sans-serif;cursor:pointer}`;
 document.head.appendChild(st);
 function ctx() { const a = A(); if (!a || !a.store || a.curScreen !== 'RutinaV2' || !a.entOf) return null; const ent = a.ui.rut || a.ui.ent || (a.nextEnt && a.nextEnt()); const E = ent && a.entOf(ent); if (!E || !E.ex) return null; const j = a.curMC(); const ses = (a.store.ses || {})[ent + '-' + j] || {}; return { a, ent, E, j, ses }; }

 /* ---------- 1) franja de arriba ---------- */
 function header(c) { let h = document.getElementById('rs76h'); const on = c && c.ses.start && !c.ses.end && Date.now() - c.ses.start < 6 * 3600e3 && !document.getElementById('rt795');
  document.body.classList.toggle('rs76h', !!on);
  if (!on) { if (h) { h.remove(); const ap = document.getElementById('app'); if (ap && ap.__rs76p != null) { ap.style.paddingTop = ap.__rs76p; ap.__rs76p = null; } } return; }
  const D = dk(), bg = D ? '#120F0C' : '#FFFFFF', tx = D ? '#F5F2EE' : '#141414', mu = D ? '#A39E97' : '#6B6560', ln = D ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.12)', tr = D ? '#2C2C2E' : '#F2F0EC';
  let s = { n: 0, d: 0 }; try { s = c.a.sets(c.ent, c.j) || s; } catch (e) {}
  const mnu = document.getElementById('mnu787'); let top = 0; try { if (mnu) { const r = mnu.getBoundingClientRect(); const fx = getComputedStyle(mnu).position; if ((fx === 'fixed' || fx === 'sticky') && r.bottom > 0) top = Math.round(r.bottom); } } catch (e) {}
  if (!h) { h = document.createElement('div'); h.id = 'rs76h'; h.setAttribute('data-noprem', '1'); h.setAttribute('data-nofx', '1'); document.body.appendChild(h); }
  h.style.top = top + 'px'; h.style.background = bg; h.style.borderBottom = '1px solid ' + ln; h.style.color = tx;
  const pct = s.n ? Math.round(s.d / s.n * 100) : 0; const title = (c.E.title || ('Entreno ' + c.ent)) + (c.E.sub ? ' · ' + c.E.sub : '');
  const html = `<div class="w"><div style="display:flex;align-items:center;gap:10px"><div style="flex:1;min-width:0"><b style="display:block;font-size:14.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(title)}</b><span style="font:700 13px Archivo,sans-serif;color:${mu};font-variant-numeric:tabular-nums"><span data-rs76t>${ms((Date.now() - c.ses.start) / 1000)}</span> · ${s.d}/${s.n} series</span></div><button type="button" data-rs76end style="height:36px;padding:0 16px;border:0;border-radius:18px;background:${GR};color:#fff;font-weight:800;font-size:14px">Terminar</button></div><div style="height:5px;border-radius:3px;background:${tr};margin-top:7px;overflow:hidden"><div style="width:${pct}%;height:100%;background:${OR};border-radius:3px"></div></div></div>`;
  const sig = html.replace(/<span data-rs76t>[^<]*<\/span>/, '');
  if (h.__s !== sig) { h.innerHTML = html; h.__s = sig; } else { const t = h.querySelector('[data-rs76t]'); const v = ms((Date.now() - c.ses.start) / 1000); if (t && t.textContent !== v) t.textContent = v; }
  const ap = document.getElementById('app'); const need = (h.offsetHeight || 64) + 'px'; if (ap) { if (ap.__rs76p == null) ap.__rs76p = ap.style.paddingTop || ''; if (ap.style.paddingTop !== need) ap.style.paddingTop = need; } }

 /* ---------- 2) pausa en la franja amarilla ---------- */
 function strip(c) { const a = c && c.a; const R = a && a.rest; let any = false;
  if (R && R.pz != null && R.end) R.end = Date.now() + R.pz * 1000; /* pausada: no avanza */
  document.querySelectorAll('section[data-xv-card] div').forEach((el) => { if (el.__rs76 || (el.children.length === 0 && /^◷ Pausa entre series/.test(el.textContent))) { if (!el.__rs76) { el.__rs76 = 1; el.__o = el.innerHTML; el.__os = el.getAttribute('style') || ''; el.setAttribute('data-rs76', ''); } any = true; paintStrip(el, a); } });
  document.body.classList.toggle('rs76s', any); }
 function paintStrip(el, a) { const R = a.rest || {}; const left = R.end ? a.restLeft() : 0; const done = R.end && left <= 0 && Date.now() - R.end < 6000; const D = dk();
  const yc = D ? '#F2C14E' : '#9A6B12', yb = D ? '#2b2410' : '#FBF0D2', fill = D ? 'rgba(242,193,78,.22)' : 'rgba(242,193,78,.42)', tx = D ? '#F5F2EE' : '#141414';
  if (!(R.end && (left > 0 || done))) { if (el.__act) { el.setAttribute('style', el.__os); el.innerHTML = el.__o; el.__act = 0; el.__h = ''; } return; }
  const tot = Math.max(1, +R.dur || 90), frac = done ? 1 : Math.max(0, Math.min(1, left / tot)); const paused = R.pz != null;
  const btn = `height:36px;padding:0 8px;border:0;background:transparent;color:${tx};font-weight:800;font-size:13.5px`;
  const html = `<div style="position:relative;overflow:hidden"><div style="position:absolute;left:0;top:0;bottom:0;width:${(frac * 100).toFixed(1)}%;background:${done ? 'rgba(110,158,139,.25)' : fill};transition:width .4s linear"></div><div style="position:relative;display:flex;align-items:center;gap:4px;padding:8px 10px"><div style="display:flex;flex-direction:column;min-width:76px;text-align:left"><b style="font:800 32px/1 'Big Shoulders Display',Archivo,sans-serif;font-variant-numeric:tabular-nums;color:${done ? GR : yc}">${done ? '¡Sigue!' : Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0')}</b><span style="font:700 11px Archivo,sans-serif;color:${yc}">${paused ? 'En pausa' : 'Pausa entre series'}</span></div><span style="flex:1"></span>${done ? '' : `<button type="button" data-rs76p="-15" aria-label="Quitar 15 segundos" style="${btn}">−15 s</button><button type="button" data-rs76p="15" aria-label="Agregar 15 segundos" style="${btn}">+15 s</button><button type="button" data-rs76z aria-label="${paused ? 'Seguir' : 'Pausar'}" style="${btn};width:34px">${paused ? '▶' : '❚❚'}</button>`}<button type="button" data-rs76k style="height:38px;padding:0 14px;border:0;border-radius:11px;background:linear-gradient(180deg,#F7D774,#F2C14E 60%,#D9A92E);color:#111;font-weight:800;font-size:13.5px">${done ? 'Cerrar' : 'Saltar'}</button></div></div>`;
  if (!el.__act) { el.__act = 1; el.style.padding = '0'; el.style.background = yb; el.style.textAlign = 'left'; }
  if (el.__h !== html) { el.innerHTML = html; el.__h = html; } }

 /* ---------- 3) casilla-cronómetro para ejercicios por segundos ---------- */
 let SW = null; /* { id, t0 } */
 function cells(c) { const U = window.INATTY_ENTP; if (!U) return;
  document.querySelectorAll('section[data-xv-card][data-xv-ex]').forEach((sec) => { const ex = c.E.ex[+sec.getAttribute('data-xv-ex')]; if (!ex) return; let name = ex.name; try { name = (c.a.exShown && c.a.exShown(c.ent, ex, c.j)) || ex.name; } catch (e) {}
   const seg = !/\u21c4/.test(String(name)) && (U.uniOf(name) === 'seg' || ex.tm);
   sec.querySelectorAll('input[data-xv-rp]').forEach((inp) => { const id = c.ent + ':' + ex.key + ':' + c.j + ':' + inp.getAttribute('data-xv-rp'); let b = inp.nextElementSibling && inp.nextElementSibling.hasAttribute('data-rs76c') ? inp.nextElementSibling : null;
    const want = seg && !String(inp.value).trim();
    if (!want) { if (b) b.remove(); if (inp.__rs76h) { inp.style.display = ''; inp.__rs76h = 0; } return; }
    if (!b) { b = document.createElement('button'); b.type = 'button'; b.setAttribute('data-rs76c', id); inp.after(b); }
    if (!inp.__rs76h) { inp.style.display = 'none'; inp.__rs76h = 1; }
    const run = SW && SW.id === id; const tgt = parseInt(inp.getAttribute('placeholder'), 10);
    const lab = (run ? '\u25A0\u00A0' + ms((Date.now() - SW.t0) / 1000) : '\u25B6\u00A0' + (isFinite(tgt) && tgt > 0 ? ms(tgt) : '0:00'));
    const css = `width:100%;min-width:0;height:38px;border-radius:10px;font:800 16px 'Big Shoulders Display','Arial Narrow',Archivo,sans-serif;font-variant-numeric:tabular-nums;white-space:nowrap;padding:0 2px;overflow:hidden;border:${run ? '0' : '1.5px solid ' + OR};background:${run ? OR : 'transparent'};color:${run ? '#111' : OR}`;
    if (b.__c !== css) { b.style.cssText = css; b.__c = css; } if (b.textContent !== lab) b.textContent = lab; b.setAttribute('aria-label', run ? 'Parar y anotar los segundos' : 'Empezar cronómetro'); }); }); }

 function tick() { const c = ctx(); if (!c) { header(null); document.body.classList.remove('rs76s'); return; } header(c); strip(c); cells(c); }
 const toast = (m) => { try { A().toast && A().toast(m); } catch (e) {} };
 document.addEventListener('click', (e) => { const t = e.target; if (!t || !t.closest) return; const a = A(); if (!a) return;
  if (t.closest('[data-rs76end]')) { const b = document.querySelector('#fin-bar [data-fin="end"]') || document.querySelector('#fin-bar2 [data-fin="end"]'); if (b) b.click(); return; }
  const p = t.closest('[data-rs76p]'); if (p && a.rest && a.rest.end) { const d = +p.getAttribute('data-rs76p'); if (a.rest.pz != null) a.rest.pz = Math.max(1, a.rest.pz + d); a.rest.end = Math.max(Date.now() + 1000, a.rest.end + d * 1000); a.rest.dur = Math.max(1, (+a.rest.dur || 90) + d); a.rest.beeped = false; tick(); return; }
  if (t.closest('[data-rs76z]') && a.rest && a.rest.end) { if (a.rest.pz != null) { a.rest.end = Date.now() + a.rest.pz * 1000; delete a.rest.pz; } else a.rest.pz = a.restLeft(); tick(); return; }
  if (t.closest('[data-rs76k]')) { a.startRest(0); tick(); return; }
  const cb = t.closest('[data-rs76c]'); if (cb) { e.preventDefault(); const id = cb.getAttribute('data-rs76c');
   if (SW && SW.id === id) { const s = Math.max(1, Math.round((Date.now() - SW.t0) / 1000)); SW = null; const inp = cb.previousElementSibling; if (inp && inp.matches('input[data-xv-rp]')) { try { const set = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set; set.call(inp, String(s)); inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true })); toast(s + ' segundos anotados.'); } catch (er) { toast('Fueron ' + s + ' segundos.'); } } }
   else { SW = { id, t0: Date.now() }; try { navigator.vibrate && navigator.vibrate(60); } catch (er) {} }
   tick(); } }, true);
 setInterval(tick, 400);
 window.INATTY_RS76 = { tick };
})();
