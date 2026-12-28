import sys
F=sys.argv[1]; s=open(F,encoding='utf-8').read()
if 'N161' in s: print('YA ESTABA'); sys.exit()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,('MAL',s.count(a),a[:70]); s=s.replace(a,b)
R("if (STRIPE_ON) exports.stripeHook = onRequest(", r"""// N161 · La app guarda casi todos los documentos empacados ({ j: texto JSON }); aquí se leen y escriben en la forma en que ya están.
const abrir = (s) => { const d = (s && s.exists && s.data()) || {}; if (typeof d.j !== 'string') return d; try { return JSON.parse(d.j) || {}; } catch (e) { return {}; } };
const esObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const juntar = (a, b) => { const o = Object.assign({}, a); Object.keys(b).forEach((k) => { o[k] = esObj(b[k]) && esObj(o[k]) ? juntar(o[k], b[k]) : b[k]; }); return o; };
const ponerTx = (tx, ref, snap, v) => { const d = (snap.exists && snap.data()) || {}; if (typeof d.j === 'string') tx.set(ref, Object.assign({}, d, { j: JSON.stringify(juntar(abrir(snap), v)), at: Date.now() })); else tx.set(ref, v, { merge: true }); };
const leer = async (p) => abrir(await db.doc(p).get());
const poner = (p, v) => db.runTransaction(async (tx) => { const r = db.doc(p); ponerTx(tx, r, await tx.get(r), v); });
const anotar = (k, x) => db.runTransaction(async (tx) => { const r = db.doc('bizConfig/ahmPagos'), s = await tx.get(r), L = abrir(s)[k] || []; if (x.sid && L.some((y) => y && y.sid === x.sid)) return; ponerTx(tx, r, s, { [k]: L.concat([x]) }); });
// N161 · Renovación: cada mensualidad pagada (invoice.paid) alarga el acceso hasta el fin del periodo cobrado.
// Solo alarga: nunca acorta una fecha, no reabre un acceso que el coach quitó y no pone fecha a quien no la tiene.
const mtyDay = (ms) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Monterrey' }).format(new Date(ms));
async function alargar(uid, kind, endMs) {
  const until = mtyDay(endMs), ms = new Date(until + 'T23:59:59-06:00').getTime(), ar = db.doc('access/' + uid), or = db.doc('clients/' + uid + '/d/own');
  return db.runTransaction(async (tx) => {
    const a = await tx.get(ar), o = await tx.get(or), A = abrir(a); if (A.ok !== true) return 'sin acceso';
    const u0 = +A.untilMs || 0; if (!u0) return 'sin fecha'; if (ms <= u0) return 'ya estaba';
    ponerTx(tx, ar, a, { until, untilMs: ms, renAt: Date.now(), renBy: 'stripe' });
    if ((abrir(o)[kind] || {}).ok !== false) ponerTx(tx, or, o, { [kind]: { ok: true, until } });
    return until;
  });
}
if (STRIPE_ON) exports.stripeHook = onRequest(""")
R("const q = sd.data(); if (q.uid && q.kind) await db.doc('clients/' + q.uid + '/d/own').set({ [q.kind]: { ok: false, endedAt: Date.now() } }, { merge: true }); await sd.ref.set({ ended: Date.now() }, { merge: true });",
  "const q = abrir(sd); if (q.uid && q.kind) await poner('clients/' + q.uid + '/d/own', { [q.kind]: { ok: false, endedAt: Date.now() } }); await poner('bizSubs/' + sid0, { ended: Date.now() });")
