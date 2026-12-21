set -e
cd ~/inatty-web
rm -rf /tmp/fb1062b && mkdir -p /tmp/fb1062b
curl -sL -o /tmp/fb1062b/p.tgz "https://drive.usercontent.google.com/download?id=1jjkqqgWj0gDt9NPTx3TrzZ_CgC1ZD6qr&export=download&confirm=t"
ls -la /tmp/fb1062b/p.tgz
tar xzf /tmp/fb1062b/p.tgz -C ~/inatty-web/public
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
echo LISTO-1062b
