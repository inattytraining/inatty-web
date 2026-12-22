/* ---------- INATTY · v1078 · Músculos que van bajos (Emmanuel, 21-dic-2026, opción 2B) ----------
   Al terminar un entreno, en el Diario: si en los entrenos que ya hiciste esta semana (microciclo) te faltaron series de un músculo
   comparado con lo que pide tu rutina, avisa y te deja elegir un ejercicio para agregarlo al siguiente entreno (tu coach lo ve).
   Sin números inventados: compara series hechas contra las series de la rutina en esos mismos entrenos. */
(function () {
 const A = () => window.APP;
 const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
 const fN = (v) => String(Math.round(v * 10) / 10).replace('.', ',');
 const dk = () => (((A().store || {}).theme) || 'Oscuro') !== 'Claro';
 const lbl = (m) => { const a = A(); return (a.MUSLBL && a.MUSLBL[m]) || m; };
 const kHide = (j) => 'inatty-mb78-' + j;
 function calc() { const a = A(); if (!a || !a.store || !a.ENTS || !a.entOf) return null; const j = a.curMC(), L = a.store.log || {};
  const plan = {}, done = {}, touched = [], left = [];
  a.ENTS.forEach((id) => { const E = a.entOf(id); if (!E || !E.ex) return; let any = false; E.ex.forEach((ex) => ((ex.mc[j] || {}).p || []).forEach((q, i) => { const Lg = L[a.cellId(id, ex.key, j, i)]; if (Lg && +Lg[1] > 0) any = true; }));
   const fin = a.sesDone ? a.sesDone(id, j) : false; if (!any && !fin) { if (!/opcional|sst|puntos d[eé]biles/i.test(String(E.title || '') + ' ' + String(E.sub || ''))) left.push(id); return; } touched.push(id);
   E.ex.forEach((ex) => ((ex.mc[j] || {}).p || []).forEach((q, i) => { let M = []; try { M = a.musOf(ex, i) || []; } catch (e) {} const Lg = L[a.cellId(id, ex.key, j, i)]; const ok = Lg && +Lg[1] > 0; M.forEach((m) => { if (!m || m[0] === 'Otros') return; plan[m[0]] = (plan[m[0]] || 0) + m[1]; if (ok) done[m[0]] = (done[m[0]] || 0) + m[1]; }); })); });
  const low = Object.keys(plan).map((m) => ({ m, p: plan[m], d: done[m] || 0 })).filter((x) => x.p - x.d >= 1).sort((x, y) => (y.p - y.d) - (x.p - x.d)).slice(0, 3);
  const ok = Object.keys(plan).filter((m) => plan[m] - (done[m] || 0) < 1).map((m) => ({ m, p: plan[m], d: done[m] || 0 }));
  return { j, low, ok, touched, left }; }
 function sugg(m) { const a = A(); try { const LV = a.libView ? a.libView() : a.LIB; const g = Object.keys(LV || {}).find((k) => k.toLowerCase() === String(m).toLowerCase() || (k === 'Femoral y glúteo' && /femoral|gl[uú]teo/i.test(m))); return g ? (LV[g] || []).slice(0, 3) : []; } catch (e) { return []; } }
 function paint() { const a = A(); let el = document.getElementById('mb78');
  const bye = () => { if (el) el.remove(); };
  if (!a || a.curScreen !== 'RutinaV2' || !a.sesDone) return bye();
  const j = a.curMC(); const SS = a.store.ses || {}; const ent = Object.keys(SS).filter((k) => k.slice(k.lastIndexOf('-') + 1) === String(j) && SS[k] && SS[k].end && Date.now() - SS[k].end < 36 * 3600e3).sort((x, y) => SS[y].end - SS[x].end).map((k) => k.slice(0, k.lastIndexOf('-')))[0]; if (!ent) return bye(); /* el último entreno terminado en las últimas 36 h */
  let hid = false; try { hid = localStorage.getItem(kHide(j)) === ent; } catch (e) {} if (hid) return bye();
  const R = calc(); if (!R || !R.low.length) return bye();
  const grp = document.querySelector('[aria-label="Columnas de la hoja"]'); if (!grp || !grp.parentElement) return bye();
  const D = dk(), bg = D ? '#2b2410' : '#FFF8E6', ln = D ? '#5a4a1c' : '#F2C14E', tx = D ? '#F5F2EE' : '#141414', mu = D ? '#C9BFA6' : '#5E5850', ok = D ? 'rgba(110,158,139,.25)' : 'rgba(110,158,139,.18)';
  const nx = R.left[0] || null; const E0 = R.low[0];
  const S = sugg(E0.m);
  const html = `<div style="font-family:Archivo,system-ui,sans-serif;background:${bg};border:1px solid ${ln};border-radius:18px;padding:13px;color:${tx};display:flex;flex-direction:column;gap:8px">
<b style="font-size:15px;line-height:1.3">Esta semana te faltan series de ${esc(lbl(E0.m))}</b>
<span style="font-size:12.5px;line-height:1.4;color:${mu}">En los entrenos que ya hiciste llevas ${fN(E0.d)} de ${fN(E0.p)} que pide tu rutina.${nx ? ' Te ' + (R.left.length === 1 ? 'queda 1 entreno' : 'quedan ' + R.left.length + ' entrenos') + '.' : ''}</span>
${R.low.slice(1).map((x) => `<span style="font-size:12.5px;color:${mu}">${esc(lbl(x.m))}: ${fN(x.d)} de ${fN(x.p)}</span>`).join('')}
${S.length ? `<span style="font-size:12px;color:${mu}">Puedes agregar, por ejemplo: <b style="color:${tx}">${S.map(esc).join(', ')}</b>.</span>` : ''}
<div style="display:flex;gap:8px;flex-wrap:wrap">${nx ? `<button type="button" data-mb78add="${esc(nx)}" style="flex:1;min-width:150px;height:42px;border:0;border-radius:13px;background:linear-gradient(180deg,#FFB466,#F2912D 60%,#D47A22);color:#111;font:800 13.5px Archivo,sans-serif;cursor:pointer">Agregar al entreno ${esc(nx)}</button>` : ''}<button type="button" data-mb78x style="height:42px;padding:0 14px;border-radius:13px;border:1px solid ${ln};background:transparent;color:${tx};font:800 13px Archivo,sans-serif;cursor:pointer">Ahora no</button></div>
${nx ? `<span style="font-size:11px;color:${mu}">Tu coach ve el cambio.</span>` : ''}
${R.ok.length ? `<div style="display:flex;flex-wrap:wrap;gap:5px">${R.ok.slice(0, 6).map((x) => `<span style="font-size:11.5px;font-weight:700;padding:4px 9px;border-radius:999px;background:${ok};color:${D ? '#BFDCCF' : '#3F6B5B'}">${esc(lbl(x.m))} ${fN(x.d)}/${fN(x.p)}</span>`).join('')}</div>` : ''}</div>`;
  if (!el) { el = document.createElement('div'); el.id = 'mb78'; el.setAttribute('data-noprem', '1'); el.setAttribute('data-nofx', '1'); el.style.margin = '8px 0 12px'; }
  if (el.parentElement !== grp.parentElement || el.nextElementSibling !== grp) grp.parentElement.insertBefore(el, grp);
  if (el.__h !== html) { el.innerHTML = html; el.__h = html; } }
 document.addEventListener('click', (e) => { const t = e.target; if (!t || !t.closest) return; const a = A();
  if (t.closest('[data-mb78x]')) { const SS = a.store.ses || {}, j = a.curMC(); const ent = Object.keys(SS).filter((k) => k.slice(k.lastIndexOf('-') + 1) === String(j) && SS[k] && SS[k].end).sort((x, y) => SS[y].end - SS[x].end).map((k) => k.slice(0, k.lastIndexOf('-')))[0]; try { localStorage.setItem(kHide(a.curMC()), ent); } catch (er) {} paint(); return; }
  const b = t.closest('[data-mb78add]'); if (b && a.openPicker) { const id = b.getAttribute('data-mb78add'); a.openPicker({ ent: id, mode: 'add', after: () => { try { a.ui.rut = id; if (window.DC_NAV) window.DC_NAV('RutinaV2.dc.html'); } catch (er) {} } }); } });
 setInterval(() => { try { paint(); } catch (e) {} }, 1500);
 window.INATTY_MB78 = { calc, paint };
})();