R("  if (ev.type !== 'checkout.session.completed' && ev.type", r"""  if (ev.type === 'invoice.paid') {
    const f = (ev.data || {}).object || {}, sd1 = ((f.parent || {}).subscription_details || {}).subscription || f.subscription || '', sid1 = String((sd1 && sd1.id) || sd1);
    if (!/^sub_[A-Za-z0-9]+$/.test(sid1) || !(+f.amount_paid > 0)) { res.json({ ok: true, skip: 1 }); return; }
    const end = Math.max(0, ...(((f.lines || {}).data) || []).map((l) => +((l.period || {}).end) || 0)) * 1000; if (!(end > Date.now())) { res.json({ ok: true, skip: 1 }); return; }
    const q = await leer('bizSubs/' + sid1); await poner('bizSubs/' + sid1, { pEnd: end, paidAt: Date.now() });
    if (q.uid && q.kind) { res.json({ ok: true, ren: await alargar(q.uid, q.kind, end) }); return; }
    if (f.billing_reason !== 'subscription_create') await anotar('pend', { sid: String(f.id || ''), at: Date.now(), amount: +f.amount_paid / 100, cur: String(f.currency || ''), email: String(f.customer_email || ''), ref: 'renovacion ' + sid1 });
    res.json({ ok: true, manual: 1 }); return;
  }
  if (ev.type !== 'checkout.session.completed' && ev.type""")
R("(await db.doc('blog/_pay').get()).data() || {}","await leer('blog/_pay')")
R("(await db.doc('blog/_ahm').get()).data() || {}","await leer('blog/_ahm')")
R("await db.doc('bizConfig/ahmPagos').set({ pend: admin.firestore.FieldValue.arrayUnion({ sid: String(s.id || ''), at: at2, amount: paid2, cur: cur2, email: email2, ref: ref2 }) }, { merge: true });","await anotar('pend', { sid: String(s.id || ''), at: at2, amount: paid2, cur: cur2, email: email2, ref: ref2 });")
R("await db.doc('clients/' + m2[2] + '/d/own').set({ [m2[1]]: { ok: true, by: 'stripe', sub: subId, sid: String(s.id || ''), at: at2, amount: paid2, cur: cur2 } }, { merge: true });","await poner('clients/' + m2[2] + '/d/own', { [m2[1]]: { ok: true, by: 'stripe', sub: subId, sid: String(s.id || ''), at: at2, amount: paid2, cur: cur2 } });")
R("await db.doc('bizSubs/' + subId).set({ uid: m2[2], kind: m2[1], at: at2 });","await poner('bizSubs/' + subId, { uid: m2[2], kind: m2[1], at: at2 });")
R("await db.doc('access/' + m2[2]).set({ ok: true, by: 'stripe', at: at2 }, { merge: true });","await poner('access/' + m2[2], { ok: true, by: 'stripe', at: at2 });")
R("await db.doc('bizConfig/ahmPagos').set({ subs: admin.firestore.FieldValue.arrayUnion({ uid: m2[2], kind: m2[1], at: at2, amount: paid2, email: email2 }) }, { merge: true });","await anotar('subs', { sid: String(s.id || ''), uid: m2[2], kind: m2[1], at: at2, amount: paid2, email: email2 });\n    { const pe = +(await leer('bizSubs/' + subId)).pEnd || 0; if (pe) await alargar(m2[2], m2[1], pe); } // N161: si el recibo llegó antes que la compra")
R("await db.doc('bizConfig/ahmPagos').set({ pend: admin.firestore.FieldValue.arrayUnion({ sid: String(s.id || ''), at, amount: paid, cur: String(s.currency || ''), email: String((s.customer_details || {}).email || ''), ref }) }, { merge: true });","await anotar('pend', { sid: String(s.id || ''), at, amount: paid, cur: String(s.currency || ''), email: String((s.customer_details || {}).email || ''), ref });")
R("await db.doc('clients/' + uid + '/d/own').set({ ahm: { ok: true, by: 'stripe', sid: String(s.id || ''), at, amount: paid, cur: String(s.currency || '') } }, { merge: true });","await poner('clients/' + uid + '/d/own', { ahm: { ok: true, by: 'stripe', sid: String(s.id || ''), at, amount: paid, cur: String(s.currency || '') } });")
R("await db.doc('access/' + uid).set({ ok: true, by: 'stripe', at }, { merge: true });","await poner('access/' + uid, { ok: true, by: 'stripe', at });")
R("const r = (d.exists ? (d.data().r || []) : []).filter","const r = (abrir(d).r || []).filter")
R("tx.set(bref, { r }); });","ponerTx(tx, bref, d, { r }); });")
open(F,'w',encoding='utf-8').write(s); print('PARCHE FN OK')
