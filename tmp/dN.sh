set -e
F=~/inatty-web/public/index.html
if grep -q "INATTY_QT89" $F; then echo YA; exit 0; fi
cp $F ~/index.bak_v1088
python3 - <<'P'
import json,os
F=os.path.expanduser('~/inatty-web/public/index.html'); s=open(F,encoding='utf-8').read(); p=json.load(open(os.path.expanduser('~/p.json')))
assert s.count(p['o'])==1; open(F,'w',encoding='utf-8').write(s.replace(p['o'],p['n'])); print('PARCHE OK')
P
cd ~/inatty-web && firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
