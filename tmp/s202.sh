cd ~/inatty-web || exit 1; P=project-2017bc15-88a4-4f3c-a6d
cp functions/index.js ~/fn.bak_n201
python3 ~/fn202.py functions/index.js && node --check functions/index.js || { cp ~/fn.bak_n201 functions/index.js; echo "FN MAL"; exit 1; }
firebase deploy --only functions:stripeHook,functions:appleSub,functions:appleHook --project $P --force 2>&1 | grep -iE "error|complete|url|created|updated|successful" | cut -c1-160
curl -s -o /dev/null -w "hook %{http_code}\n" -X POST -H 'content-type: application/json' -d '{"signedPayload":"a.b.c"}' https://us-central1-$P.cloudfunctions.net/appleHook
curl -s -X POST -H 'content-type: application/json' -d '{"data":{"jws":"a.b.c"}}' https://us-central1-$P.cloudfunctions.net/appleSub | cut -c1-120; echo
echo "FIN S202"
