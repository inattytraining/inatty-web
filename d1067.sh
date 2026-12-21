set -e
cd ~/inatty-web
rm -rf /tmp/fb1067 && mkdir -p /tmp/fb1067
curl -sL -o /tmp/fb1067/p.tgz "https://drive.usercontent.google.com/download?id=1LOY0xDiqCcDOsWQlyIYzJOF29e8oo8hs&export=download&confirm=t"
ls -la /tmp/fb1067/p.tgz
tar xzf /tmp/fb1067/p.tgz -C ~/inatty-web/public
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
echo LISTO-1067
