// INATTY_N207 · ChatGPT conectado a INATTY (Emmanuel, 29-dic-2026). La persona usa su propio ChatGPT; aquí no se llama a ninguna IA.
// MCP por HTTP + OAuth 2.1 con PKCE. ChatGPT lee un resumen corto que arma la app (custom.gx) y deja propuestas de rutina;
// nunca escribe la rutina: la app la enseña y la persona decide. No salen fotos, InBody, lesiones ni mensajes.
const crypto = require('crypto');
module.exports = ({ onRequest, onCall, HttpsError, admin, db, COACH }) => {
  const B = 'https://inattytraining.app', RES = B + '/mcp', LIB = require('./gpt.json'), MIN = 60000, DIA = 864e5, TOPE = 300;
  const H = (s) => crypto.createHash('sha256').update(String(s)).digest('hex'), rnd = (n) => crypto.randomBytes(n || 32).toString('base64url');
  const leer = async (p) => { const d = await db.doc(p).get(); return d.exists ? d.data() || {} : null; };
  const nrm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const IDX = new Map(); LIB.L.forEach((x) => { const a = nrm(x[0]), b = nrm(x[1]); if (a && !IDX.has(a)) IDX.set(a, x); if (b && !IDX.has(b)) IDX.set(b, x); });
  // solo se regresa a ChatGPT; ninguna otra dirección recibe el permiso
  const okRed = (u) => { try { const x = new URL(u); return x.protocol === 'https:' && !x.username && !x.port && !x.hash && ((x.hostname === 'chatgpt.com' || x.hostname === 'chat.openai.com') && /^\/(connector\/oauth\/[\w-]{1,120}|connector_platform_oauth_redirect)$/.test(x.pathname) || x.hostname === 'platform.openai.com' && x.pathname === '/apps-manage/oauth'); } catch (e) { return false; } };
  const txt = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
  const acceso = async (uid) => { const g = await leer('clients/' + uid + '/d/gpt'); if (g && g.on === true && g.dueno === true) return { arma: true }; const a = await leer('access/' + uid); if (!a || a.ok !== true || (a.untilMs && a.untilMs < Date.now())) return null; return { arma: a.arma === true || a.auto === true }; };

  /* ---- permisos ---- */
  const emitir = async (uid, v) => { const a = rnd(), r = rnd(), at = Date.now(); await Promise.all([db.doc('gptTok/' + H(a)).set({ uid, v, k: 'a', at, exp: at + 60 * MIN }), db.doc('gptTok/' + H(r)).set({ uid, v, k: 'r', at, exp: at + 90 * DIA })]); return { access_token: a, token_type: 'Bearer', expires_in: 3600, refresh_token: r, scope: 'inatty' }; };
  const quien = async (tok, k) => { if (!tok || tok.length > 200) return null; const t = await leer('gptTok/' + H(tok)); if (!t || t.k !== k || t.exp < Date.now()) return null; const g = await leer('clients/' + t.uid + '/d/gpt'); if (!g || g.on !== true || g.v !== t.v) return null; return t; };
  const usarUna = (ref) => db.runTransaction(async (tx) => { const s = await tx.get(db.doc(ref)); if (!s.exists) return null; tx.delete(db.doc(ref)); return s.data(); });
  const err = (res, c, e, d) => res.status(c).set('Cache-Control', 'no-store').json({ error: e, error_description: d || '' });

  async function authorize(req, res) {
    const q = req.query || {}, s = (k) => (typeof q[k] === 'string' ? q[k] : '');
    if (!okRed(s('redirect_uri'))) { res.status(400).send('Dirección de regreso no válida.'); return; }
    if (s('response_type') !== 'code' || s('code_challenge_method') !== 'S256' || !/^[A-Za-z0-9_-]{43}$/.test(s('code_challenge')) || (s('resource') && s('resource').replace(/\/$/, '') !== RES) || s('state').length > 2000 || !s('client_id') || s('client_id').length > 500) { res.status(400).send('Solicitud no válida.'); return; }
    const id = rnd(24); await db.doc('gptReq/' + H(id)).set({ red: s('redirect_uri'), st: s('state'), cc: s('code_challenge'), cid: s('client_id'), exp: Date.now() + 10 * MIN });
    res.set('Cache-Control', 'no-store').redirect(302, B + '/conectar.html#' + id);
  }
  async function aprobar(req, res) {
    const b = req.body || {}, id = typeof b.r === 'string' ? b.r : ''; if (req.get('origin') && req.get('origin') !== B) return err(res, 403, 'origen');
    let u; try { u = await admin.auth().verifyIdToken(String(b.t || '')); if (!(Date.now() / 1000 - u.iat < 300)) throw new Error('vieja'); /* la página pide un token nuevo: si la sesión fue cortada, no lo obtiene */ } catch (e) { console.error('gpt sesion', String((e && (e.code || e.message)) || e).slice(0, 200)); return err(res, 401, 'sesion'); }
    const Q = id.length > 10 && id.length < 80 ? await leer('gptReq/' + H(id)) : null; if (!Q || Q.exp < Date.now()) return err(res, 400, 'vencida');
    const go = new URL(Q.red); if (Q.st) go.searchParams.set('state', Q.st); go.searchParams.set('iss', B);
    if (b.ok !== true) { await usarUna('gptReq/' + H(id)); go.searchParams.set('error', 'access_denied'); return res.json({ go: go.href }); }
    const due = u.email_verified === true && (COACH || []).includes(String(u.email || '').toLowerCase());
    if (!due && !(await acceso(u.uid))) return err(res, 403, 'acceso');
    if (!(await usarUna('gptReq/' + H(id)))) return err(res, 400, 'vencida');
    const g = (await leer('clients/' + u.uid + '/d/gpt')) || {}, v = g.on === true && g.v ? g.v : rnd(9), code = rnd();
    await db.doc('clients/' + u.uid + '/d/gpt').set({ on: true, v, dueno: due, at: Date.now() }, { merge: true });
    await db.doc('gptCode/' + H(code)).set({ uid: u.uid, v, red: Q.red, cc: Q.cc, cid: Q.cid, exp: Date.now() + 5 * MIN });
    go.searchParams.set('code', code); res.json({ go: go.href });
  }
  async function token(req, res) {
    const b = req.body || {}, s = (k) => (typeof b[k] === 'string' ? b[k] : ''); res.set('Cache-Control', 'no-store');
    if (s('resource') && s('resource').replace(/\/$/, '') !== RES) return err(res, 400, 'invalid_target');
    if (s('grant_type') === 'authorization_code') {
      const C = s('code') ? await usarUna('gptCode/' + H(s('code'))) : null;
      if (!C || C.exp < Date.now() || C.red !== s('redirect_uri') || C.cid !== s('client_id') || crypto.createHash('sha256').update(s('code_verifier')).digest('base64url') !== C.cc) return err(res, 400, 'invalid_grant');
      return res.json(await emitir(C.uid, C.v));
    }
    if (s('grant_type') === 'refresh_token') { const t = await quien(s('refresh_token'), 'r'); if (!t || !(await usarUna('gptTok/' + H(s('refresh_token'))))) return err(res, 400, 'invalid_grant'); return res.json(await emitir(t.uid, t.v)); }
    return err(res, 400, 'unsupported_grant_type');
  }

  /* ---- herramientas ---- */
  const T = (name, title, description, props, required, ro) => { const sec = [{ type: 'oauth2', scopes: ['inatty'] }]; return { name, title, description, inputSchema: { type: 'object', properties: props, required, additionalProperties: false }, annotations: { title, readOnlyHint: ro, destructiveHint: false, openWorldHint: false }, securitySchemes: sec, _meta: { securitySchemes: sec } }; };
  const str = (d, n) => ({ type: 'string', description: d, maxLength: n }), int = (d, a, b) => ({ type: 'integer', description: d, minimum: a, maximum: b });
  const TOOLS = [
    T('ver_mi_resumen', 'Ver mi resumen', 'Úsala antes de proponer una rutina o cuando la persona pregunte por su avance. Devuelve su rutina actual, su fuerza por ejercicio (1RM estimado) y su meta de comida, ya calculados por INATTY. No recalcules los números.', {}, [], true),
    T('buscar_ejercicios', 'Buscar ejercicios', 'Busca en la biblioteca de INATTY por nombre o músculo. Usa los nombres exactos que devuelve al proponer una rutina.', { texto: str('Nombre o parte del nombre', 60), musculo: { type: 'string', enum: [...new Set(LIB.L.flatMap((x) => x[2]))].sort(), description: 'Músculo principal' } }, [], true),
    T('ver_plantillas', 'Ver repartos', 'Lista los repartos de entrenamiento de INATTY (torso y pierna, empuje y jalón…), con los días para los que sirven.', { dias: int('Días de entreno por semana', 2, 6) }, [], true),
    T('proponer_rutina', 'Proponer rutina', 'Manda una propuesta de rutina a la app INATTY de la persona. Úsala solo cuando la persona pidió guardarla. No cambia su rutina actual: en INATTY la revisa y decide si la usa. Si no hay instrucciones, usa entre 4 y 7 ejercicios por entreno.', {
      nombre: str('Nombre corto de la rutina', 50), microciclos: int('Cuántos microciclos dura (normal: 6)', 3, 8),
      dias: { type: 'array', minItems: 1, maxItems: 7, description: 'Los 7 días de la semana en orden, de lunes a domingo. Un día sin ejercicios es descanso.', items: { type: 'object', additionalProperties: false, required: ['nombre', 'ejercicios'], properties: { nombre: str('Por ejemplo: Torso 1, o Descanso', 40), ejercicios: { type: 'array', maxItems: 12, items: { type: 'object', additionalProperties: false, required: ['nombre', 'series', 'repeticiones', 'pausa_segundos'], properties: { nombre: str('Nombre exacto de buscar_ejercicios', 90), series: int('Series de trabajo', 1, 8), repeticiones: { type: 'string', pattern: '^\\d{1,2}(-\\d{1,2})?$', description: 'Por ejemplo 8-10 o 5' }, pausa_segundos: int('Descanso entre series', 20, 300) } } } } } }
    }, ['nombre', 'dias'], false)
  ];
  const sal = (t, o) => ({ content: [{ type: 'text', text: t }], structuredContent: o || {} }), mal = (t) => ({ content: [{ type: 'text', text: t }], isError: true });
  async function resumen(uid) { const m = await leer('clients/' + uid + '/d/main'); let c = m; if (m && typeof m.j === 'string') { try { c = JSON.parse(m.j); } catch (e) { c = null; } } const x = ((c || {}).custom || {}).gx; return x && typeof x === 'object' ? x : null; }
  async function llamar(uid, name, a) {
    a = a && typeof a === 'object' ? a : {};
    if (name === 'ver_mi_resumen') { const x = await resumen(uid); return x ? sal('Datos calculados por INATTY.', x) : sal('Todavía no hay resumen. Pide a la persona que abra INATTY una vez y vuelva a preguntar.', { listo: false }); }
    if (name === 'ver_plantillas') { const d = +a.dias || 0, L = LIB.S.filter((s) => !d || s[2].includes(d)).map((s) => ({ nombre: s[1], dias: s[2], para: s[4], detalle: s[3], entrenos: s[5] })); return sal(L.length + ' repartos.', { repartos: L }); }
    if (name === 'buscar_ejercicios') { const w = nrm(a.texto).split(' ').filter(Boolean), m = nrm(a.musculo); if (!w.length && !m) return mal('Escribe un nombre o un músculo.'); const L = LIB.L.filter((x) => { const k = nrm(x[0] + ' ' + x[1]); return w.every((z) => k.includes(z)) && (!m || x[2].some((q) => nrm(q) === m)); }).sort((p, q) => p[0].length - q[0].length).slice(0, 30).map((x) => ({ nombre: x[0], musculo: x[2], ayudan: x[3], equipo: x[4] })); return sal(L.length ? L.length + ' ejercicios.' : 'No encontré ejercicios con eso. Prueba con otra palabra.', { ejercicios: L }); }
    if (name === 'proponer_rutina') {
      const ac = await acceso(uid); if (!ac || !ac.arma) return mal('Su rutina la arma su coach en INATTY, así que no se puede cambiar desde aquí. Puede pedirle el cambio a su coach.');
      const D = Array.isArray(a.dias) ? a.dias.slice(0, 7) : [], days = [], o = Array(7).fill(-1), no = [];
      if (!D.length) return mal('Faltan los días.');
      for (let i = 0; i < D.length; i++) { const E = Array.isArray((D[i] || {}).ejercicios) ? D[i].ejercicios : []; if (!E.length) continue; if (E.length > 12) return mal('Máximo 12 ejercicios por entreno.'); const ex = [];
        for (const e of E) { const f = IDX.get(nrm((e || {}).nombre)); if (!f) { no.push(txt((e || {}).nombre, 60)); continue; } const k = Math.round(+e.series), r = String(e.repeticiones || '').replace(/[–—\s]/g, (z) => (z === ' ' ? '' : '-')).match(/^(\d{1,2})(?:-(\d{1,2}))?$/), p = Math.round(+e.pausa_segundos); if (!(k >= 1 && k <= 8) || !r || +r[1] < 1 || (r[2] && +r[2] < +r[1]) || +(r[2] || r[1]) > 30 || !(p >= 20 && p <= 300)) return mal('Revisa series (1 a 8), repeticiones (1 a 30) y pausa (20 a 300 segundos) de ' + f[0] + '.'); ex.push({ n: f[0], k, rp: r[2] && r[2] !== r[1] ? r[1] + '–' + r[2] : r[1], ps: Math.round(p / 15) * 15 }); }
        o[i] = days.length; days.push({ n: txt(D[i].nombre, 40) || 'Entreno ' + (days.length + 1), ex }); }
      if (no.length) return mal('No están en la biblioteca de INATTY: ' + no.slice(0, 8).join(', ') + '. Usa buscar_ejercicios y manda el nombre exacto.');
      if (!days.length) return mal('La rutina no tiene ejercicios.');
      const id = 'g' + Date.now().toString(36), n = Math.min(8, Math.max(3, Math.round(+a.microciclos) || 6));
      await db.doc('clients/' + uid + '/d/gpt').set({ p: { id, at: Date.now(), name: txt(a.nombre, 50) || 'Rutina de ChatGPT', n, o, days } }, { merge: true });
      return sal('Propuesta enviada. La persona debe abrir INATTY, revisarla y tocar «Usar esta rutina». Su rutina actual no cambió.', { enviada: true, entrenos: days.length, abrir: B });
    }
    return null;
  }
  async function mcp(req, res) {
    if (req.method !== 'POST') { res.status(405).set('Allow', 'POST').send(''); return; }
    const m = req.body, R = (x) => res.json(Object.assign({ jsonrpc: '2.0', id: m.id }, x)); if (!m || Array.isArray(m) || m.jsonrpc !== '2.0' || typeof m.method !== 'string') { res.status(400).json({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Solicitud no válida' } }); return; }
    const tk = (/^Bearer ([\w-]{20,200})$/.exec(req.get('authorization') || '') || [])[1], who = await quien(tk, 'a');
    if (!who) { const w = 'Bearer resource_metadata="' + B + '/.well-known/oauth-protected-resource", scope="inatty"'; res.status(401).set('WWW-Authenticate', w); if (m.id == null) { res.send(''); return; } R({ result: { content: [{ type: 'text', text: 'Conecta tu cuenta de INATTY.' }], isError: true, _meta: { 'mcp/www_authenticate': [w + ', error="invalid_token", error_description="Conecta tu cuenta de INATTY"'] } } }); return; }
    if (m.id == null) { res.status(202).send(''); return; }
    if (m.method === 'initialize') { const v = String((m.params || {}).protocolVersion || ''); return R({ result: { protocolVersion: ['2025-11-25', '2025-06-18', '2025-03-26'].includes(v) ? v : '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'INATTY Training', version: '1.0.0' }, instructions: 'INATTY es una app de entrenamiento natural. Responde en el idioma de la persona, corto y claro. Puedes usar todo lo que sabes y buscar en la web; di qué viene de sus datos de INATTY y qué es información general. Sus números personales los calcula INATTY. Antes de proponer una rutina consulta ver_mi_resumen y usa solo ejercicios de buscar_ejercicios. Si habla de dolor, lesión o una condición médica, no adaptes la rutina: recomienda un profesional de salud.' } }); }
    if (m.method === 'ping') return R({ result: {} });
    if (m.method === 'tools/list') return R({ result: { tools: TOOLS } });
    if (m.method !== 'tools/call') return R({ error: { code: -32601, message: 'No existe' } });
    if (!(await acceso(who.uid))) return R({ result: mal('Su acceso a INATTY no está activo.') });
    const ref = db.doc('aiuse/' + who.uid + '_gpt_' + new Date().toISOString().slice(0, 10)), ok = await db.runTransaction(async (tx) => { const s = await tx.get(ref), n = s.exists ? s.data().n || 0 : 0; if (n >= TOPE) return false; tx.set(ref, { n: n + 1, uid: who.uid, at: Date.now() }, { merge: true }); return true; });
    if (!ok) return R({ result: mal('Llegaste al límite de hoy. Mañana se renueva.') });
    const r = await llamar(who.uid, (m.params || {}).name, (m.params || {}).arguments); return r ? R({ result: r }) : R({ error: { code: -32602, message: 'Herramienta desconocida' } });
  }
  const gpt = onRequest({ region: 'us-central1', maxInstances: 5, timeoutSeconds: 30, invoker: 'public' }, async (req, res) => {
    const p = String(req.path || '').replace(/\/+$/, '');
    try {
      if (/^\/\.well-known\/oauth-protected-resource(\/mcp)?$/.test(p)) return void res.json({ resource: RES, authorization_servers: [B], scopes_supported: ['inatty'], bearer_methods_supported: ['header'], resource_documentation: 'https://inattytraining.com' });
      if (/^\/\.well-known\/(oauth-authorization-server|openid-configuration)(\/mcp)?$/.test(p)) return void res.json({ issuer: B, authorization_endpoint: B + '/oauth/authorize', token_endpoint: B + '/oauth/token', registration_endpoint: B + '/oauth/register', response_types_supported: ['code'], grant_types_supported: ['authorization_code', 'refresh_token'], code_challenge_methods_supported: ['S256'], token_endpoint_auth_methods_supported: ['none'], scopes_supported: ['inatty'], authorization_response_iss_parameter_supported: true });
      if (p === '/mcp') return void await mcp(req, res);
      if (p === '/oauth/authorize' && req.method === 'GET') return void await authorize(req, res);
      if (p === '/oauth/aprobar' && req.method === 'POST') return void await aprobar(req, res);
      if (p === '/oauth/token' && req.method === 'POST') return void await token(req, res);
      if (p === '/oauth/register' && req.method === 'POST') { const u = (req.body || {}).redirect_uris; if (!Array.isArray(u) || !u.length || u.length > 5 || !u.every(okRed)) return void err(res, 400, 'invalid_redirect_uri'); return void res.status(201).json({ client_id: 'inatty_' + H(JSON.stringify(u)).slice(0, 32), client_id_issued_at: Math.floor(Date.now() / 1000), client_name: 'ChatGPT', redirect_uris: u, grant_types: ['authorization_code', 'refresh_token'], response_types: ['code'], token_endpoint_auth_method: 'none' }); }
      res.status(404).send('');
    } catch (e) { console.error('gpt', p, e && e.message); if (!res.headersSent) res.status(500).json({ error: 'server_error' }); }
  });
  // la persona se desconecta desde INATTY: todos sus permisos dejan de servir al momento
  const gptOff = onCall({ region: 'us-central1', maxInstances: 3 }, async (req) => { const uid = req.auth && req.auth.uid; if (!uid) throw new HttpsError('unauthenticated', 'Entra con tu cuenta.'); await db.doc('clients/' + uid + '/d/gpt').set({ on: false, v: '', p: null, at: Date.now() }); return { ok: true }; });
  return { gpt, gptOff };
};
