"""Regenerates assets/img and assets/work.
usage: python tools/build_assets.py <cutout.png>   (cutout = output of matte.swift)"""
import sys, os
import numpy as np
from PIL import Image, ImageFilter, ImageDraw
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT=ROOT+'/assets/'
H=os.path.expanduser('~')
im=Image.open(sys.argv[1]).convert('RGBA'); w,h=im.size; im=im.crop((4,90,w-4,h-4)); w,h=im.size
a=np.asarray(im).astype(float)/255; rgb,al=a[...,:3],a[...,3]
A=Image.fromarray((al*255).astype('uint8'))
A=A.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8)); al=np.asarray(A)/255.
pad=120; big=Image.new('L',(w+2*pad,h+2*pad)); big.paste(A,(pad,pad))
# extend the body past the crop so the picture edge never gets a rim
arr=np.asarray(big).copy(); arr[:,:pad]=arr[:,pad:pad+1]; arr[:,-pad:]=arr[:,-pad-1:-pad]; arr[-pad:]=arr[-pad-1:-pad]; big=Image.fromarray(arr)
def rim(r,dx):
    b=np.asarray(big.filter(ImageFilter.GaussianBlur(r)))/255.
    b=np.roll(b,dx,1)[pad:-pad,pad:-pad]
    return np.clip((1-b)*2,0,1)**1.6*al
yy,xx=np.mgrid[0:h,0:w]; y=yy/h; x=xx/w
fade=np.clip((1-y)/.22,0,1)**.8                      # dissolves into the dark at the bottom
side=np.clip(np.minimum(x,1-x)/.09,0,1); side=np.where(y>.5,side,1)
lum=(rgb@[.3,.59,.11])[...,None]
def save(c,al2,name):
    o=np.dstack([np.clip(c,0,1),np.clip(al2,0,1)]); Image.fromarray((o*255).astype('uint8')).save(OUT+'img/'+name,quality=90,method=6)
g=lum*.35+rgb*.65; g=np.clip(g,0,1)**1.25*1.02
g*= (1-.45*np.clip((y-.5)/.5,0,1))[...,None]
g=g*np.array([1.04,.97,.93])
g+=rim(16,10)[...,None]*np.array([1,.10,.06])*.95+rim(10,-8)[...,None]*np.array([1,.25,.16])*.7
save(g,al*fade*side,'portrait.webp'); save(g,al,'portrait-full.webp')
sh=(.25+.75*np.clip((.75-y)/.6,0,1))[...,None]          # back-lit: strongest at the crown
s=(rim(22,14)*.55+rim(7,-4)*.6)[...,None]*np.array([1,.30,.16])*sh+.012
save(s,al*np.clip((1-y)/.1,0,1)*side,'silhouette.webp')
# distressed ink
rng=np.random.default_rng(7); W,Hh=1800,620
def noise(n): return np.asarray(Image.fromarray((rng.random((n,n*3))*255).astype('uint8')).resize((W,Hh),Image.BICUBIC))/255.
f=sum(noise(n)*k for n,k in((4,.4),(11,.3),(34,.2),(120,.1)))
f=(f-f.min())/(f.max()-f.min())
sc=Image.new('L',(W,Hh)); d=ImageDraw.Draw(sc)
for _ in range(420):
    px,py=rng.random()*W,rng.random()*Hh; L=rng.exponential(60)+8; t=rng.normal(-.65,.5)
    d.line((px,py,px+L*np.cos(t),py+L*np.sin(t)),fill=int(rng.integers(50,230)),width=int(rng.choice([1,1,1,2,3])))
sc=np.asarray(sc.filter(ImageFilter.GaussianBlur(.5)))/255.*np.clip(f*2-.5,0,1)
speck=(noise(300)>.86)*np.clip(f*2.4-1.1,0,1)
wear=np.clip(sc*.8+speck*.55,0,1)
base=np.array([224,20,22])/255.*(0.62+.55*f)[...,None]
save_=(np.clip(base*(1-wear[...,None]*.85),0,1)*255).astype('uint8'); Image.fromarray(save_).save(OUT+'img/ink-red.webp',quality=80)
yv=np.linspace(0,1,Hh)[:,None,None]
top=np.array([255,238,230])/255.; bot=np.array([150,8,10])/255.; k=np.clip((yv-.25)/.7,0,1)**1.1
pale=(top*(1-k)+bot*k)*(0.8+.3*f)[...,None]*(1-wear[...,None]*.5)
Image.fromarray((np.clip(pale,0,1)*255).astype('uint8')).save(OUT+'img/ink-pale.webp',quality=80)
# project screens, 16:10
sw=H+'/ai poster and carousel/linkedin-software/screens/'; dz=H+'/data24zone/public/images/'
for n,p in dict(flowsy=dz+'products/flowsy.jpg',crm=dz+'products/data24crm.jpg',purestream=dz+'work/purestream.jpg',digigron=dz+'work/digigron.jpg',dumbbells=dz+'work/dynamic-dumbbells.jpg',feelndshare=dz+'work/feelndshare.jpg',bakery=sw+'mds1.png',gym=sw+'gym1.png',menswear=sw+'drip1.png',erp=sw+'erp1.png').items():
    i=Image.open(p).convert('RGB'); a0,b0=i.size; nh=min(b0,int(a0*.625)); nw=min(a0,int(nh*1.6))
    if 'products/' in p:                        # wide artwork: pad, never crop the sides
        c=Image.new('RGB',(a0,int(a0*.625)),'white'); c.paste(i.crop((0,0,a0,min(b0,c.height))),(0,max(0,(c.height-b0)//2))); i=c; a0,b0=i.size; nw,nh=a0,b0
    i.crop(((a0-nw)//2,0,(a0-nw)//2+nw,nh)).resize((1200,750),Image.LANCZOS).save(OUT+f'work/{n}.webp',quality=82)
