set -e
cd ~/inatty-web
rm -rf /tmp/fb1066 && mkdir -p /tmp/fb1066
curl -sL -o /tmp/fb1066/p.tgz "https://drive.usercontent.google.com/download?id=1gThqKE73f6SQ25ICbmB14Bc9EA3K1QG_&export=download&confirm=t"
ls -la /tmp/fb1066/p.tgz
tar xzf /tmp/fb1066/p.tgz -C ~/inatty-web/public
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
echo LISTO-1066
