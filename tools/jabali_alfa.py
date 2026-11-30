"""Genera el JABALI ALFA a partir del jabali normal (mismos 8 fotogramas, otro color): piel casi negra con tono rojizo,
reflejos rojo oscuro, colmillos marfil y ojos rojos brillantes. Misma receta que tools/lobo_alfa.py.
Uso (raiz del proyecto): python3 tools/jabali_alfa.py  -> src/assets/img/jabali_alfa_i0..3.png y _a0..3.png
Los ojos se buscan (los 3 pixeles mas oscuros que no son contorno) en una ventana alrededor de la posicion aproximada del ojo."""
import os
from PIL import Image
import numpy as np
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','assets','img')
EYE={'i0':(27,24),'i1':(28,30),'i2':(27,24),'i3':(28,34),'a0':(29,29),'a1':(41,37),'a2':(30,37),'a3':(32,35)}
STOPS=[(0,(8,4,10)),(.35,(40,14,22)),(.65,(96,36,40)),(.85,(148,82,74)),(1,(238,224,192))]
def col(t):
    for (t0,c0),(t1,c1) in zip(STOPS,STOPS[1:]):
        if t<=t1:u=(t-t0)/(t1-t0);return tuple(c0[i]+(c1[i]-c0[i])*u for i in range(3))
    return STOPS[-1][1]
for n in EYE:
    a=np.array(Image.open(os.path.join(D,'jabali_%s.png'%n)).convert('RGBA'));o=a.copy();al=a[:,:,3]>0
    lum=a[:,:,:3].mean(axis=2)
    for y,x in zip(*np.where(al)):
        t=min(1,max(0,(lum[y,x]-12)/150.0));o[y,x,:3]=[int(round(v)) for v in col(t)]
    ex,ey=EYE[n]
    cand=[]
    for y in range(ey-3,ey+4):
        for x in range(ex-3,ex+4):
            if 0<=y<a.shape[0] and 0<=x<a.shape[1] and al[y,x] and al[y-1:y+2,x-1:x+2].all():cand.append((lum[y,x],x,y))
    cand.sort()
    for i,(l,x,y) in enumerate(cand[:3]):o[y,x,:3]=(255,50,30) if i<2 else (255,120,70)
    Image.fromarray(o,'RGBA').save(os.path.join(D,'jabali_alfa_%s.png'%n))
print('listo')
