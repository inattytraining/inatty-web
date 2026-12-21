set -e
cd ~/inatty-web
rm -rf /tmp/fb1064 && mkdir -p /tmp/fb1064
curl -sL -o /tmp/fb1064/p.tgz "https://drive.usercontent.google.com/download?id=1lbO03lAxSRZNXT2bATcxD8iNazmVXDvY&export=download&confirm=t"
ls -la /tmp/fb1064/p.tgz
tar xzf /tmp/fb1064/p.tgz -C ~/inatty-web/public
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
echo LISTO-1064
