set -e
F=~/inatty-web/public/index.html
if grep -q "INATTY_WT93" $F; then echo YA; exit 0; fi
cp $F ~/index.bak_v1091
python3 - <<'P'
import json,os
F=os.path.expanduser('~/inatty-web/public/index.html'); s=open(F,encoding='utf-8').read()
for o,n in json.load(open(os.path.expanduser('~/p.json')))['pairs']:
    c=s.count(o); print('par',c); assert c==1; s=s.replace(o,n)
open(F,'w',encoding='utf-8').write(s); print('PARCHE OK')
P
curl -sfH "Accept: application/vnd.github.raw" -o ~/exdemo.json "https://api.github.com/repos/inattytraining/inatty-web/contents/tmp/exdemo.json?ref=main"
[ "$(sha256sum ~/exdemo.json | cut -c1-12)" = "0d5d298b7ba4" ] && cp ~/exdemo.json ~/inatty-web/public/assets/exdemo.json && echo VIDEOS OK
cd ~/inatty-web && firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
