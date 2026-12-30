cd ~/inatty-web || exit 1; P=project-2017bc15-88a4-4f3c-a6d
cp firestore.rules ~/rules.bak_n200; cp functions/index.js ~/fn.bak_n200
python3 ~/rl201.py || exit 1; cp ~/rt201.mjs rtest/
(cd rtest && npm i --silent) >/dev/null 2>&1
firebase emulators:exec --only firestore --project demo-inatty "cd rtest && node test.mjs && node rt201.mjs" > ~/rt.log 2>&1; tail -4 ~/rt.log | cut -c1-150
if ! grep -q "RT201 11 de 11" ~/rt.log; then cp ~/rules.bak_n200 firestore.rules; echo "REGLAS NO PASARON"; exit 1; fi
python3 ~/fn201.py functions/index.js && node --check functions/index.js || { cp ~/fn.bak_n200 functions/index.js; echo "FN MAL"; exit 1; }
firebase deploy --only firestore:rules --project $P 2>&1 | tail -2
firebase deploy --only functions:stripeHook --project $P --force 2>&1 | tail -3
echo "FIN S201 $(grep -c armaSola firestore.rules) $(grep -c abrirApp functions/index.js)"
