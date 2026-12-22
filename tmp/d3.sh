set -e
cd ~/inatty-web
F=public/index.html
if grep -q "INATTY_RS76" $F; then echo "YA APLICADO"; exit 0; fi
cp $F ~/index.bak_v1075
curl -sf "https://raw.githubusercontent.com/inattytraining/inatty-web/main/tmp/rs1076.js?x=$RANDOM" -o /tmp/rs1076.js
python3 - <<'P'
import os
F=os.path.expanduser('~/inatty-web/public/index.html')
s=open(F,encoding='utf-8').read(); m=open('/tmp/rs1076.js',encoding='utf-8').read()
a='/* ---------- INATTY \u00b7 v808 \u00b7 Estad\u00edsticas y logros'
c=s.count(a); print('ancla',c); assert c==1
s=s.replace(a,m+'\n'+a); open(F,'w',encoding='utf-8').write(s); print('PARCHE OK', s.count('INATTY_RS76'))
P
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
