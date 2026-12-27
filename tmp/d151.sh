set -e
F=~/inatty-web/public/index.html
if grep -q "INATTY_N151" $F; then echo YA; exit 0; fi
D=~/inatty-web/public/3d
if [ ! -f $D/data/catalog.json ]; then
 rm -rf /tmp/ttf; git clone -q --depth 1 -b v2.0.2 https://github.com/cihataykas/talktofit-3d-exercises /tmp/ttf
 cd /tmp/ttf; [ "$(git rev-parse --short=7 HEAD)" = "bb23e63" ] || { echo "OTRA VERSION"; exit 1; }
 mkdir -p $D; cp -r data $D/; rm -rf /tmp/ttf
fi
cp ~/player.js ~/cat.json ~/licencias.txt $D/
du -sh $D; df -h ~ | tail -1
cp $F ~/index.bak_v1151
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
cd ~/inatty-web && firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
