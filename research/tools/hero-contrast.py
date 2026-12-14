import sys,glob
from PIL import Image
def lin(c):
    c/=255; return c/12.92 if c<=0.04045 else ((c+0.055)/1.055)**2.4
def L(r,g,b): return 0.2126*lin(r)+0.7152*lin(g)+0.0722*lin(b)
night=(16,18,17)
for alpha in (0.5,0.55,0.6,0.65):
  for name in ('hero-facade-nuit','hero-marmite-feu','hero-salle'):
    worst=99; 
    for f in sorted(glob.glob(sys.argv[1]+'/'+name+'-*.png')):
        im=Image.open(f).convert('RGB'); w,h=im.size
        # text band: middle 30%-75% height
        px=list(im.crop((0,int(h*.3),w,int(h*.75))).getdata())
        lums=sorted(L(*[alpha*n+(1-alpha)*p for n,p in zip(night,q)]) for q in px)
        l95=lums[int(len(lums)*0.95)]
        cr=(1.05)/(l95+0.05)
        worst=min(worst,cr)
    print(f'alpha {alpha} {name}: worst 95th-pct contrast {worst:.2f}')
