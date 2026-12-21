#!/bin/bash
set -e
echo "== INATTY: subiendo v1055 =="
cd ~/inatty-web/public
curl -sL "https://drive.usercontent.google.com/download?id=1JD9WeYDeVk8HV1Pc8E66fLHTzDZorWpC&export=download&confirm=t" -o /tmp/p.tgz
ls -la /tmp/p.tgz
tar xzf /tmp/p.tgz && rm /tmp/p.tgz
echo "FUENTES en index.html: $(grep -c INATTY_FUENTES index.html)"
cd ~/inatty-web && firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
echo "== LISTO =="
