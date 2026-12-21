set -e
cd ~/inatty-web
rm -rf /tmp/fb1058b && mkdir -p /tmp/fb1058b
curl -sL -o /tmp/fb1058b/p.tgz "https://drive.usercontent.google.com/download?id=1aux3NPyfdbyNfJWQD9uW4dpPMazWZRqx&export=download&confirm=t"
ls -la /tmp/fb1058b/p.tgz
tar xzf /tmp/fb1058b/p.tgz -C ~/inatty-web/public
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
echo LISTO-1058b
