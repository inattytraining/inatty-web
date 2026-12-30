import sys
F=sys.argv[1]; s=open(F,encoding='utf-8').read()
if 'N202' in s: print('YA ESTABA'); sys.exit()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,('MAL',s.count(a),a[:80]); s=s.replace(a,b)
# una cancelación vieja no cierra una suscripción nueva (Stripe o Apple)
R("async function cerrarApp(uid) { await poner(","async function cerrarApp(uid, sub) { const o0 = await leer('clients/' + uid + '/d/own'); if (sub && (o0.app || {}).sub && o0.app.sub !== sub) return; await poner(")
R("if (q.uid && q.kind === 'app') await cerrarApp(q.uid);","if (q.uid && q.kind === 'app') await cerrarApp(q.uid, sid0);")
i=s.index("if (STRIPE_ON) exports.stripeHook = onRequest(")
s=s[:i]+r"""// N202 · Compra dentro de la app de iPhone. Todo lo que llega viene firmado por Apple y aquí se revisa la firma completa:
// cadena de 3 certificados hasta «Apple Root CA - G3» (huella SHA-256 publicada por Apple), firma ES256, app, producto y persona.
const APL = { root: '63343abfb89a6a03ebb57e9b3f5fa7be7c4f5c756f3017b3a8c488c3653e9179', bundle: 'app.inattytraining.ios', prod: 'app.inattytraining.ios.mensual', leaf: Buffer.from('060a2a864886f76364060b01', 'hex'), inter: Buffer.from('060a2a864886f76364060201', 'hex') };
function appleJws(jws) {
  const [h, p, g] = String(jws || '').split('.'); if (!h || !p || !g || jws.length > 60000) throw new Error('forma');
  const H = JSON.parse(Buffer.from(h, 'base64url')); if (H.alg !== 'ES256' || !Array.isArray(H.x5c) || H.x5c.length !== 3) throw new Error('cabecera');
  const C = H.x5c.map((x) => new crypto.X509Certificate(Buffer.from(x, 'base64'))), P = JSON.parse(Buffer.from(p, 'base64url'));
  if (C[2].fingerprint256.replace(/:/g, '').toLowerCase() !== APL.root) throw new Error('raiz');
  if (!C[1].ca || !C[0].checkIssued(C[1]) || !C[0].verify(C[1].publicKey) || !C[1].checkIssued(C[2]) || !C[1].verify(C[2].publicKey)) throw new Error('cadena');
  if (!C[0].raw.includes(APL.leaf) || !C[1].raw.includes(APL.inter)) throw new Error('uso');
  const at = +P.signedDate || Date.now(); if (C.some((c) => at < Date.parse(c.validFrom) || at > Date.parse(c.validTo))) throw new Error('fecha');
  if (!crypto.verify('sha256', Buffer.from(h + '.' + p), { key: C[0].publicKey, dsaEncoding: 'ieee-p1363' }, Buffer.from(g, 'base64url'))) throw new Error('firma');
  return P;
}
const aplToken = (uid) => { const b = crypto.createHash('sha256').update('inatty:' + uid).digest().subarray(0, 16); b[6] = (b[6] & 15) | 80; b[8] = (b[8] & 63) | 128; const x = b.toString('hex'); return [x.slice(0, 8), x.slice(8, 12), x.slice(12, 16), x.slice(16, 20), x.slice(20)].join('-'); };
const aplOk = (T) => T.bundleId === APL.bundle && T.productId === APL.prod && !!T.originalTransactionId;
async function aplAbrir(uid, T) { // en pruebas de Apple los meses duran minutos: ahí no se da margen
  const sub = 'apple_' + T.originalTransactionId, end = +T.expiresDate || 0; if (T.revocationDate || end < Date.now()) return '';
  await poner('bizSubs/' + sub, { uid, kind: 'app', by: 'apple', at: Date.now(), pEnd: end, env: String(T.environment || '') });
  return abrirApp(uid, T.environment === 'Production' ? end : end - 2 * DIA, { by: 'apple', sub });
}
exports.appleSub = onCall({ region: 'us-central1', timeoutSeconds: 30, maxInstances: 5 }, async (req) => {
  const uid = req.auth && req.auth.uid; if (!uid) throw new HttpsError('unauthenticated', 'Entra con tu cuenta.');
  let T; try { T = appleJws((req.data || {}).jws); } catch (e) { throw new HttpsError('invalid-argument', 'Compra no válida.'); } if (!aplOk(T)) throw new HttpsError('invalid-argument', 'Compra no válida.');
  const S0 = await leer('bizSubs/apple_' + T.originalTransactionId); if ((S0.uid && S0.uid !== uid) || (T.appAccountToken && String(T.appAccountToken).toLowerCase() !== aplToken(uid))) throw new HttpsError('already-exists', 'Esa compra es de otra cuenta.');
  const u = await aplAbrir(uid, T); return { ok: !!u, until: u };
});
exports.appleHook = onRequest({ region: 'us-central1', maxInstances: 3 }, async (req, res) => {
  let N, T; try { N = appleJws((req.body || {}).signedPayload); if (N.notificationType === 'TEST') { res.json({ ok: true, test: 1 }); return; } T = appleJws((N.data || {}).signedTransactionInfo); } catch (e) { res.status(400).send('firma'); return; }
  if (!aplOk(T)) { res.json({ ok: true, skip: 1 }); return; }
  const sub = 'apple_' + T.originalTransactionId, B = await leer('bizSubs/' + sub); if (!B.uid) { res.json({ ok: true, skip: 'sin cuenta' }); return; }
  if (['EXPIRED', 'GRACE_PERIOD_EXPIRED', 'REFUND', 'REVOKE'].includes(N.notificationType)) { await cerrarApp(B.uid, sub); res.json({ ok: true, ended: 1 }); return; }
  if (['SUBSCRIBED', 'DID_RENEW', 'OFFER_REDEEMED', 'RENEWAL_EXTENDED', 'REFUND_REVERSED'].includes(N.notificationType)) { res.json({ ok: true, app: await aplAbrir(B.uid, T) }); return; }
  res.json({ ok: true, skip: 1 });
});
"""+s[i:]
open(F,'w',encoding='utf-8').write(s); print('PARCHE N202 OK')
