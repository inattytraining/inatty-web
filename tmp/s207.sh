cd ~/inatty-web || exit 1; P=project-2017bc15-88a4-4f3c-a6d; [ -f ~/fn.bak_n206 ] || cp functions/index.js ~/fn.bak_n206; [ -f ~/firebase.json.bak_n206 ] || cp firebase.json ~/firebase.json.bak_n206
cp ~/gpt.js ~/gpt.json functions/; cp ~/conectar.html public/
python3 ~/fn207.py functions/index.js firebase.json && node --check functions/index.js && node --check functions/gpt.js || { cp ~/fn.bak_n206 functions/index.js; cp ~/firebase.json.bak_n206 firebase.json; echo "FN MAL"; exit 1; }
firebase deploy --only functions:gpt,functions:gptOff --project $P --force 2>&1 | grep -iE "error|complete|successful" | cut -c1-150
bash ~/h207.sh 2>&1 | grep -iE "PARCHE|MAL|error|Deploy complete"
for u in .well-known/oauth-protected-resource .well-known/oauth-authorization-server; do curl -s https://inattytraining.app/$u | cut -c1-110; echo; done
curl -s -i -X POST -H 'content-type: application/json' -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' https://inattytraining.app/mcp | grep -iE "^HTTP|www-auth" | cut -c1-140
for u in "oauth/authorize?redirect_uri=https://evil.com" conectar.html ""; do curl -s -o /dev/null -w "%{http_code} $u\n" "https://inattytraining.app/$u"; done; echo "FIN S207"
