set -e
cd ~/inatty-web/functions
sha256sum index.js | cut -c1-12
[ -f ~/fnindex.bak_v1161 ] || cp index.js ~/fnindex.bak_v1161
python3 ~/fn161.py index.js
node --check index.js && echo SINTAXIS OK
[ -d node_modules/firebase-functions ] || npm install --silent
cd ~/inatty-web && firebase deploy --only functions:stripeHook --project project-2017bc15-88a4-4f3c-a6d --non-interactive
