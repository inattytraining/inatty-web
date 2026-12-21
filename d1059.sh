set -e
cd ~/inatty-web
rm -rf /tmp/fb1059 && mkdir -p /tmp/fb1059
curl -sL -o /tmp/fb1059/p.tgz "https://drive.usercontent.google.com/download?id=1Wa7eV-HlQVYtZtYl-CBHvpcs_LqT6b7J&export=download&confirm=t"
ls -la /tmp/fb1059/p.tgz
tar xzf /tmp/fb1059/p.tgz -C ~/inatty-web/public
firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
echo LISTO-1059
