"""Genera el LOBO ALFA a partir del lobo normal (mismos 8 fotogramas, otro color): pelaje negro azulado con reflejos plateados
y ojos rojos brillantes. Uso (raiz del proyecto): python3 tools/lobo_alfa.py  -> src/assets/img/lobo_alfa_i0..3.png y _a0..3.png
Los ojos amarillos del lobo se perdieron al reducirlo: se buscan los pixeles mas oscuros cerca de la posicion aproximada del ojo."""
import os
from PIL import Image
import numpy as np
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','assets','img')
# posicion aproximada del ojo (x,y) en el lienzo de cada fotograma
EYE={'i0':(80,31),'i1':(82,30),'a0':(77,54),'a1':(16,16),'a2':(28,22),'a3':(78,36)}
STOPS=[(0,(7,8,26)),(.35,(31,36,66)),(.65,(58,72,125)),(1,(168,188,236))]
def col(t):
    for (t0,c0),(t1,c1) in zip(STOPS,STOPS[1:]):
        if t<=t1:u=(t-t0)/(t1-t0);return tuple(c0[i]+(c1[i]-c0[i])*u for i in range(3))
    return STOPS[-1][1]
for n in ['i0','i1','i2','i3','a0','a1','a2','a3']:
    a=np.array(Image.open(os.path.join(D,'lobo_%s.png'%n)).convert('RGBA'));o=a.copy();al=a[:,:,3]>0
    lum=a[:,:,:3].mean(axis=2)
    for y,x in zip(*np.where(al)):
        t=min(1,max(0,(lum[y,x]-12)/123.0));o[y,x,:3]=[int(round(v)) for v in col(t)]
    k='i1' if n=='i2' else 'i0' if n=='i3' else n
    if k in EYE:   # ojos rojos
        ex,ey=EYE[k]
        cand=[(lum[y,x],x,y) for y in range(ey-3,ey+4) for x in range(ex-4,ex+5) if 0<=y<a.shape[0] and 0<=x<a.shape[1] and al[y,x]]
        cand.sort();dark=[c for c in cand if c[0]<75][:3]
        for i,(l,x,y) in enumerate(dark):o[y,x,:3]=(255,60,30) if i<2 else (255,130,70)
    Image.fromarray(o,'RGBA').save(os.path.join(D,'lobo_alfa_%s.png'%n))
print('listo')
