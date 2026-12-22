#!/bin/bash
set -e
cd ~/inatty-web
cp public/index.html ~/index.bak_v1072
python3 - <<'PY'
p='public/index.html'
s=open(p,encoding='utf-8').read()
old="D.sets.forEach((q) => { if (!q.date) return; const e1 = a.e1r(a.effKg ? a.effKg(q.ex.name, q.kg, q.date, q.i) : q.kg, q.reps);"
new="D.sets.forEach((q) => { if (!q.date) return; if (/toes to bar|crunch|abdom|plancha|plank|leg raise|elevaci\u00f3n de piernas/i.test(q.ex.name)) return; /* v1073: sin abdomen (no lleva 1RM) y sin sumar tu peso cuando el nombre trae una alternativa (\u00abDeadlift o glute ham raise\u00bb) */ const e1 = a.e1r(a.effKg && !/\\s(o|\u21c4)\\s/i.test(q.ex.name) ? a.effKg(q.ex.name, q.kg, q.date, q.i) : q.kg, q.reps);"
n=s.count(old); print('encontrado', n); assert n==1
s=s.replace(old,new,1)
open(p,'w',encoding='utf-8').write(s)
print('PARCHE OK')
PY
grep -c "v1073: sin abdomen" public/index.html
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
