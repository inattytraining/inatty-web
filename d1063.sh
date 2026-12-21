set -e
cd ~/inatty-web
rm -rf /tmp/fb1063 && mkdir -p /tmp/fb1063
curl -sL -o /tmp/fb1063/p.tgz "https://drive.usercontent.google.com/download?id=1t4LB9qZPWJ9ZJjA67F6Eqy6K8LsQtCP8&export=download&confirm=t"
ls -la /tmp/fb1063/p.tgz
tar xzf /tmp/fb1063/p.tgz -C ~/inatty-web/public
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
echo LISTO-1063
