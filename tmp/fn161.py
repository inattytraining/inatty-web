import sys
F=sys.argv[1]; s=open(F,encoding='utf-8').read()
if 'N161' in s: print('YA ESTABA'); sys.exit()
def R(a,b):
    global s
    assert s.count(a)==1,('MAL',s.count(a),a[:60]); s=s.replace(a,b)
R("exports.stripeHook = onRequest(", r"""// N161 · Renovación: cada mensualidad pagada (invoice.paid) alarga el acceso hasta el fin del periodo cobrado.
// Solo alarga: nunca acorta una fecha, no reabre un acceso que el coach quitó y no pone fecha a quien no la tiene.
const mtyDay = (ms) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Monterrey' }).format(new Date(ms));
async function alargar(uid, kind, endMs) {
  const until = mtyDay(endMs), ms = new Date(until + 'T23:59:59-06:00').getTime(), ar = db.doc('access/' + uid), or = db.doc('clients/' + uid + '/d/own');
  return db.runTransaction(async (tx) => {
    const a = await tx.get(ar), o = await tx.get(or); const A = a.exists ? a.data() : null; if (!A || A.ok !== true) return 'sin acceso';
    const u0 = +A.untilMs || 0; if (!u0) return 'sin fecha'; if (ms <= u0) return 'ya estaba';
    tx.set(ar, { until, untilMs: ms, renAt: Date.now(), renBy: 'stripe' }, { merge: true });
    const w = ((o.exists ? o.data() : {}) || {})[kind] || {}; if (w.ok !== false) tx.set(or, { [kind]: { ok: true, until } }, { merge: true });
    return until;
  });
}
exports.stripeHook = onRequest(""")
R("  if (ev.type !== 'checkout.session.completed' && ev.type", r"""  if (ev.type === 'invoice.paid') {
    const f = (ev.data || {}).object || {}, sd1 = ((f.parent || {}).subscription_details || {}).subscription || f.subscription || '', sid1 = String((sd1 && sd1.id) || sd1);
    if (!/^sub_[A-Za-z0-9]+$/.test(sid1) || !(+f.amount_paid > 0)) { res.json({ ok: true, skip: 1 }); return; }
    const end = Math.max(0, ...(((f.lines || {}).data) || []).map((l) => +((l.period || {}).end) || 0)) * 1000; if (!(end > Date.now())) { res.json({ ok: true, skip: 1 }); return; }
    const br = db.doc('bizSubs/' + sid1), bd = await br.get(), q = bd.exists ? bd.data() : {};
    await br.set({ pEnd: end, paidAt: Date.now() }, { merge: true });
    if (q.uid && q.kind) { res.json({ ok: true, ren: await alargar(q.uid, q.kind, end) }); return; }
    if (f.billing_reason !== 'subscription_create') await db.doc('bizConfig/ahmPagos').set({ pend: admin.firestore.FieldValue.arrayUnion({ sid: String(f.id || ''), at: Date.now(), amount: +f.amount_paid / 100, cur: String(f.currency || ''), email: String(f.customer_email || ''), ref: 'renovacion ' + sid1 }) }, { merge: true });
    res.json({ ok: true, manual: 1 }); return;
  }
  if (ev.type !== 'checkout.session.completed' && ev.type""")
R("await db.doc('bizSubs/' + subId).set({ uid: m2[2], kind: m2[1], at: at2 });","await db.doc('bizSubs/' + subId).set({ uid: m2[2], kind: m2[1], at: at2 }, { merge: true });")
R("    res.json({ ok: true, sub: 1 }); return;","    { const b2 = await db.doc('bizSubs/' + subId).get(), pe = +((b2.exists ? b2.data() : {}).pEnd) || 0; if (pe) await alargar(m2[2], m2[1], pe); } // N161: si el recibo llegó antes que la compra\n    res.json({ ok: true, sub: 1 }); return;")
open(F,'w',encoding='utf-8').write(s); print('PARCHE FN OK')
