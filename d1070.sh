set -e
cd ~/inatty-web
rm -rf /tmp/fb1070 && mkdir -p /tmp/fb1070
curl -sL -o /tmp/fb1070/p.tgz "https://drive.usercontent.google.com/download?id=1PSPd6wB-iAcWMMOtFPlTYA74sVcPLXAK&export=download&confirm=t"
ls -la /tmp/fb1070/p.tgz
tar xzf /tmp/fb1070/p.tgz -C ~/inatty-web/public
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
echo LISTO-1070
