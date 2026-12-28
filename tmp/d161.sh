set -e
cd ~/inatty-web/functions
[ -f ~/fnindex.bak_v1161 ] || cp index.js ~/fnindex.bak_v1161
python3 ~/fn161.py index.js
node --check index.js && echo SINTAXIS OK
grep -c N161 index.js; sha256sum index.js | cut -c1-12
bash -n ~/cobros.sh && echo COBROS OK
