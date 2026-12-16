"""Turns the three generated photos into site images.
usage: python tools/build_people.py front.png front_matte.png back.png back_matte.png car.png car_matte.png
(the *_matte files are the output of matte.swift)"""
import sys, os
import numpy as np
from PIL import Image, ImageFilter
OUT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/assets/img/'
def blur(a,r): return np.asarray(Image.fromarray((np.clip(a,0,1)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(r)))/255.
def rgb(p): return np.asarray(Image.open(p).convert('RGB')).astype(float)/255
def alpha(p): return np.asarray(Image.open(p).convert('RGBA'))[...,3]/255.
def key(photo,matte):
    """Matte from Vision, then the flat grey still showing between curls is keyed out and unmixed."""
    c,m=rgb(photo),alpha(matte); bg=np.median(c[:60,:].reshape(-1,3),0)
    d=np.sqrt(((c-bg)**2).sum(-1)); k=np.clip((d-.06)/.22,0,1)
    core=np.clip((blur(m,16)-.86)/.1,0,1)              # well inside the body: always solid
    a=m*(k*(1-core)+core); s=np.clip(a,.15,1)[...,None]
    return np.clip((c-bg*(1-s))/s,0,1),a,m
def rim(a,r,dx):
    p=160; b=blur(np.pad(a,((p,p),(p,p)),mode='constant'),r); b=np.roll(b,dx,1)[p:-p,p:-p]
    return np.clip((1-b)*2,0,1)**1.6*a
def save(c,a,name,w=None):
    i=Image.fromarray((np.dstack([np.clip(c,0,1),np.clip(a,0,1)])*255).astype('uint8')); i=i.crop(i.getchannel('A').point(lambda v:255*(v>8)).getbbox())
    if w: i=i.resize((w,round(i.height*w/i.width)),Image.LANCZOS)
    i.save(OUT+name,quality=90,method=6); print(name,i.size)
f=sys.argv[1:]
c,a,m=key(f[0],f[1]); b=np.pad(m,((0,200),(0,0)),mode='edge')      # no rim along the cropped bottom edge
a1=np.pad(a,((0,200),(0,0)),mode='edge')
save(c*1.04+(rim(b,14,8)*.42*a1)[:a.shape[0],:,None]*[1,.10,.06]+(rim(b,9,-6)*.28*a1)[:a.shape[0],:,None]*[1,.25,.16],a,'front.webp')
c,a,m=key(f[2],f[3]); y=np.linspace(1,.45,a.shape[0])[:,None]
save(c*.55+((rim(m,8,4)*.42+rim(m,4,-2)*.42)*y*a)[...,None]*[1,.24,.13],a,'back.webp')
# Car scene: the cream wall is widened so the text has a clean area to sit on.
c,m=rgb(f[4]),alpha(f[5]); H,W=m.shape; yy,xx=np.mgrid[0:H,0:W]; x,y=xx/W,yy/H
fl=.728                                                    # where wall meets floor
new=.62-(.62-.37)*y/fl
left=np.clip(.5-(x-new)*W/1.5,0,1)[...,None]
wall=(np.clip((fl-y)*H/3,0,1)*(1-np.clip(blur(m,2)*3,0,1)))[...,None]
cream=np.median(c[:int(.6*H),10:60].reshape(-1,3),0); red=np.median(c[10:60,int(.72*W):int(.78*W)].reshape(-1,3),0)
grain=np.random.default_rng(3).normal(0,.006,(H,W,1))
top=((y<.13)&(x<.7))[...,None]                             # old cream showing right of the new line
c=c*(1-wall*left)+(cream+grain)*wall*left
t=wall*(1-left)*top*np.clip((c[...,1:2]-.2)/.1,0,1); c=c*(1-t)+(red+grain)*t
Image.fromarray((np.clip(c,0,1)*255).astype('uint8')).save(OUT+'car.webp',quality=88,method=6)
