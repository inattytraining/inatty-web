set -e
cd ~/inatty-web
rm -rf /tmp/fb1065 && mkdir -p /tmp/fb1065
curl -sL -o /tmp/fb1065/p.tgz "https://drive.usercontent.google.com/download?id=1OcJt4nu5O72baHzovxiDOF18X8B_V5Ak&export=download&confirm=t"
ls -la /tmp/fb1065/p.tgz
tar xzf /tmp/fb1065/p.tgz -C ~/inatty-web/public
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
echo LISTO-1065
