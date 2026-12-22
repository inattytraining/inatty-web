#!/bin/bash
set -e
cd ~/inatty-web
grep -q INATTY_EV72 public/index.html && { echo "YA ESTABA"; exit 0; }
cp public/index.html ~/index.bak_v1071
curl -sfo ~/ev1072.js https://raw.githubusercontent.com/inattytraining/inatty-web/main/tmp/ev1072.js
python3 - <<'PY'
p='public/index.html'
s=open(p,encoding='utf-8').read()
m=open('/home/inattytraining/ev1072.js',encoding='utf-8').read()
a='/* ---------- INATTY \u00b7 v808 \u00b7 Estad\u00edsticas y logros'
t="['Historial', 'Timeline'], ['Transformaci\u00f3n', 'Transformacion'], "
assert s.count(a)==1 and s.count(t)==1
s=s.replace(a,m+'\n'+a,1).replace(t,"['Historial', 'Timeline'], ",1)
open(p,'w',encoding='utf-8').write(s)
print('PARCHE OK', len(m))
PY
grep -c INATTY_EV72 public/index.html
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
