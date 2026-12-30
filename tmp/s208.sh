cd ~/inatty-web || exit 1; P=project-2017bc15-88a4-4f3c-a6d
cp ~/gpt.js functions/; cp ~/conectar.html public/; node --check functions/gpt.js || { echo "FN MAL"; exit 1; }
firebase deploy --only functions:gpt,functions:gptOff --project $P --force 2>&1 | grep -iE "error|complete|successful" | cut -c1-150
bash ~/h208.sh 2>&1 | grep -iE "PARCHE|MAL|error|Deploy complete"; echo "FIN S208"
