"""Uso (desde la raiz del proyecto; necesita python3 + Pillow + numpy):
  python3 tools/recortar.py una   entrada.jpg  salida.png            # un personaje
  python3 tools/recortar.py hoja  entrada.jpg  carpeta/prefijo       # varios en fila (o en filas): carpeta/prefijo_00.png ...
Opciones de hoja: --alto 338 (alto final del personaje) --lienzo 378x380 --ref ruta.png (imagen de referencia para alinear los pies).
Cada fotograma sale en un lienzo igual, con los pies abajo, para que no salte al animar.
Revisar SIEMPRE el resultado sobre fondo azul y sobre fondo oscuro (el blanco se ve mas en oscuro)."""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from cutlib import *
from PIL import Image
def cut(rgb,minpx=300):
    a=rgb.astype(int);fg=background(rgb)
    edge=fg&~er(fg);fg&=~(edge&(a.min(axis=2)>=170))   # quita 1px de borde muy claro
    lab,cs=comps(fg);keep=[i+1 for i,p in enumerate(cs) if len(p)>=minpx]
    return lab,keep
def main():
    modo,ent,sal=sys.argv[1:4];opt=dict(zip(sys.argv[4::2],sys.argv[5::2]))
    rgb=np.array(Image.open(ent).convert('RGB'));lab,keep=cut(rgb)
    items=[]
    for n in keep:
        ys,xs=np.where(lab==n);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
        r=np.dstack([rgb[y0:y1,x0:x1],((lab[y0:y1,x0:x1]==n)*255).astype(np.uint8)])
        items.append((y0,x0,clean(r)))
    if modo=='una':
        Image.fromarray(max(items,key=lambda t:t[2].shape[0]*t[2].shape[1])[2],'RGBA').save(sal);return
    # hoja: ordenar por filas (arriba->abajo) y dentro de cada fila de izquierda a derecha
    H=rgb.shape[0];hs=[t[2].shape[0] for t in items];rows=[]
    for t in sorted(items,key=lambda t:t[0]+t[2].shape[0]/2):
        c=t[0]+t[2].shape[0]/2
        if rows and abs(rows[-1][0]-c)<max(hs)*.5:rows[-1][1].append(t)
        else:rows.append([c,[t]])
    TH=int(opt.get('--alto',338));LW,LH=map(int,opt.get('--lienzo','378x380').split('x'))
    ref=Image.open(opt['--ref']) if '--ref' in opt else None
    refx=LW/2
    if ref is not None:
        al=np.array(ref.convert('RGBA'))[:,:,3];yy,xx=np.where(al>0);refx=np.median(xx[yy>yy.max()-40])
    k=0
    for _,row in rows:
        row.sort(key=lambda t:t[1]);sc=TH/np.median([t[2].shape[0] for t in row])   # cada fila a su escala
        for y0,x0,r in row:
            yy,xx=np.where(r[:,:,3]>0);bx=np.median(xx[yy>yy.max()-int(40/sc)])
            fr=Image.fromarray(r,'RGBA');fr=fr.resize((round(fr.width*sc),round(fr.height*sc)),Image.LANCZOS)
            c=Image.new('RGBA',(LW,LH),(0,0,0,0));c.alpha_composite(fr,(round(refx-bx*sc),LH-fr.height))
            c.save('%s_%02d.png'%(sal,k));k+=1
    print(k,'fotogramas')
main()
