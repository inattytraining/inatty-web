set -e
F=~/inatty-web/public/index.html
D=~/inatty-web/public/3d
cp ~/alias.json $D/
if ! grep -q "INATTY_N152" $F; then
cp $F ~/index.bak_v1152
python3 - <<'P'
import json,os
F=os.path.expanduser('~/inatty-web/public/index.html'); s=open(F,encoding='utf-8').read(); bad=0
P=json.load(open(os.path.expanduser('~/p.json')))['pairs']; t=s
for i,(o,n,k) in enumerate(P):
    c=t.count(o)
    if c!=k: print('MAL',i,c,k); bad=1
    t=t.replace(o,n)
assert not bad
open(F,'w',encoding='utf-8').write(t); print('PARCHE OK',len(P))
P
fi
cd ~/inatty-web && firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
