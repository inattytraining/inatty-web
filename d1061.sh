set -e
cd ~/inatty-web
rm -rf /tmp/fb1061 && mkdir -p /tmp/fb1061
curl -sL -o /tmp/fb1061/p.tgz "https://drive.usercontent.google.com/download?id=1y_T7jMyAxZ2sF5BYWieMtTYTnwGKdOcD&export=download&confirm=t"
ls -la /tmp/fb1061/p.tgz
tar xzf /tmp/fb1061/p.tgz -C ~/inatty-web/public
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
echo LISTO-1061
