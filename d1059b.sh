set -e
cd ~/inatty-web
rm -rf /tmp/fb1059b && mkdir -p /tmp/fb1059b
curl -sL -o /tmp/fb1059b/p.tgz "https://drive.usercontent.google.com/download?id=1ox9LD-vep3Q9qc00kiNEzQXwt6mxpPgX&export=download&confirm=t"
ls -la /tmp/fb1059b/p.tgz
tar xzf /tmp/fb1059b/p.tgz -C ~/inatty-web/public
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
echo LISTO-1059b
