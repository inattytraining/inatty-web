/* ---------- INATTY · v1075 · Diario «Por ejercicio»: cronómetro de los ejercicios por segundos (Emmanuel, 21-dic-2026) ----------
   Un cliente no veía el cronómetro: solo existía en la pantalla vieja de Entreno (v546). Mismo diseño aprobado entonces.
   Al parar, los segundos van a la primera casilla de repeticiones vacía de ese ejercicio y se guarda como cualquier serie (arranca la pausa). */
(function () {
 const OR = '#F2912D';
 const A = () => window.APP;
 let SW = null, T = null; /* { k, t0 } */
 const fmt = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
 const secs = () => (SW ? Math.max(0, Math.round((Date.now() - SW.t0) / 1000)) : 0);
 const pal = () => { const dk = (((A().store || {}).theme) || 'Oscuro') !== 'Claro'; return dk ? { l: '#2C2C2C', tx: '#F5F2EE', m: '#A39E97', chip: 'rgba(255,255,255,0.05)' } : { l: '#E2DBD2', tx: '#141414', m: '#5E5850', chip: 'rgba(0,0,0,0.04)' }; };
 function ctx() { const a = A(); if (!a || !a.store || a.curScreen !== 'RutinaV2' || !a.entOf) return null; const ent = a.ui.rut || a.ui.ent || (a.nextEnt && a.nextEnt()); const E = ent && a.entOf(ent); if (!E || !E.ex) return null; return { a, ent, E, j: a.curMC() }; }
 function tick() { const c = ctx(), U = window.INATTY_ENTP; if (!c || !U) return;
  document.querySelectorAll('section[data-xv-card][data-xv-ex]').forEach((sec) => { const ex = c.E.ex[+sec.getAttribute('data-xv-ex')]; let box = sec.querySelector('[data-sw75]'); if (!ex) { if (box) box.remove(); return; }
   let name = ex.name; try { name = (c.a.exShown && c.a.exShown(c.ent, ex, c.j)) || ex.name; } catch (e) {}
   if (/\u21c4/.test(String(name)) || (U.uniOf(name) !== 'seg' && !ex.tm)) { if (box) box.remove(); return; }
   const tb = sec.querySelector('table'); if (!tb || !tb.parentElement) return; const host = tb.parentElement;
   const k = c.ent + ':' + ex.key + ':' + c.j, run = !!(SW && SW.k === k), P = pal();
   if (!box) { box = document.createElement('div'); box.setAttribute('data-sw75', ''); box.setAttribute('data-noprem', '1'); box.setAttribute('data-nofx', '1'); box.style.margin = '0 0 10px'; host.parentElement.insertBefore(box, host); }
   const h = `<div style="display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:14px;border:1px solid ${run ? OR : P.l};background:${P.chip};font-family:Archivo,system-ui,sans-serif"><b data-sw75t style="font:800 34px 'Big Shoulders Display',system-ui,sans-serif;min-width:74px;font-variant-numeric:tabular-nums;color:${run ? OR : P.tx}">${fmt(run ? secs() : 0)}</b><button type="button" data-sw75b="${k}" style="flex:1;min-height:46px;border-radius:12px;cursor:pointer;font:800 14px Archivo,system-ui,sans-serif;border:${run ? '0' : '1.5px solid ' + OR};background:${run ? OR : 'transparent'};color:${run ? '#111' : OR}">${run ? 'Parar y anotar los segundos' : 'Empezar cronómetro'}</button></div>`;
   if (box.__h !== h) { box.innerHTML = h; box.__h = h; }
   if (run) { const t = box.querySelector('[data-sw75t]'); const v = fmt(secs()); if (t && t.textContent !== v) t.textContent = v; } }); }
 const toast = (m) => { try { A().toast && A().toast(m); } catch (e) {} };
 document.addEventListener('click', (e) => { const b = e.target && e.target.closest && e.target.closest('[data-sw75b]'); if (!b) return; e.preventDefault(); const k = b.getAttribute('data-sw75b');
  if (SW && SW.k === k) { const s = secs(); SW = null; const sec = b.closest('section[data-xv-card]'); const inp = sec && [...sec.querySelectorAll('input[data-xv-rp]')].find((i) => !String(i.value).trim());
   if (inp && s > 0) { try { const set = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set; set.call(inp, String(s)); inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true })); toast(s + ' segundos anotados.'); } catch (er) { toast('Fueron ' + s + ' segundos. Escr\u00edbelos en la casilla.'); } }
   else toast('Fueron ' + s + ' segundos.');
  } else { SW = { k, t0: Date.now() }; try { navigator.vibrate && navigator.vibrate(60); } catch (er) {} }
  const box = b.closest('[data-sw75]'); if (box) box.__h = ''; tick(); }, true);
 T = setInterval(tick, 500);
 window.INATTY_SW75 = { tick, state: () => SW };
})();

