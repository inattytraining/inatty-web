set -e
cd ~/inatty-web
F=public/index.html
if grep -q "INATTY_SW75" $F; then echo "YA APLICADO"; exit 0; fi
cp $F ~/index.bak_v1074
B=https://raw.githubusercontent.com/inattytraining/inatty-web/main/tmp
curl -sf "$B/p1075.json?x=$RANDOM" -o /tmp/p1075.json
curl -sf "$B/sw1075.js?x=$RANDOM" -o /tmp/sw1075.js
python3 - <<'P'
import json
F='/home/'+__import__('getpass').getuser()+'/inatty-web/public/index.html'
s=open(F,encoding='utf-8').read(); P=json.load(open('/tmp/p1075.json')); m=open('/tmp/sw1075.js',encoding='utf-8').read()
for o,n in P['pairs']:
    c=s.count(o); print('par',c); assert c==1; s=s.replace(o,n)
c=s.count(P['anchor']); print('ancla',c); assert c==1
s=s.replace(P['anchor'],m+'\n'+P['anchor'])
open(F,'w',encoding='utf-8').write(s); print('PARCHE OK', s.count('INATTY_SW75'))
P
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
