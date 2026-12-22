#!/bin/bash
set -e
cd ~/inatty-web
grep -q "v1074 (Emmanuel" public/index.html && { echo YA ESTABA; exit 0; }
cp public/index.html ~/index.bak_v1073
curl -sfo ~/gal1074.js https://raw.githubusercontent.com/inattytraining/inatty-web/main/tmp/gal1074.js
python3 - <<'PY'
p='public/index.html'
s=open(p,encoding='utf-8').read()
g=open('/home/inattytraining/gal1074.js',encoding='utf-8').read()
a=" MORE.forEach((c) => CARDS.push(c));"
assert s.count(a)==1
s=s.replace(a,g+a,1)
open(p,'w',encoding='utf-8').write(s)
print('PARCHE OK',len(g))
PY
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
