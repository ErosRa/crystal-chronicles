"""Compone UNA hoja de animacion (fondo blanco, dibujos separados) a partir de dibujos sueltos de varias hojas de IA.
Sirve cuando la IA reparte la animacion en varias hojas, o cuando hay que reordenar/girar/escalar dibujos antes de pasarlos
a tools/hoja_enemigo.py (que luego recibe esta hoja como 'ataque' con --atk-escala 1).
Uso (desde la raiz; python3 + Pillow + numpy):
  python3 tools/componer_hoja.py salida.png "hoja1.jpg@c0" "hoja1.jpg@c2*0.9" "hoja2.jpg@0-580~" ...
Cada pieza = archivo@seleccion[*escala][~]:
  c<k>    = la k-esima pieza grande de la hoja (ordenadas de izquierda a derecha, empezando en c0)
  x0-x1   = todo lo que haya entre esas columnas (recoge tambien las lineas de velocidad y los trozos sueltos)
  *N      = escala (para igualar hojas de distinto tamano); ~ al final = girar horizontalmente.
El orden de los argumentos es el orden de la hoja. Escribe el tamano de cada pieza."""
import sys,os,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from cutlib import *
from PIL import Image
def pieza(path,sel):
    rgb=np.array(Image.open(path).convert('RGB'));a=rgb.astype(int);fg=background(rgb)
    edge=fg&~er(fg);fg&=~(edge&(a.min(axis=2)>=170))
    m=re.match(r'c(\d+)$',sel)
    if m:
        lab,cs=comps(fg);big=sorted([p for p in cs if len(p)>=300],key=lambda p:min(b for _,b in p));M=np.zeros(fg.shape,bool)
        for y,x in big[int(m.group(1))]:M[y,x]=True
    else:
        x0,x1=map(int,sel.split('-'));M=np.zeros(fg.shape,bool);M[:,x0:x1]=fg[:,x0:x1]
    ys,xs=np.where(M);y0,y1,xa,xb=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    r=np.full((y1-y0,xb-xa,3),255,np.uint8);mm=M[y0:y1,xa:xb];r[mm]=rgb[y0:y1,xa:xb][mm];return r
def main():
    out=sys.argv[1];P=[]
    for s in sys.argv[2:]:
        flip=s.endswith('~');s=s.rstrip('~');esc=1.0
        if '*' in s:s,e=s.rsplit('*',1);esc=float(e)
        f,sel=s.rsplit('@',1);r=pieza(f,sel)
        if flip:r=r[:,::-1]
        if esc!=1.0:
            im=Image.fromarray(np.ascontiguousarray(r));r=np.array(im.resize((round(im.width*esc),round(im.height*esc)),Image.LANCZOS))
        P.append(np.ascontiguousarray(r));print(s,r.shape[:2])
    gap=80;W=sum(p.shape[1] for p in P)+gap*(len(P)+1);H=max(p.shape[0] for p in P)+120
    sh=np.full((H,W,3),255,np.uint8);x=gap
    for p in P:sh[H-60-p.shape[0]:H-60,x:x+p.shape[1]]=p;x+=p.shape[1]+gap
    Image.fromarray(sh).save(out);print('hoja',W,H)
main()
