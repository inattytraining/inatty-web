set -e
F=~/inatty-web/public/index.html
if grep -q INATTY_WA4 $F; then echo YA-ESTABA; exit 0; fi
[ "$(curl -s https://inattytraining.app/ | sha256sum)" = "$(sha256sum < $F)" ] || { echo NO-COINCIDE-CON-LO-VIVO; exit 1; }
cp $F ~/index.bak_antes_wa4
python3 - <<'P'
import json,os
F=os.path.expanduser('~/inatty-web/public/index.html'); s=open(F,encoding='utf-8',newline='').read()
J=json.load(open(os.path.expanduser('~/wa4.json'),encoding='utf-8'))
for o,n in J['pairs']:
    c=s.count(o); print('par',c); assert c==1; s=s.replace(o,n)
k='data-wa1=\\"1\\"'; assert s.count(k)==1
a=s.index(k); e=s.index('<\\/a>',a); t=s[a:e]; assert len(t)<2000
q='{{ s.iconBtn }}\\"'; assert t.count(q)==1
u=t.replace(q,'{{ s.iconBtn }}; background: #25D366; border: 0\\"'); v=u.index('<svg'); u=u[:v]+J['svg']
s=s[:a]+u+s[e:]
s=s.replace('/* INATTY_WA2:','/* INATTY_WA4 */ /* INATTY_WA2:',1); assert 'INATTY_WA4' in s
open(F,'w',encoding='utf-8',newline='').write(s); print('PARCHE OK')
P
cd ~/inatty-web && firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
sha256sum $F
echo LISTO-WA4
