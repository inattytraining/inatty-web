set -e
cd ~/inatty-web
rm -rf /tmp/fb1064b && mkdir -p /tmp/fb1064b
curl -sL -o /tmp/fb1064b/p.tgz "https://drive.usercontent.google.com/download?id=11MP_Z4IgR3uf5vzQHgUALHEulfW3K8RE&export=download&confirm=t"
ls -la /tmp/fb1064b/p.tgz
tar xzf /tmp/fb1064b/p.tgz -C ~/inatty-web/public
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
echo LISTO-1064b
