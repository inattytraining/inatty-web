import sys
F=sys.argv[1]; s=open(F,encoding='utf-8').read()
if 'N204' in s: print('YA ESTABA'); sys.exit()
a="exports.appleSub = onCall("; assert s.count(a)==1
s=s.replace(a,r"""// N204 · En la app de iPhone que aún no puede cobrar (1.1 a 1.4) los 14 días se abren sin tarjeta, una sola vez por cuenta (Emmanuel, 29-dic-2026).
exports.prueba14 = onCall({ region: 'us-central1', timeoutSeconds: 30, maxInstances: 5 }, async (req) => {
  const uid = req.auth && req.auth.uid; if (!uid) throw new HttpsError('unauthenticated', 'Entra con tu cuenta.');
  const o = await leer('clients/' + uid + '/d/own'); if (o.app || o.co) return { ok: false, used: 1 };
  if (await esCoaching(uid)) return { ok: false, coaching: 1 };
  return { ok: true, until: await abrirApp(uid, Date.now() + 12 * DIA, { by: 'prueba', sub: '' }) };
});
"""+a)
open(F,'w',encoding='utf-8').write(s); print('PARCHE N204 OK')
