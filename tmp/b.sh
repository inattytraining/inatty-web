#!/bin/bash
set -e
cd ~/inatty-web
python3 - <<'PY'
p='public/index.html'
s=open(p,encoding='utf-8').read()
t="['Transformaci\u00f3n', ['Transformacion']], "
n=s.count(t); print('encontrado', n)
assert n==1
s=s.replace(t,'',1)
open(p,'w',encoding='utf-8').write(s)
print('PARCHE OK')
PY
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
