set -e
F=~/inatty-web/public/index.html
grep -oE 'INATTY_N1[34][0-9]' $F | sort -u | tail -1
if [ "$(grep -o 8128730580 $F | wc -l)" = 0 ]; then echo YA-ESTABA; exit 0; fi
[ "$(grep -o 8128730580 $F | wc -l)" = 4 ] || { echo CONTEO-DISTINTO; exit 1; }
curl -s https://inattytraining.app/ | sha256sum | cut -c1-16
sha256sum $F | cut -c1-16
[ "$(curl -s https://inattytraining.app/ | sha256sum)" = "$(sha256sum < $F)" ] || { echo NO-COINCIDE-CON-LO-VIVO; exit 1; }
cp $F ~/index.bak_antes_wa
sed -i 's/528128730580/528123720970/g' $F
echo "viejos $(grep -o 8128730580 $F | wc -l) nuevos $(grep -o 528123720970 $F | wc -l)"
[ "$(grep -o 528123720970 $F | wc -l)" = 4 ] || { cp ~/index.bak_antes_wa $F; echo REVERTIDO; exit 1; }
cd ~/inatty-web && firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
sha256sum $F
echo LISTO-WA
