#!/bin/bash
# Enciende el acceso automatico al pagar con Stripe. La clave la pega Emmanuel; no se muestra ni se guarda en archivos.
set -e
P=project-2017bc15-88a4-4f3c-a6d
cd ~/inatty-web
python3 ~/fn161.py functions/index.js
echo; echo "Pega la clave de firma de Stripe (empieza con whsec_) y presiona Enter. No se vera al pegarla."; echo
firebase functions:secrets:set STRIPE_WEBHOOK_SECRET --project $P
touch functions/stripe.on
[ -d functions/node_modules/firebase-functions ] || (cd functions && npm install --silent)
firebase deploy --only functions:stripeHook --project $P --force
sleep 8
C=$(curl -s -o /dev/null -w '%{http_code}' -X POST https://us-central1-$P.cloudfunctions.net/stripeHook)
if [ "$C" = 400 ]; then echo; echo "LISTO: los cobros ya estan conectados."; else echo; echo "REVISAR con Claude: respuesta $C"; fi
