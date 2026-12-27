set -e
F=~/inatty-web/public/index.html
if grep -q INATTY_WA2 $F; then echo YA-ESTABA; exit 0; fi
[ "$(curl -s https://inattytraining.app/ | sha256sum)" = "$(sha256sum < $F)" ] || { echo NO-COINCIDE-CON-LO-VIVO; exit 1; }
cp $F ~/index.bak_antes_wa3
python3 - <<'P'
import os
F=os.path.expanduser('~/inatty-web/public/index.html'); s=open(F,encoding='utf-8',newline='').read()
o='window.INATTY_REDIR = redir;'
n=o+"""\n/* INATTY_WA2: el enlace de WhatsApp de Inicio sale de la app, no es una pantalla */\ndocument.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-wa1="1"]')) e.stopPropagation(); }, true);"""
assert s.count(o)==1; s=s.replace(o,n)
open(F,'w',encoding='utf-8',newline='').write(s); print('PARCHE OK')
P
cd ~/inatty-web && firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
sha256sum $F
echo LISTO-WA3
