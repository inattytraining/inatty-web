cd ~/inatty-web || exit 1; P=project-2017bc15-88a4-4f3c-a6d; cp functions/index.js ~/fn.bak_n202
python3 ~/fn204.py functions/index.js && node --check functions/index.js || { cp ~/fn.bak_n202 functions/index.js; echo "FN MAL"; exit 1; }
firebase deploy --only functions:prueba14 --project $P --force 2>&1 | grep -iE "error|complete|successful" | cut -c1-150
curl -s -X POST -H 'content-type: application/json' -d '{"data":{}}' https://us-central1-$P.cloudfunctions.net/prueba14 | cut -c1-120; echo; echo "FIN S204"
