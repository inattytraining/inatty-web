
 /* v1074 (Emmanuel, 21-dic-2026): tarjetas nuevas en la galería · volumen por ejercicio (de INATTY_EV72) y tu semana en el body map */
 const EVD = () => { try { return (window.INATTY_EV72 && window.INATTY_EV72.data()) || []; } catch (e) { return []; } };
 const evTop = () => EVD().filter((o) => o.W.length && o.W[o.W.length - 1].ton > 0).sort((a, b) => b.W[b.W.length - 1].ton - a.W[a.W.length - 1].ton);
 const wkL = (t) => t.getDate() + ' ' + MS[t.getMonth()];
 const monISO = () => { const d = new Date(A0().today() + 'T12:00:00'); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.toISOString().slice(0, 10); };
 function weekMus() { const A = A0(), M = {}, mon = monISO(); sessions().all.forEach((x) => { if (!x.date || x.date < mon) return; ((A.musOf && A.musOf(x.ex, x.i)) || []).forEach((m) => { M[m[0]] = (M[m[0]] || 0) + m[1]; }); }); return M; }
 function bodyPair(M, h, y, xs) { const MP = window.INATTY_MUS; const mx = Math.max(1, ...Object.values(M)); const fig = MP && MP.figPair ? MP.figPair((n) => (M[n] ? { c: MUSC(n), o: 0.35 + 0.65 * M[n] / mx } : null), h) : '';
  return (fig.match(/<svg[\s\S]*?<\/svg>/g) || []).map((s, i) => s.replace(/<svg([^>]*)width="(\d+)" height="(\d+)"/, (m0, a, w, hh) => `<svg${a}x="${xs[i] || xs[0]}" y="${y}" width="${w}" height="${hh}"`)).join(''); }
 function lineW(v, x0, y0, w, h, lab) { const ok = v.filter((q) => q > 0); if (!ok.length) return ''; const mx = Math.max(...ok), mn = Math.min(...ok); const lo = mn - (mx - mn || mx * 0.1) * 0.3, hi = mx + (mx - lo) * 0.15; const n = v.length;
  const X = (i) => x0 + (n === 1 ? w / 2 : (w / n) * (i + 0.5)), Y = (q) => y0 + h - (h * (q - lo)) / (hi - lo || 1); const P = v.map((q, i) => (q > 0 ? [X(i), Y(q)] : null)).filter(Boolean);
  let s = `<line x1="${x0}" x2="${x0 + w}" y1="${y0 + h}" y2="${y0 + h}" stroke="rgba(255,255,255,.15)" stroke-width="2"/>`;
  if (P.length > 1) s += `<path d="M${P.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L')} L${P[P.length - 1][0].toFixed(1)} ${y0 + h} L${P[0][0].toFixed(1)} ${y0 + h} Z" fill="${OR}" opacity=".14"/><polyline fill="none" stroke="${OR}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" points="${P.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}"/>`;
  const every = n > 6 ? Math.ceil(n / 6) : 1;
  v.forEach((q, i) => { if (!(q > 0)) return; const last = i === n - 1; s += `<circle cx="${X(i)}" cy="${Y(q)}" r="${last ? 13 : 9}" fill="${last ? OR : '#0B0B0B'}" stroke="${OR}" stroke-width="5"/>`; if (last || i % every === 0) s += T(X(i), Y(q) - 26, fN(q, 0), { a: 'middle', s: 28, w: 900 }); });
  lab.forEach((t, i) => { if (i % every === 0 || i === n - 1) s += T(X(i), y0 + h + 44, t, { a: 'middle', s: 24, w: 700, c: MUT }); }); return s; }
 MORE.push(
  { id: 'vej', sec: 'Mi progreso', t: 'Mi volumen por ejercicio', need: 'Anota series de un ejercicio en dos semanas distintas.', ok: () => evTop().some((o) => o.W.length > 1), build: (H) => { const L = evTop().slice(0, 6);
    let b = T(70, 0, 'Mi volumen por ejercicio', { s: 56, w: 900 }) + T(70, 52, 'tonelaje de esta semana (kg × reps) y cuánto cambió', { s: 27, w: 700, c: MUT });
    L.forEach((o, i) => { const W = o.W, l = W[W.length - 1], f = W[0], y = 110 + i * 150; const ch = W.length > 1 && f.ton > 0 ? Math.round((l.ton - f.ton) / f.ton * 100) : null; const v = W.map((w) => w.ton); const mx = Math.max(...v), mn = Math.min(...v);
     const sp = v.length > 1 ? `<polyline fill="none" stroke="${OR}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" points="${v.map((q, j) => (700 + j * 260 / (v.length - 1)).toFixed(1) + ',' + (y + 100 - 60 * (q - mn) / (mx - mn || 1)).toFixed(1)).join(' ')}"/>` : '';
     b += `<rect x="70" y="${y}" width="940" height="130" rx="26" fill="rgba(255,255,255,.05)"/>` + T(105, y + 54, cut(o.n, 22), { s: 34, w: 900 }) + T(105, y + 102, fN(l.ton, 0) + ' kg', { s: 36, w: 900, c: OR }) + (ch != null ? T(400, y + 102, (ch >= 0 ? '+' : '') + ch + ' %', { s: 30, w: 900, c: ch >= 0 ? VI : LO }) : '') + sp; });
    const w0 = L[0] && L[0].W[0]; return frame(H, 'MI VOLUMEN', w0 ? 'desde la semana del ' + wkL(w0.t) : '', b); } },
  { id: 'vej1', sec: 'Mi progreso', t: 'Mi ejercicio, semana por semana', need: 'Anota series de un ejercicio en dos semanas distintas.', ok: () => evTop().some((o) => o.W.length > 1), build: (H) => { const o = evTop().find((q) => q.W.length > 1) || evTop()[0]; const W = o.W, l = W[W.length - 1], f = W[0];
    const ch = f.ton > 0 ? Math.round((l.ton - f.ton) / f.ton * 100) : null;
    let b = T(70, 0, cut(o.n, 24), { s: 60, w: 900 }) + T(70, 54, 'tonelaje por semana (kg × reps)', { s: 28, w: 700, c: MUT });
    b += T(70, 170, fN(l.ton, 0) + ' kg', { s: 110, w: 900, c: OR }) + (ch != null ? T(1010, 170, (ch >= 0 ? '+' : '') + ch + ' %', { a: 'end', s: 70, w: 900, c: ch >= 0 ? VI : LO }) + T(1010, 210, 'contra el ' + wkL(f.t), { a: 'end', s: 24, w: 700, c: MUT }) : '');
    b += lineW(W.map((w) => w.ton), 90, 280, 900, 380, W.map((w) => wkL(w.t)));
    const st = [[String(l.s), 'series'], [String(l.r), 'reps'], [l.top ? fN(l.top.kg, l.top.kg % 1 ? 1 : 0) + ' × ' + l.top.reps : '—', 'mejor serie']];
    st.forEach((q, i) => { const x = 70 + i * 320; b += `<rect x="${x}" y="760" width="300" height="140" rx="26" fill="rgba(255,255,255,.05)"/>` + T(x + 30, 832, q[0], { s: 46, w: 900 }) + T(x + 30, 876, q[1], { s: 24, w: 700, c: MUT }); });
    return frame(H, 'MI EJERCICIO', 'semana del ' + wkL(l.t), b); } },
  { id: 'bms', sec: 'Mi progreso', t: 'Mi semana en el cuerpo', need: 'Anota series esta semana.', ok: () => Object.keys(weekMus()).length > 0, build: (H) => { const M = weekMus(); const top = Object.keys(M).sort((a, b) => M[b] - M[a]).slice(0, 8); const tot = Object.values(M).reduce((p, q) => p + q, 0);
    let b = T(70, 0, 'Mi semana en el cuerpo', { s: 56, w: 900 }) + T(70, 52, fN(tot, 1) + ' series por músculo desde el lunes', { s: 28, w: 700, c: MUT }) + bodyPair(M, 520, 80, [120, 560]);
    top.forEach((m, i) => { const y = 670 + Math.floor(i / 2) * 64, x = i % 2 ? 560 : 70; b += `<rect x="${x}" y="${y - 28}" width="20" height="20" rx="5" fill="${MUSC(m)}"/>` + T(x + 36, y - 10, ((A0().MUSLBL || {})[m] || m) + ' · ' + fN(M[m], 1), { s: 28, w: 800 }); });
    return frame(H, 'MI SEMANA', 'desde el lunes ' + dL(monISO()), b); } }
 );
