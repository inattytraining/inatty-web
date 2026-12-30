cd ~/inatty-web || exit 1; P=project-2017bc15-88a4-4f3c-a6d; [ -f ~/fn.bak_n208 ] || cp functions/index.js ~/fn.bak_n208
python3 ~/fn209.py functions/index.js && node --check functions/index.js || { cp ~/fn.bak_n208 functions/index.js; echo "FN MAL"; exit 1; }
firebase deploy --only functions:claude --project $P --force 2>&1 | grep -iE "error|complete|successful" | cut -c1-150
bash ~/h209.sh 2>&1 | grep -iE "PARCHE|MAL|error|Deploy complete"; echo "FIN S209"
