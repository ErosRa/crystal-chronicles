"""Genera el MURCIELAGO ALFA a partir del murcielago normal (mismos 8 fotogramas, otro color): cuerpo y alas carmesi/granate
muy oscuros con reflejos rosados, y los ojos (que en el normal son rojos) pasan a AMARILLO brillante para que destaquen.
Misma receta que tools/lobo_alfa.py y tools/jabali_alfa.py.
Uso (raiz del proyecto): python3 tools/murcielago_alfa.py  -> src/assets/img/murcielago_alfa_i0..3.png y _a0..3.png"""
import os
from PIL import Image
import numpy as np
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','assets','img')
STOPS=[(0,(6,2,10)),(.3,(46,6,24)),(.6,(112,14,40)),(.85,(192,56,70)),(1,(244,206,196))]
def col(t):
    for (t0,c0),(t1,c1) in zip(STOPS,STOPS[1:]):
        if t<=t1:u=(t-t0)/(t1-t0);return tuple(c0[i]+(c1[i]-c0[i])*u for i in range(3))
    return STOPS[-1][1]
for n in ['i0','i1','i2','i3','a0','a1','a2','a3']:
    a=np.array(Image.open(os.path.join(D,'murcielago_%s.png'%n)).convert('RGBA'));o=a.copy()
    lum=a[:,:,:3].mean(axis=2)
    for y,x in zip(*np.where(a[:,:,3]>0)):
        r,g,b=[int(v) for v in a[y,x,:3]]
        if r>150 and g<110 and r>g*2:o[y,x,:3]=(255,min(255,150+r//3),50);continue  # ojos rojos -> amarillo
        t=min(1,max(0,(lum[y,x]-8)/110.0));o[y,x,:3]=[int(round(v)) for v in col(t)]
    Image.fromarray(o,'RGBA').save(os.path.join(D,'murcielago_alfa_%s.png'%n))
print('listo')
