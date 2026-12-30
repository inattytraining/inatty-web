F='firestore.rules'; s=open(F,encoding='utf-8').read()
if 'armaSola' in s: print('REGLAS YA ESTABAN'); raise SystemExit
def R(a,b):
    global s
    assert s.count(a)==1,('MAL',s.count(a),a); s=s.replace(a,b)
R("|| (isSelf(uid) && doc == 'main');","|| (isSelf(uid) && doc == 'main')\n          || (isSelf(uid) && doc == 'prog' && accessOk() && armaSola()); // N201: quien arma su propia rutina (suscripción de la app o Autonomy)")
R("    function emailOk() {","    // N201: el servidor (suscripción) o el coach (Autonomy) marcan a quien arma su propia rutina\n    function armaSola() { let d = get(/databases/$(database)/documents/access/$(request.auth.uid)).data; return d.get('arma', false) == true || d.get('auto', false) == true; }\n    function emailOk() {")
open(F,'w',encoding='utf-8').write(s); print('REGLAS PARCHE OK')
