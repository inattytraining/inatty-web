P=project-2017bc15-88a4-4f3c-a6d
cd ~/inatty-web
ls -la functions/stripe.on 2>&1 | cut -c1-120
echo "hook POST: $(curl -s -o /dev/null -w '%{http_code}' -X POST https://us-central1-$P.cloudfunctions.net/stripeHook)"
firebase functions:list --project $P 2>&1 | cut -c1-100
echo "--- clave de firma (solo si existe, sin mostrarla)"
firebase functions:secrets:get STRIPE_WEBHOOK_SECRET --project $P 2>&1 | cut -c1-100
