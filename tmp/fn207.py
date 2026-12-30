import sys,json
F=sys.argv[1]; s=open(F,encoding='utf-8').read()
if 'N207' not in s:
    s=s.rstrip('\n')+"\n\n// N207 · ChatGPT conectado (gpt.js)\nObject.assign(exports, require('./gpt.js')({ onRequest: require('firebase-functions/v2/https').onRequest, onCall, HttpsError, admin, db, COACH }));\n"
    open(F,'w',encoding='utf-8').write(s)
J=sys.argv[2]; d=json.load(open(J,encoding='utf-8')); h=d['hosting']; hs=h if isinstance(h,list) else [h]
for x in hs:
    r=x.setdefault('rewrites',[]); fn={'functionId':'gpt','region':'us-central1'}
    for p in ['/oauth/**','/.well-known/oauth-protected-resource{,/**}','/.well-known/oauth-authorization-server{,/**}','/.well-known/openid-configuration{,/**}','/mcp'][::-1]:
        if not any(q.get('source')==p for q in r): r.insert(0,{'source':p,'function':fn})
json.dump(d,open(J,'w',encoding='utf-8'),ensure_ascii=False,indent=2); print('PARCHE N207 OK')
