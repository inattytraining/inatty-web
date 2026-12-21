set -e
cd ~/inatty-web
rm -rf /tmp/fb1065b && mkdir -p /tmp/fb1065b
curl -sL -o /tmp/fb1065b/p.tgz "https://drive.usercontent.google.com/download?id=13b9xJFMSWUBdkZS19dwTGe6ktStRxOEh&export=download&confirm=t"
ls -la /tmp/fb1065b/p.tgz
tar xzf /tmp/fb1065b/p.tgz -C ~/inatty-web/public
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
echo LISTO-1065b
