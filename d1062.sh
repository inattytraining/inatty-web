set -e
cd ~/inatty-web
rm -rf /tmp/fb1062 && mkdir -p /tmp/fb1062
curl -sL -o /tmp/fb1062/p.tgz "https://drive.usercontent.google.com/download?id=14C4cEkvykRXYQhkShgZgYOo0F_3Ef3WJ&export=download&confirm=t"
ls -la /tmp/fb1062/p.tgz
tar xzf /tmp/fb1062/p.tgz -C ~/inatty-web/public
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
echo LISTO-1062
