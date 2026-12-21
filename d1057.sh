set -e
cd ~/inatty-web
rm -rf /tmp/fb1057 && mkdir -p /tmp/fb1057
curl -sL -o /tmp/fb1057/p.tgz "https://drive.usercontent.google.com/download?id=1ZSh0q2eaW2a_fNO85u4vg3-FJfpbf32x&export=download&confirm=t"
ls -la /tmp/fb1057/p.tgz
tar xzf /tmp/fb1057/p.tgz -C ~/inatty-web/public
grep -c "INATTY_PROSP" ~/inatty-web/public/index.html || true
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
echo LISTO-1057
