/* ---------- INATTY · v1079 · Medida propia (Emmanuel, 22-dic-2026, opciones 3B + 3C) ----------
   3B · Al crear «Otra medida», botones rápidos con nombres comunes que todavía no tienes (llenan el nombre).
   3C · El coach le pide una medida al cliente desde su ficha (pestaña Check-ins): se guarda en clients/<uid>/d/coach → medReq [{k, l, cada, tip, at}].
        La app del cliente la agrega a sus medidas propias (custom.medx) y le avisa en PROGRESS › Cuerpo hasta que la anote. */
(function () {
 const A = () => window.APP;
 const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
 const f1 = (v) => String(Math.round(v * 10) / 10).replace('.', ',');
 const dk = () => (((A().store || {}).theme) || 'Oscuro') !== 'Claro';
 const QUICK = ['Muñeca', 'Tobillo', 'Rodilla', 'Glúteo', 'Brazo contraído', 'Brazo relajado', 'Pecho bajo', 'Cintura en el ombligo'];
 const have = () => { const a = A(); return (a.CIRC || []).map((q) => q[1]).concat((((a.store.custom || {}).medx) || []).map((q) => q.l)).map((x) => String(x).toLowerCase()); };
 const last = (meas, k) => { const ds = Object.keys(meas || {}).filter((d) => meas[d] && meas[d].circ && meas[d].circ[k] != null && meas[d].circ[k] !== '').sort(); return ds.length ? { d: ds[ds.length - 1], v: +String(meas[ds[ds.length - 1]].circ[k]).replace(',', '.') } : null; };
 const daysAgo = (iso) => Math.round((Date.now() - new Date(iso + 'T12:00:00')) / 864e5);

 /* ---------- 3B: botones rápidos ---------- */
 function chips() { const inp = document.querySelector('[data-cuerpo] [data-cunm]'); if (!inp) return; const lab = inp.closest('label') || inp.parentElement; if (!lab) return;
  let row = lab.nextElementSibling && lab.nextElementSibling.hasAttribute('data-md79q') ? lab.nextElementSibling : null; const H = have(); const L = QUICK.filter((n) => H.indexOf(n.toLowerCase()) < 0);
  if (!L.length) { if (row) row.remove(); return; }
  const D = dk(), bg = D ? '#2a2420' : '#F1EBE3', tx = D ? '#F5F2EE' : '#141414'; const cur = String(inp.value || '').trim().toLowerCase();
  const html = L.map((n) => `<button type="button" data-md79n="${esc(n)}" style="border:${cur === n.toLowerCase() ? '1.5px solid #F2912D' : '0'};border-radius:999px;padding:6px 11px;background:${cur === n.toLowerCase() ? 'rgba(242,145,45,.16)' : bg};color:${cur === n.toLowerCase() ? '#A9632F' : tx};font:700 12.5px Archivo,sans-serif;cursor:pointer">+ ${esc(n)}</button>`).join('');
  if (!row) { row = document.createElement('div'); row.setAttribute('data-md79q', ''); row.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px'; lab.after(row); }
  if (row.__h !== html) { row.innerHTML = html; row.__h = html; } }

 /* ---------- 3C cliente: lo que pidió el coach ---------- */
 function reqs() { const a = A(); return (((a.coach || {}).medReq) || []).filter((q) => q && q.k && q.l); }
 function syncClient() { const a = A(); if (!a || !a.store || a.isCoach && !a.coach) return; const R = reqs(); if (!R.length) return; const C = a.store.custom = a.store.custom || {}; C.medx = C.medx || []; let ch = false;
  R.forEach((q) => { if (!C.medx.some((x) => x.k === q.k)) { const same = C.medx.find((x) => String(x.l).toLowerCase() === String(q.l).toLowerCase()); if (same) return; C.medx.push({ k: q.k, l: q.l, coach: 1 }); ch = true; } });
  if (ch && a.save) a.save(); }
 function pend() { const a = A(); const C = (a.store.custom || {}); return reqs().map((q) => { const k = ((C.medx || []).find((x) => x.k === q.k || String(x.l).toLowerCase() === String(q.l).toLowerCase()) || {}).k || q.k; const L = last(a.store.meas, k); const cada = Math.max(1, +q.cada || 2); return { q, k, L, due: !L || daysAgo(L.d) >= cada * 7 }; }).filter((x) => x.due); }
 function cardClient() { const a = A(); const host = document.querySelector('[data-cuerpo]'); let el = document.getElementById('md79c'); if (!a || a.curScreen !== 'Metricas' || !host) { if (el) el.remove(); return; }
  const P = pend(); if (!P.length) { if (el) el.remove(); return; }
  const D = dk(), bg = D ? '#161616' : '#FFFFFF', tx = D ? '#F5F2EE' : '#141414', mu = D ? '#A39E97' : '#5E5850';
  const html = P.map((x) => `<div style="font-family:Archivo,system-ui,sans-serif;background:${bg};border:1.5px solid #F2912D;border-radius:18px;padding:13px;color:${tx};display:flex;flex-direction:column;gap:6px"><b style="font-size:15px">Tu coach te pidió una medida${x.L ? '' : ' nueva'}</b><span style="font-size:12.5px;line-height:1.4;color:${mu}">${esc(x.q.l)}, en cm, cada ${Math.max(1, +x.q.cada || 2) === 1 ? 'semana' : Math.max(1, +x.q.cada || 2) + ' semanas'}.${x.q.tip ? ' ' + esc(x.q.tip) : ''}${x.L ? ' Última: ' + f1(x.L.v) + ' cm hace ' + daysAgo(x.L.d) + ' días.' : ''}</span><button type="button" data-cuaddk="${esc(x.k)}" style="align-self:flex-start;height:40px;padding:0 16px;border:0;border-radius:13px;background:linear-gradient(180deg,#FFB466,#F2912D 60%,#D47A22);color:#111;font:800 13.5px Archivo,sans-serif;cursor:pointer">+ Anotar ${esc(x.q.l)}</button></div>`).join('');
  if (!el) { el = document.createElement('div'); el.id = 'md79c'; el.setAttribute('data-noprem', '1'); el.setAttribute('data-nofx', '1'); el.style.cssText = 'display:flex;flex-direction:column;gap:10px;margin:0 0 12px'; }
  if (el.parentElement !== host || host.firstElementChild !== el) host.insertBefore(el, host.firstChild);
  if (el.__h !== html) { el.innerHTML = html; el.__h = html; } }

 /* ---------- 3C coach: pedir una medida desde la ficha ---------- */
 let FORM = false, ERR = '';
 function cardCoach() { const g = window.__md79; document.querySelectorAll('[data-md79-host]').forEach((host) => { if (!g || !g.uid) return; const a = A();
  const D = dk(), bg = D ? '#161616' : '#FFFFFF', ln = D ? '#2C2C2C' : '#DDD6CD', tx = D ? '#F5F2EE' : '#141414', mu = D ? '#A39E97' : '#5E5850', inS = `height:40px;border-radius:10px;border:1px solid ${ln};background:${D ? '#0E0E0E' : '#FAF8F5'};color:${tx};padding:0 10px;font:700 14px Archivo,sans-serif`;
  const R = (((g.cd || {}).medReq) || []); const meas = (g.main || {}).meas || {}; const mx = (((g.main || {}).custom || {}).medx) || [];
  const rows = R.map((q, i) => { const k = (mx.find((x) => x.k === q.k || String(x.l).toLowerCase() === String(q.l).toLowerCase()) || {}).k || q.k; const L = last(meas, k); return `<div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid ${ln}"><div style="flex:1;min-width:0"><b style="font-size:14px">${esc(q.l)}</b><div style="font-size:12px;color:${mu}">cm · cada ${Math.max(1, +q.cada || 2)} sem · ${L ? 'última ' + f1(L.v) + ' cm (' + daysAgo(L.d) + ' días)' : 'todavía sin anotar'}</div></div><button type="button" data-md79del="${i}" style="height:32px;padding:0 10px;border-radius:10px;border:1px solid ${ln};background:transparent;color:${mu};font:700 12px Archivo,sans-serif;cursor:pointer">Quitar</button></div>`; }).join('');
  const form = FORM ? `<div style="display:flex;flex-direction:column;gap:8px;margin-top:8px"><input data-md79l type="text" maxlength="30" placeholder="Qué medida (ej.: Pantorrilla)" style="${inS}"><div style="display:flex;gap:8px"><label style="flex:1;display:flex;flex-direction:column;gap:3px;font-size:11.5px;font-weight:700;color:${mu}">Cada cuántas semanas<input data-md79c type="number" min="1" max="12" value="2" style="${inS}"></label></div><input data-md79t type="text" maxlength="90" placeholder="Cómo medirla (opcional)" style="${inS}"><span style="min-height:15px;font-size:12px;font-weight:700;color:#D9774A">${esc(ERR)}</span><div style="display:flex;gap:8px"><button type="button" data-md79save style="flex:1;height:42px;border:0;border-radius:13px;background:linear-gradient(180deg,#FFB466,#F2912D 60%,#D47A22);color:#111;font:800 13.5px Archivo,sans-serif;cursor:pointer">Pedirle esta medida</button><button type="button" data-md79x style="height:42px;padding:0 14px;border-radius:13px;border:1px solid ${ln};background:transparent;color:${tx};font:800 13px Archivo,sans-serif;cursor:pointer">Cancelar</button></div></div>` : `<button type="button" data-md79new style="margin-top:8px;height:40px;border-radius:13px;border:1.5px solid #F2912D;background:transparent;color:#A9632F;font:800 13.5px Archivo,sans-serif;cursor:pointer">+ Pedirle una medida</button>`;
  const html = `<section class="cp-card" style="font-family:Archivo,system-ui,sans-serif"><span class="cp-h">MEDIDAS QUE LE PIDES A ${esc(String(g.name || '').toUpperCase())}</span>${rows || `<span class="cp-mut" style="display:block;margin-top:4px">Pídele una medida que no esté en su lista (pantorrilla, muñeca…). Le llega un aviso en Progreso › Cuerpo hasta que la anote.</span>`}${form}</section>`;
  if (document.activeElement && host.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return;
  if (host.__h !== html) { host.innerHTML = html; host.__h = html; } }); }
 async function saveReq(fn) { const g = window.__md79, a = A(); if (!g || !a.db) return false; const ref = a.db.doc('clients/' + g.uid + '/d/coach'); let cd = {}; try { const r = await ref.get(); cd = r.exists ? JSON.parse(JSON.stringify(r.data())) : {}; } catch (e) {} cd.medReq = fn(cd.medReq || []); try { await ref.set(cd); g.cd = cd; return true; } catch (e) { return false; } }
 document.addEventListener('click', async (e) => { const t = e.target; if (!t || !t.closest) return; const a = A(); let b;
  if ((b = t.closest('[data-md79n]'))) { const inp = document.querySelector('[data-cuerpo] [data-cunm]'); if (inp) { inp.value = b.getAttribute('data-md79n'); inp.dispatchEvent(new Event('input', { bubbles: true })); } chips(); return; }
  if (t.closest('[data-md79new]')) { FORM = true; ERR = ''; cardCoach(); return; }
  if (t.closest('[data-md79x]')) { FORM = false; ERR = ''; cardCoach(); return; }
  if ((b = t.closest('[data-md79del]'))) { const i = +b.getAttribute('data-md79del'); const ok = await saveReq((L) => L.filter((x, j) => j !== i)); a.toast && a.toast(ok ? 'Medida quitada' : 'No se pudo guardar'); document.querySelectorAll('[data-md79-host]').forEach((h) => { h.__h = ''; }); cardCoach(); return; }
  if (t.closest('[data-md79save]')) { const box = t.closest('[data-md79-host]'); const l = String((box.querySelector('[data-md79l]') || {}).value || '').replace(/\s+/g, ' ').trim(); const c = Math.max(1, Math.min(12, Math.round(+((box.querySelector('[data-md79c]') || {}).value) || 2))); const tip = String((box.querySelector('[data-md79t]') || {}).value || '').trim().slice(0, 90);
   if (l.length < 3) { ERR = 'Escribe el nombre de la medida (3 letras o más).'; box.__h = ''; cardCoach(); return; }
   const ok = await saveReq((L) => L.filter((x) => String(x.l).toLowerCase() !== l.toLowerCase()).concat([{ k: 'c' + Date.now().toString(36), l, cada: c, tip, at: a.today ? a.today() : '' }]));
   FORM = !ok; ERR = ok ? '' : 'No se pudo guardar. Intenta otra vez.'; a.toast && a.toast(ok ? 'Le llegará el aviso en su app' : 'No se pudo guardar'); box.__h = ''; cardCoach(); } });
 setInterval(() => { try { chips(); syncClient(); cardClient(); cardCoach(); } catch (e) {} }, 900);
 window.INATTY_MD79 = { pend, reqs };
})();
