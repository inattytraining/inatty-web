set -e
cd ~/inatty-web
rm -rf /tmp/fb1057b && mkdir -p /tmp/fb1057b
curl -sL -o /tmp/fb1057b/p.tgz "https://drive.usercontent.google.com/download?id=1c1f8E5rQRklm9__EQ2OLdLbzia9gQDPA&export=download&confirm=t"
ls -la /tmp/fb1057b/p.tgz
tar xzf /tmp/fb1057b/p.tgz -C ~/inatty-web/public
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
echo LISTO-1057b
