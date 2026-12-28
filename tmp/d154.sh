set -e
F=~/inatty-web/public/index.html
X=~/inatty-web/public/xv
ls -d $X/b $X/t; du -sh $X
G=https://api.github.com/repos/inattytraining/inatty-web/contents/tmp
mkdir -p ~/x154; cd ~/x154
for i in 00 01 02 03 04 05 06 07 08 09 10; do curl -sfH "Accept: application/vnd.github.raw" -o x$i.tgz "$G/x$i.tgz?ref=main"; done
sha256sum -c ~/x154.sha --quiet
for i in *.tgz; do tar xzf $i -C $X; done
echo B $(ls $X/b | grep -c '^3-') T $(ls $X/t | grep -c '^3-')
rm -rf ~/x154
if ! grep -q "INATTY_N154" $F; then
cp $F ~/index.bak_v1154
python3 - <<'P'
import json,os
F=os.path.expanduser('~/inatty-web/public/index.html'); s=open(F,encoding='utf-8').read(); bad=0
P=json.load(open(os.path.expanduser('~/p.json')))['pairs']; t=s
for i,(o,n,k) in enumerate(P):
    c=t.count(o)
    if c!=k: print('MAL',i,c,k); bad=1
    t=t.replace(o,n)
assert not bad
open(F,'w',encoding='utf-8').write(t); print('PARCHE OK',len(P))
P
fi
cd ~/inatty-web && firebase deploy --only hosting --project project-2017bc15-88a4-4f3c-a6d
