set -e
F=~/inatty-web/public/index.html
if grep -q "INATTY_AUTH_RECEIVE" $F; then echo YA; exit 0; fi
cp $F ~/index.bak_v1084
python3 - <<'P'
import json,os
F=os.path.expanduser('~/inatty-web/public/index.html'); s=open(F,encoding='utf-8').read(); P=json.load(open(os.path.expanduser('~/p.json')))
for o,n in P['pairs']:
    c=s.count(o); print('par',c); assert c==1; s=s.replace(o,n)
open(F,'w',encoding='utf-8').write(s); print('PARCHE OK')
P
cd ~/inatty-web && firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
