set -e
F=~/inatty-web/public/index.html
R=https://raw.githubusercontent.com/inattytraining/inatty-web/main/tmp
curl -fsSL "$R/p144.json?x=$RANDOM" -o ~/p144.json
echo "083b11c7036d628c0073a04ffb1d9765bb593aeebbf5cca2469d845cd523d718  $HOME/p144.json" | sha256sum -c -
B=664220e3dd274eb4c67e1ed5625c23d22773c8f31e2257b9a4ba1dc5bbe644f1
N=48dc9e5b24a63a220eb8243c9f837a8379deb5064cefa991305b7ef0cec6882c
V=$(curl -fsSL "https://inattytraining.app/?x=$RANDOM" | sha256sum | cut -d' ' -f1)
L=$(sha256sum $F | cut -d' ' -f1)
echo "vivo $V"; echo "local $L"
[ "$V" = "$B" ] || { echo ALTO vivo distinto; exit 1; }
[ "$L" = "$B" ] || { echo ALTO local distinto; exit 1; }
cp -n $F ~/index.bak_v1143
python3 - "$F" <<'PY'
import json,os,sys
f=sys.argv[1];s=open(f,encoding='utf8',newline='').read()
for a,b in json.load(open(os.path.expanduser('~/p144.json'),encoding='utf8'))['pairs']:
    assert s.count(a)==1; s=s.replace(a,b)
open(os.path.expanduser('~/n144.new'),'w',encoding='utf8',newline='').write(s)
PY
echo "$N  $HOME/n144.new" | sha256sum -c -
mv ~/n144.new $F
cd ~/inatty-web
if firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d; then echo N144 LISTO; else cp ~/index.bak_v1143 $F; echo FALLO deploy, archivo regresado; fi
