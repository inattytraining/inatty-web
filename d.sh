#!/bin/bash
# Publica la app INATTY (hosting de Firebase) con el paquete de Drive. Uso único 20 dic 2026.
set -e
echo "== INATTY: subiendo v1054 =="
test -d ~/inatty-web/public || { echo "No existe ~/inatty-web/public"; exit 1; }
cd ~/inatty-web/public
curl -sL "https://drive.usercontent.google.com/download?id=1r_3FZDNfiuORMqTwztSoVGP0jkiJDxYX&export=download&confirm=t" -o /tmp/p.tgz
ls -la /tmp/p.tgz
tar xzf /tmp/p.tgz && rm /tmp/p.tgz
echo "ONB1054 en index.html: $(grep -c INATTY_ONB1054 index.html)"
cd ~/inatty-web && firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
echo "== LISTO =="
