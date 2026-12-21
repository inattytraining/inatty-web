set -e
cd ~/inatty-web
rm -rf /tmp/fb1056 && mkdir -p /tmp/fb1056
curl -sL -o /tmp/fb1056/p.tgz "https://drive.usercontent.google.com/download?id=1vNzXrxNOvIxWrpwnawNncL0dyBgtVG0S&export=download&confirm=t"
ls -la /tmp/fb1056/p.tgz
tar xzf /tmp/fb1056/p.tgz -C ~/inatty-web/public
grep -c "v1056" ~/inatty-web/public/index.html || true
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
echo LISTO-1056
