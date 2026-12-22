/* ---------- INATTY · v1072 · Volumen semanal por ejercicio (Emmanuel, 21-dic-2026: «el volumen semanal, el tonelaje, todo de cada ejercicio»; eligió lista con tarjetas y ficha al tocar, con líneas o columnas). Diseño propio; datos de APP.exHistory. ---------- */
(function () {
 const A = () => window.APP;
 const ST = { m: 't', g: 'l', open: '' };
 try { const s = JSON.parse(localStorage.getItem('inatty-ev72') || '{}'); if (s.m) ST.m = s.m; if (s.g) ST.g = s.g; } catch (e) {}
 const keep = () => { try { localStorage.setItem('inatty-ev72', JSON.stringify({ m: ST.m, g: ST.g })); } catch (e) {} };
 const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
 const num = (x, d) => { if (x == null || isNaN(x)) return '—'; const s = (Math.round(x * Math.pow(10, d || 0)) / Math.pow(10, d || 0)).toFixed(d || 0); const p = s.split('.'); return p[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (p[1] ? ',' + p[1] : ''); };
 const kgs = (x) => num(x, Math.abs(x - Math.round(x)) > 0.04 ? 1 : 0);
 const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
 const monday = (d) => { const t = new Date(d + 'T12:00:00'); if (isNaN(t)) return null; t.setDate(t.getDate() - ((t.getDay() + 6) % 7)); return t; };
 const wkey = (t) => t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
 const pretty = (n) => { const s = String(n || '').trim(); if (!s) return ''; return s === s.toUpperCase() ? s.charAt(0) + s.slice(1).toLowerCase() : s; };
 const dark = () => { const a = A(); return !!(a && a.store && /oscuro/i.test(a.store.theme || '')); };
 const C = () => dark() ? { bg: '#1f1b18', ln: '#3a332d', tx: '#f3ede6', mt: '#b5aa9e', soft: '#2a2420', bar: '#7a5a3c' } : { bg: '#ffffff', ln: '#ece5dc', tx: '#1d1a17', mt: '#6b6259', soft: '#f6f1eb', bar: '#ecc9a2' };

 function data() {
  const a = A(); if (!a || !a.ENTS || !a.entOf || !a.exHistory) return [];
  const map = {};
  a.ENTS.forEach((id) => {
   const E = a.entOf(id); if (!E || !E.ex) return;
   E.ex.forEach((ex) => {
    let H = []; try { H = a.exHistory(id, ex) || []; } catch (e) { H = []; }
    if (!H.length) return;
    let nm = ''; try { nm = a.exShown ? a.exShown(id, ex, a.curMC ? a.curMC() : 0) : ''; } catch (e) { nm = ''; }
    nm = pretty(String(nm || ex.name).split(/\s*⇄\s*/)[0]);
    const key = nm.toLowerCase();
    const o = map[key] = map[key] || { n: nm, w: {} };
    H.forEach((r) => {
     if (!r || !r.date || !(r.reps > 0)) return;
     const t = monday(r.date); if (!t) return;
     const k = wkey(t);
     const w = o.w[k] = o.w[k] || { t: t, s: 0, r: 0, ton: 0, e1: 0, top: null };
     if (!r.sub) w.s += 1;
     w.r += r.reps; w.ton += (r.kg > 0 ? r.kg : 0) * r.reps;
     if (r.e1 > w.e1) w.e1 = r.e1;
     if (r.kg > 0 && (!w.top || r.kg > w.top.kg || (r.kg === w.top.kg && r.reps > w.top.reps))) w.top = { kg: r.kg, reps: r.reps };
    });
   });
  });
  return Object.values(map).map((o) => { const W = Object.keys(o.w).sort().map((k) => o.w[k]).slice(-12); return { n: o.n, W }; }).filter((o) => o.W.length).sort((x, y) => { const lx = x.W[x.W.length - 1].t, ly = y.W[y.W.length - 1].t; return ly - lx || y.W.length - x.W.length; });
 }
 const val = (w, m) => (m === 's' ? w.s : m === 'e' ? (w.e1 > 0 ? w.e1 : null) : w.ton);
 const lbl = (t) => t.getDate() + ' ' + MES[t.getMonth()];
 const UN = { t: 'kg', s: 'series', e: 'kg' };

 function chart(W, m, g, wd, h, c) {
  const v = W.map((w) => val(w, m)); const ok = v.filter((x) => x != null);
  if (!ok.length) return `<div style="font-size:12.5px;color:${c.mt};padding:10px 0">Este ejercicio es con tu peso corporal: no lleva 1RM estimado.</div>`;
  const mx = Math.max.apply(null, ok), mn = g === 'l' ? Math.min.apply(null, ok) : 0;
  const lo = g === 'l' ? mn - (mx - mn || mx * 0.1 || 1) * 0.25 : 0, hi = mx + (mx - lo) * 0.18 || 1;
  const n = v.length, pl = 6, pr = 6, top = 18, bot = 22, iw = wd - pl - pr, ih = h - top - bot;
  const X = (i) => pl + (n === 1 ? iw / 2 : (iw / n) * (i + 0.5));
  const Y = (x) => top + ih - (ih * (x - lo)) / (hi - lo || 1);
  const every = n > 8 ? 2 : 1;
  let s = `<svg data-nofx viewBox="0 0 ${wd} ${h}" width="100%" height="${h}" role="img" aria-label="Gráfica por semana">`;
  s += `<line x1="${pl}" y1="${top + ih}" x2="${wd - pr}" y2="${top + ih}" stroke="${c.ln}"/>`;
  if (g === 'c') {
   const bw = Math.min(34, (iw / n) * 0.62);
   v.forEach((x, i) => { if (x == null) return; const y = Y(x); s += `<rect x="${X(i) - bw / 2}" y="${y}" width="${bw}" height="${top + ih - y}" rx="5" fill="${i === n - 1 ? '#F2912D' : c.bar}"/>`; });
  } else {
   const P = v.map((x, i) => (x == null ? null : [X(i), Y(x)])).filter(Boolean);
   if (P.length > 1) s += `<path d="M${P.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L')} L${P[P.length - 1][0].toFixed(1)} ${top + ih} L${P[0][0].toFixed(1)} ${top + ih} Z" fill="#F2912D" opacity=".12"/><polyline fill="none" stroke="#F2912D" stroke-width="2.5" stroke-linejoin="round" points="${P.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}"/>`;
   P.forEach((p, i) => { s += `<circle cx="${p[0]}" cy="${p[1]}" r="${i === P.length - 1 ? 4.5 : 3.2}" fill="${i === P.length - 1 ? '#F2912D' : c.bg}" stroke="#F2912D" stroke-width="2"/>`; });
  }
  v.forEach((x, i) => {
   if (x != null && (n <= 6 || i === n - 1 || i % every === 0)) s += `<text x="${X(i)}" y="${Y(x) - 7}" font-size="11" font-weight="700" text-anchor="middle" fill="${c.tx}">${m === 's' ? num(x) : kgs(x)}</text>`;
   if (i % every === 0 || i === n - 1) s += `<text x="${X(i)}" y="${h - 6}" font-size="11" text-anchor="middle" fill="${c.mt}">${lbl(W[i].t)}</text>`;
  });
  return s + '</svg>';
 }
 function spark(W, m, c) {
  const v = W.map((w) => val(w, m)).filter((x) => x != null); if (v.length < 2) return '';
  const mx = Math.max.apply(null, v), mn = Math.min.apply(null, v), w = 92, h = 32;
  const X = (i) => 4 + (i * (w - 8)) / (v.length - 1), Y = (x) => h - 5 - ((h - 10) * (x - mn)) / (mx - mn || 1);
  return `<svg data-nofx width="${w}" height="${h}" aria-hidden="true"><polyline fill="none" stroke="#F2912D" stroke-width="2.2" stroke-linejoin="round" points="${v.map((x, i) => X(i).toFixed(1) + ',' + Y(x).toFixed(1)).join(' ')}"/><circle cx="${X(v.length - 1)}" cy="${Y(v[v.length - 1])}" r="3.2" fill="#F2912D"/></svg>`;
 }
 const pill = (on, attr, v, t, c) => `<button type="button" ${attr}="${v}" style="flex:1;border:0;border-radius:9px;padding:7px 4px;font:700 12px Archivo,sans-serif;cursor:pointer;background:${on ? c.bg : 'transparent'};color:${c.tx};${on ? 'box-shadow:0 1px 3px rgba(0,0,0,.12)' : ''}">${t}</button>`;
 const segs = (c) => `<div style="display:flex;gap:2px;background:${c.soft};border-radius:12px;padding:3px;margin:10px 0 6px">${[['t', 'Tonelaje'], ['s', 'Series'], ['e', '1RM']].map((x) => pill(ST.m === x[0], 'data-ev72m', x[0], x[1], c)).join('')}</div><div style="display:flex;gap:2px;background:${c.soft};border-radius:12px;padding:3px;margin:0 0 4px;width:62%">${[['l', 'Líneas'], ['c', 'Columnas']].map((x) => pill(ST.g === x[0], 'data-ev72g', x[0], x[1], c)).join('')}</div>`;

 function detail(o, c) {
  const W = o.W, L = W[W.length - 1];
  const st = (b, t) => `<div style="background:${c.soft};border-radius:12px;padding:8px 9px"><b style="display:block;font-size:15px;color:${c.tx}">${b}</b><span style="font-size:11px;color:${c.mt}">${t}</span></div>`;
  const rows = W.slice().reverse().map((w) => `<tr><td style="padding:7px 2px;border-top:1px solid ${c.ln};font-weight:700">${lbl(w.t)}</td><td style="text-align:right;border-top:1px solid ${c.ln}">${w.s}</td><td style="text-align:right;border-top:1px solid ${c.ln}">${w.r}</td><td style="text-align:right;border-top:1px solid ${c.ln}">${kgs(w.ton)}</td><td style="text-align:right;border-top:1px solid ${c.ln};font-weight:700">${w.top ? kgs(w.top.kg) + ' × ' + w.top.reps : '—'}</td></tr>`).join('');
  return `<div style="margin-top:10px;padding-top:10px;border-top:1px dashed ${c.ln}">
<div style="font:800 11px Archivo,sans-serif;letter-spacing:1.2px;color:#A9632F;text-transform:uppercase">Semana del ${lbl(L.t)}</div>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-top:7px">${st(L.s, 'series')}${st(L.r, 'reps')}${st(kgs(L.ton), 'kg tonelaje')}${st(L.top ? kgs(L.top.kg) + '×' + L.top.reps : '—', 'mejor serie')}</div>
<div style="font:800 11px Archivo,sans-serif;letter-spacing:1.2px;color:#A9632F;text-transform:uppercase;margin-top:12px">${ST.m === 's' ? 'Series' : ST.m === 'e' ? '1RM estimado' : 'Tonelaje'} por semana (${UN[ST.m]})</div>
${chart(W, ST.m, ST.g, 330, 150, c)}
<table style="width:100%;border-collapse:collapse;font-size:12.5px;color:${c.tx};margin-top:6px"><tr style="color:${c.mt};font-size:11px"><th style="text-align:left;font-weight:700">Semana</th><th style="text-align:right;font-weight:700">Series</th><th style="text-align:right;font-weight:700">Reps</th><th style="text-align:right;font-weight:700">Tonelaje</th><th style="text-align:right;font-weight:700">Mejor</th></tr>${rows}</table></div>`;
 }
 function html(D) {
  const c = C();
  if (!D.length) return `<div style="background:${c.bg};border:1px solid ${c.ln};border-radius:18px;padding:14px;margin:0 0 12px"><div style="font:800 16px Archivo,sans-serif;color:${c.tx}">Volumen por ejercicio</div><div style="font-size:12.5px;color:${c.mt};margin-top:4px">Cuando anotes tus series en Entreno, aquí verás cada ejercicio semana por semana.</div></div>`;
  const item = (o) => {
   const W = o.W, L = W[W.length - 1], F = W[0], v1 = val(L, ST.m), v0 = val(F, ST.m);
   const ch = W.length > 1 && v0 && v1 != null ? Math.round(((v1 - v0) / v0) * 100) : null;
   const open = ST.open === o.n;
   return `<div style="border-top:1px solid ${c.ln};padding:11px 0"><button type="button" data-ev72o="${esc(o.n)}" aria-expanded="${open}" style="all:unset;display:flex;width:100%;align-items:center;justify-content:space-between;gap:8px;cursor:pointer">
<span style="min-width:0"><b style="display:block;font-size:14.5px;color:${c.tx}">${esc(o.n)}</b><span style="font-size:12px;color:${c.mt}">${L.s} series · ${L.r} reps · ${L.top ? 'mejor ' + kgs(L.top.kg) + ' × ' + L.top.reps : 'peso corporal'}</span>
<span style="display:block;font-size:17px;font-weight:900;color:${c.tx};margin-top:2px">${v1 == null ? '—' : (ST.m === 's' ? num(v1) + ' series' : kgs(v1) + ' kg')}${ch != null ? ` <span style="font-size:12px;font-weight:800;color:${ch >= 0 ? '#4f8a72' : '#D9774A'}">${ch >= 0 ? '+' : ''}${ch} %</span>` : ''}</span></span>
<span style="flex:none">${spark(W, ST.m, c)}</span></button>${open ? detail(o, c) : ''}</div>`;
  };
  return `<div style="background:${c.bg};border:1px solid ${c.ln};border-radius:18px;padding:14px;margin:0 0 12px">
<div style="font:800 16px Archivo,sans-serif;color:${c.tx}">Volumen por ejercicio</div>
<div style="font-size:12px;color:${c.mt};margin-top:2px">Semana por semana. Toca un ejercicio para ver su detalle.</div>
${segs(c)}${D.map(item).join('')}
<div style="font-size:11px;color:${c.mt};margin-top:6px;line-height:1.35">Tonelaje = kg × reps de cada serie. El % compara la última semana con la primera que se muestra (hasta 12). En ejercicios con tu peso corporal el tonelaje no cuenta tu peso.</div></div>`;
 }
 function host() {
  const a = A(); if (!a || a.curScreen !== 'Estadisticas') return null;
  let h = document.querySelector('[data-ev72]'); if (h && document.body.contains(h)) return h;
  const head = Array.prototype.find.call(document.querySelectorAll('h1,h2,h3,div,span,b'), (e) => e.children.length === 0 && (e.textContent || '').trim() === 'Levantamientos' && e.tagName !== 'BUTTON' && !e.closest('button') && parseFloat(getComputedStyle(e).fontSize) >= 16);
  if (!head) return null;
  h = document.createElement('div'); h.setAttribute('data-ev72', ''); h.style.marginTop = '10px';
  head.insertAdjacentElement('afterend', h); return h;
 }
 function paint(force) {
  const h = host(); if (!h) return;
  const D = data();
  const k = JSON.stringify([ST, dark(), D.map((o) => [o.n, o.W.length, o.W[o.W.length - 1].ton, o.W[o.W.length - 1].s])]);
  if (!force && h.__k === k) return;
  h.__k = k; h.innerHTML = html(D);
 }
 document.addEventListener('click', (e) => {
  const t = e.target.closest && e.target.closest('[data-ev72m],[data-ev72g],[data-ev72o]'); if (!t) return;
  if (t.hasAttribute('data-ev72m')) { ST.m = t.getAttribute('data-ev72m'); keep(); }
  else if (t.hasAttribute('data-ev72g')) { ST.g = t.getAttribute('data-ev72g'); keep(); }
  else { const n = t.getAttribute('data-ev72o'); ST.open = ST.open === n ? '' : n; }
  e.preventDefault(); e.stopPropagation(); paint(true);
 }, true);
 setInterval(() => { try { paint(false); } catch (e) {} }, 700);
 window.INATTY_EV72 = { data, paint };
})();
