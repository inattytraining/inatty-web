import sys
F=sys.argv[1]; s=open(F,encoding='utf-8').read()
if 'N201' in s: print('YA ESTABA'); sys.exit()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,('MAL',s.count(a),a[:80]); s=s.replace(a,b)
R("if (STRIPE_ON) exports.stripeHook = onRequest(", r"""// N201 · Suscripción de la app (la persona arma su entrenamiento). Abre la plataforma completa: access.arma y cfg.acc = 'auto' con app = 1.
// Quien ya es cliente de coaching con acceso vigente conserva su configuración: solo se anota su suscripción.
const DIA = 864e5, finDia = (ms) => { const u = mtyDay(ms); return [u, new Date(u + 'T23:59:59-06:00').getTime()]; };
async function esCoaching(uid) { const A = await leer('access/' + uid), c = await leer('clients/' + uid + '/d/cfg'), o = await leer('clients/' + uid + '/d/own'); return A.ok === true && !A.arma && (!(+A.untilMs) || +A.untilMs > Date.now()) && !!((o.co || {}).ok || (A.prod || {}).co || ['full', 'prog', 'trial'].includes(c.acc)); }
async function abrirApp(uid, endMs, d) { // endMs: fin de la prueba o del mes pagado; 2 días de margen para el cobro
  const [until, untilMs] = finDia(endMs + 2 * DIA), own = await leer('clients/' + uid + '/d/own'), v = Object.assign({ ok: true, until, at: Date.now(), endedAt: 0 }, d);
  if ((own.app || {}).ok && (own.app || {}).until > until) { v.until = own.app.until; }
  await poner('clients/' + uid + '/d/own', { app: v });
  if (await esCoaching(uid)) return 'coaching';
  const A = await leer('access/' + uid); await poner('access/' + uid, { ok: true, arma: true, by: d.by, at: Date.now(), until: v.until, untilMs: Math.max(untilMs, A.arma && A.ok ? +A.untilMs || 0 : 0) });
  const c = await leer('clients/' + uid + '/d/cfg'); if (c.acc !== 'auto' || !c.app) await poner('clients/' + uid + '/d/cfg', { acc: 'auto', app: 1, hide: ['Mensajes'], at: Date.now() });
  return v.until;
}
async function cerrarApp(uid) { await poner('clients/' + uid + '/d/own', { app: { ok: false, endedAt: Date.now() } }); const A = await leer('access/' + uid); if (A.arma) await poner('access/' + uid, { ok: false, until: '', untilMs: 0 }); }
if (STRIPE_ON) exports.stripeHook = onRequest(""")
R("const q = abrir(sd); if (q.uid && q.kind) await poner(","const q = abrir(sd); if (q.uid && q.kind === 'app') await cerrarApp(q.uid); else if (q.uid && q.kind) await poner(")
R("    if (q.uid && q.kind) { res.json({ ok: true, ren: await alargar(q.uid, q.kind, end) }); return; }","    if (q.uid && q.kind === 'app') { res.json({ ok: true, app: await abrirApp(q.uid, end, { by: 'stripe', sub: sid1 }) }); return; }\n    if (q.uid && q.kind) { res.json({ ok: true, ren: await alargar(q.uid, q.kind, end) }); return; }")
R("m2 = ref2.match(/^(rut|co)_([A-Za-z0-9]{6,128})$/)","m2 = ref2.match(/^(rut|co|app)_([A-Za-z0-9]{6,128})$/)")
R("|| (m2[1] === 'co' && coMin > 0 && paid2 + 0.001 < coMin)) {","|| (m2[1] === 'co' && coMin > 0 && paid2 + 0.001 < coMin) || (m2[1] === 'app') !== ((s.metadata || {}).plan === 'app_mensual')) {")
R("    await poner('clients/' + m2[2] + '/d/own', { [m2[1]]: { ok: true, by: 'stripe'","""    if (m2[1] === 'app') { // sin cobro hoy = 14 días de prueba; con cobro = un mes
      const pe0 = +(await leer('bizSubs/' + subId)).pEnd || 0;
      await poner('bizSubs/' + subId, { uid: m2[2], kind: 'app', at: at2 });
      const r = await abrirApp(m2[2], pe0 || at2 + (paid2 > 0 ? 31 : 14) * DIA, { by: 'stripe', sub: subId });
      await anotar('subs', { sid: String(s.id || ''), uid: m2[2], kind: 'app', at: at2, amount: paid2, email: email2 });
      res.json({ ok: true, app: r }); return;
    }
    await poner('clients/' + m2[2] + '/d/own', { [m2[1]]: { ok: true, by: 'stripe'""")
open(F,'w',encoding='utf-8').write(s); print('PARCHE N201 OK')
