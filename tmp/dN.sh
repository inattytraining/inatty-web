set -e
python3 ~/b96s.py
node --check ~/inatty-web/functions/index.js && node --check ~/inatty-web/functions/resumen.js && echo SINTAXIS OK
cd ~/inatty-web && firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d && firebase deploy --only functions:avisoCoach,functions:resumenNoche --project project-2017bc15-88a4-4f3c-a6d
rm -f ~/n96.html ~/p93.py ~/b96s.py ~/fn96.py; echo TODO LISTO
