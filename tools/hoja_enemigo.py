"""Hojas de animacion de ENEMIGOS (pixel art de IA sobre fondo blanco, 4 dibujos en fila cada hoja).
Uso (desde la raiz; python3 + Pillow + numpy):
  python3 tools/hoja_enemigo.py lobo reposo.jpg ataque.jpg [--alto 82] [--flip-ataque 1] [--atk-escala 1.15] [--colores 32]
Genera src/assets/img/<nombre>_i0..3.png (reposo) y <nombre>_a0..3.png (ataque), todos en un lienzo igual con los pies
abajo (para que no salten) y paleta comun (no parpadean los colores). --alto = alto en pixeles de dibujo del reposo
(cuanto menor, mas gordos se ven los pixeles). Escribe en la salida el ancho/alto del lienzo para sprites.js.
Revisar SIEMPRE el resultado sobre fondo azul y oscuro. Imagen cambiada = nombre nuevo (cache de moviles)."""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from cutlib import *
from PIL import Image
def frames(path,minpx=300):
    rgb=np.array(Image.open(path).convert('RGB'));a=rgb.astype(int);fg=background(rgb)
    edge=fg&~er(fg);fg&=~(edge&(a.min(axis=2)>=170))
    lab,cs=comps(fg);keep=[i+1 for i,p in enumerate(cs) if len(p)>=minpx];out=[]
    for n in keep:
        ys,xs=np.where(lab==n);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
        r=np.dstack([rgb[y0:y1,x0:x1],((lab[y0:y1,x0:x1]==n)*255).astype(np.uint8)]);out.append((x0,clean(r)))
    return [r for _,r in sorted(out,key=lambda t:t[0])]
def main():
    nombre,fi,fa=sys.argv[1:4];opt=dict(zip(sys.argv[4::2],sys.argv[5::2]))
    H=float(opt.get('--alto',82));flip=opt.get('--flip-ataque','0')=='1';nc=int(opt.get('--colores',32))
    I=frames(fi);A=frames(fa)
    if flip:A=[np.ascontiguousarray(r[:,::-1]) for r in A]
    print('reposo',len(I),'ataque',len(A),[r.shape[:2] for r in I],[r.shape[:2] for r in A])
    mh=np.median([r.shape[0] for r in I]);mw=np.median([r.shape[1] for r in I])
    # ataque: se escala para que su ultimo dibujo (de pie) mida como el reposo
    ke=float(opt['--atk-escala']) if '--atk-escala' in opt else (mh/A[-1].shape[0]*mw/A[-1].shape[1])**.5
    print('escala ataque',round(ke,3));s=H/mh
    def red(r,k):
        im=Image.fromarray(r,'RGBA');w=max(1,round(im.width*s*k));h=max(1,round(im.height*s*k));return np.array(im.resize((w,h),Image.BOX))
    R=[red(r,1) for r in I]+[red(r,ke) for r in A]
    for i,r in enumerate(R):r[:,:,3]=np.where(r[:,:,3]>110,255,0)
    def bx(r):
        yy,xx=np.where(r[:,:,3]>0);return np.median(xx[yy>yy.max()-max(3,int(r.shape[0]*.1))])
    B=[bx(r) for r in R];L=int(max(b for b in B))+1;Rr=int(max(r.shape[1]-b for r,b in zip(R,B)))+1
    LW=L+Rr;LH=max(r.shape[0] for r in R)
    cv=[]
    for r,b in zip(R,B):
        c=np.zeros((LH,LW,4),np.uint8);x=int(round(L-b));c[LH-r.shape[0]:,x:x+r.shape[1]]=r;cv.append(c)
    # paleta comun
    big=np.concatenate([c[:,:,:3] for c in cv],axis=0);q=Image.fromarray(big).quantize(nc,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE).convert('RGB')
    q=np.array(q);d=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','assets','img')
    for k,c in enumerate(cv):
        o=np.dstack([q[k*LH:(k+1)*LH],c[:,:,3]]);o[o[:,:,3]==0]=0
        Image.fromarray(o,'RGBA').save(os.path.join(d,'%s_%s%d.png'%(nombre,'i' if k<len(I) else 'a',k if k<len(I) else k-len(I))))
    print('lienzo',LW,LH)
main()
