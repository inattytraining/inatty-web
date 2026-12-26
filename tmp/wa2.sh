set -e
F=~/inatty-web/public/index.html
if grep -q INATTY_WA1 $F; then echo YA-ESTABA; exit 0; fi
[ "$(curl -s https://inattytraining.app/ | sha256sum)" = "$(sha256sum < $F)" ] || { echo NO-COINCIDE-CON-LO-VIVO; exit 1; }
cp $F ~/index.bak_antes_wa2
python3 - <<'P'
import json,os
F=os.path.expanduser('~/inatty-web/public/index.html'); s=open(F,encoding='utf-8',newline='').read()
for o,n,k in json.load(open(os.path.expanduser('~/wa2.json'),encoding='utf-8'))['pairs']:
    c=s.count(o); print('par',c); assert c==k; s=s.replace(o,n)
open(F,'w',encoding='utf-8',newline='').write(s); print('PARCHE OK')
P
if [ "$1" = prueba ]; then sha256sum $F; cp ~/index.bak_antes_wa2 $F; echo PRUEBA-SIN-PUBLICAR; exit 0; fi
cd ~/inatty-web && firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
sha256sum $F
echo LISTO-WA2
