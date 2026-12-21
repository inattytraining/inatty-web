set -e
cd ~/inatty-web
rm -rf /tmp/fb1064c && mkdir -p /tmp/fb1064c
curl -sL -o /tmp/fb1064c/p.tgz "https://drive.usercontent.google.com/download?id=1iisDuYp-4bqaRhA8OgKYOg1HNaSDJ5Zn&export=download&confirm=t"
ls -la /tmp/fb1064c/p.tgz
tar xzf /tmp/fb1064c/p.tgz -C ~/inatty-web/public
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
echo LISTO-1064c
