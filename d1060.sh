set -e
cd ~/inatty-web
rm -rf /tmp/fb1060 && mkdir -p /tmp/fb1060
curl -sL -o /tmp/fb1060/p.tgz "https://drive.usercontent.google.com/download?id=1dsKy_9phuExKHZh9JeJ8JhPhcKASscX9&export=download&confirm=t"
ls -la /tmp/fb1060/p.tgz
tar xzf /tmp/fb1060/p.tgz -C ~/inatty-web/public
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
echo LISTO-1060
