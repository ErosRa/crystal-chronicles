"""Hojas de animacion de ENEMIGOS (pixel art de IA sobre fondo blanco, 4 dibujos en fila cada hoja).
Uso (desde la raiz; python3 + Pillow + numpy):
  python3 tools/hoja_enemigo.py lobo reposo.jpg ataque.jpg [--alto 82] [--flip-ataque 1] [--atk-escala 1.15] [--colores 32] [--ancla ojo|trasera] [--ojos 1] [--atk-de-reposo K=J] [--unir 1] [--huecos 1] [--cuerpo-reposo 1|2]
Genera src/assets/img/<nombre>_i0..3.png (reposo) y <nombre>_a0..3.png (ataque), todos en un lienzo igual con los pies
abajo (para que no salten) y paleta comun (no parpadean los colores). --alto = alto en pixeles de dibujo del reposo
(cuanto menor, mas gordos se ven los pixeles). Escribe en la salida el ancho/alto del lienzo para sprites.js.
--ancla ojo = para voladores (alinea por el ojo rojo, no por los pies); --ojos 1 = repinta los ojos rojos tras reducir (se apagan); --atk-de-reposo K=J = sustituye el dibujo K del ataque por el J del reposo.
--ancla trasera = alinea por las patas traseras (animal que se alza); --unir 1 = pega los trozos pequenos (lineas de velocidad) al dibujo mas cercano; --huecos 1 = borra el blanco encerrado (hueco entre ala y cola).
--cuerpo-reposo 1 = alinea el reposo por el centro del cuerpo y no por los pies (si el cuerpo se balancea de lado a lado entre dibujos); 2 = también los de ataque.
Revisar SIEMPRE el resultado sobre fondo azul y oscuro. Imagen cambiada = nombre nuevo (cache de moviles)."""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from cutlib import *
from PIL import Image
def frames_alfa(im):
    """PNG con transparencia real: se separan los dibujos por columnas (huecos > 40 px) y se conserva el polvo semitransparente."""
    a=np.array(im.convert('RGBA'));al=a[:,:,3];a[al<16]=0;al=a[:,:,3]
    xs=np.where((al>=100).any(axis=0))[0];bands=[];st=pv=xs[0]
    for x in xs[1:]:
        if x-pv>40:bands.append([st,pv]);st=x
        pv=x
    bands.append([st,pv]);out=[]
    for i,(x0,x1) in enumerate(bands):
        lo=(bands[i-1][1]+x0)//2 if i else 0;hi=(x1+bands[i+1][0])//2 if i<len(bands)-1 else a.shape[1]
        sub=a[:,lo:hi];ys,xx=np.where(sub[:,:,3]>0)
        out.append(np.ascontiguousarray(sub[ys.min():ys.max()+1,xx.min():xx.max()+1]))
    return out
def frames(path,minpx=300):
    im0=Image.open(path)
    if im0.mode=='RGBA' and (np.array(im0)[:,:,3]==0).mean()>.2:return frames_alfa(im0)
    rgb=np.array(Image.open(path).convert('RGB'));a=rgb.astype(int);fg=background(rgb)
    edge=fg&~er(fg);fg&=~(edge&(a.min(axis=2)>=170))
    lab,cs=comps(fg);keep=[i+1 for i,p in enumerate(cs) if len(p)>=minpx];out=[]
    if UNIR:   # --unir 1: los trozos pequenos (lineas de velocidad, chispas) se pegan al dibujo grande mas cercano en vez de contar como dibujos
        keep=[i+1 for i,p in enumerate(cs) if len(p)>=UNIR_MIN];bb={}
        for n in keep:
            q=np.array(cs[n-1]);bb[n]=(q[:,0].min(),q[:,0].max(),q[:,1].min(),q[:,1].max())
        for i,p in enumerate(cs):
            if i+1 in keep or len(p)<20:continue
            q=np.array(p);cy,cx=q[:,0].mean(),q[:,1].mean()
            dist=lambda b:np.hypot(max(b[0]-cy,0,cy-b[1]),max(b[2]-cx,0,cx-b[3]))
            n=min(keep,key=lambda n:dist(bb[n]))
            if dist(bb[n])<150:lab[q[:,0],q[:,1]]=n
    for n in keep:
        ys,xs=np.where(lab==n);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
        r=np.dstack([rgb[y0:y1,x0:x1],((lab[y0:y1,x0:x1]==n)*255).astype(np.uint8)]);r=clean(r)
        if HUECOS:   # --huecos 1: el blanco ENCERRADO (hueco entre ala y cola) no lo quita el relleno desde fuera: se borra aqui
            w=(r[:,:,:3].min(axis=2)>=185)&(r[:,:,3]>0);l2,c2=comps(w)
            hole=np.zeros(w.shape,bool)
            for pl in c2:
                if len(pl)>=60:
                    for yy,xx in pl:hole[yy,xx]=True
            ring=~er(~hole)&~hole&(r[:,:,:3].min(axis=2)>=130)&(r[:,:,3]>0)   # borde grisaceo del hueco (pegado a el y claro)
            ring2=~er(~(hole|ring))&~(hole|ring)&(r[:,:,:3].min(axis=2)>=150)&(r[:,:,3]>0)
            r[hole|ring|ring2,3]=0
        out.append((x0,r))
    return [r for _,r in sorted(out,key=lambda t:t[0])]
UNIR=HUECOS=False;UNIR_MIN=2500
def main():
    global UNIR,HUECOS
    nombre,fi,fa=sys.argv[1:4];opt=dict(zip(sys.argv[4::2],sys.argv[5::2]))
    H=float(opt.get('--alto',82));flip=opt.get('--flip-ataque','0')=='1';nc=int(opt.get('--colores',32))
    UNIR=opt.get('--unir','0')=='1';HUECOS=opt.get('--huecos','0')=='1'
    I=frames(fi);A=frames(fa)
    if flip:A=[np.ascontiguousarray(r[:,::-1]) for r in A]
    print('reposo',len(I),'ataque',len(A),[r.shape[:2] for r in I],[r.shape[:2] for r in A])
    mh=np.median([r.shape[0] for r in I]);mw=np.median([r.shape[1] for r in I])
    # ataque: se escala para que su ultimo dibujo (de pie) mida como el reposo
    ke=float(opt['--atk-escala']) if '--atk-escala' in opt else (mh/A[-1].shape[0]*mw/A[-1].shape[1])**.5
    print('escala ataque',round(ke,3));s=H/mh
    def red(r,k):
        im=Image.fromarray(r,'RGBA');w=max(1,round(im.width*s*k));h=max(1,round(im.height*s*k));return np.array(im.resize((w,h),Image.BOX))
    sus={}   # --atk-de-reposo K=J: el dibujo K del ataque se sustituye por el J del reposo (p.ej. si el de ataque salio cortado); va a la escala del reposo
    if '--atk-de-reposo' in opt:
        k_,j_=opt['--atk-de-reposo'].split('=');sus[int(k_)]=int(j_)
    R=[red(r,1) for r in I]+[red(I[sus[i]],1) if i in sus else red(r,ke) for i,r in enumerate(A)]
    def redm(r,k):   # ojos rojos: al reducir se apagan (se mezclan con el pelo); se guarda su mascara para repintarlos al final
        m=((r[:,:,3]>0)&(r[:,:,0]>110)&(r[:,:,0]-r[:,:,1]>60)&(r[:,:,0]-r[:,:,2]>50))
        lab,cs=comps(m)   # ojos = la mancha roja mas grande + las que estan a su misma altura (las venas rojizas de las alas, no)
        big=max(cs,key=len);cy=np.mean([a for a,b in big]);o=np.zeros(m.shape,np.uint8)
        for pl in cs:
            if abs(np.mean([a for a,b in pl])-cy)<=10:
                for a,b in pl:o[a,b]=255
        im=Image.fromarray(o,'L');return np.array(im.resize((max(1,round(im.width*s*k)),max(1,round(im.height*s*k))),Image.BOX))>=40
    M=[redm(r,1) for r in I]+[redm(I[sus[i]],1) if i in sus else redm(r,ke) for i,r in enumerate(A)] if opt.get('--ojos','0')=='1' else None
    suave=opt.get('--suave','0')=='1'   # 1 = conserva el polvo/bordes semitransparentes (PNG con alfa)
    for i,r in enumerate(R):r[:,:,3]=np.where(r[:,:,3]>=170,255,np.where(r[:,:,3]>=40,r[:,:,3],0)) if suave else np.where(r[:,:,3]>110,255,0)
    def bx(r):
        yy,xx=np.where(r[:,:,3]>=230);return np.median(xx[yy>yy.max()-max(3,int(r.shape[0]*.1))])
    def fy(r):
        yy,xx=np.where(r[:,:,3]>=230);return int(yy.max())   # fila de las pezuñas (el polvo puede asomar por debajo)
    def ojo(r):   # voladores (murcielago): se alinea por el centro de los ojos rojos, no por los pies (las alas suben y bajan)
        yy,xx=np.where(r)
        if not len(xx):raise SystemExit('no encuentro el ojo rojo en un dibujo')
        return int(round(xx.mean())),int(round(yy.mean()))
    if opt.get('--ancla','pies')=='ojo':
        E=[ojo(m) for m in M];B=[e[0] for e in E];F=[e[1] for e in E];print('ojos',E)
    elif opt.get('--ancla','pies')=='trasera':   # cuadrupedos que miran a la izquierda y se alzan sobre las patas traseras (oso): se alinea por el borde DERECHO de lo que toca el suelo (las patas traseras), que no se mueven
        def trasera(r):
            yy,xx=np.where(r[:,:,3]>=230);return int(xx[yy>yy.max()-max(3,int(r.shape[0]*.08))].max())
        B=[trasera(r) for r in R];F=[fy(r) for r in R]
    else:
        B=[bx(r) for r in R];F=[fy(r) for r in R]
    if opt.get('--cuerpo-reposo','0') in('1','2'):   # el reposo se alinea por el CENTRO DEL CUERPO (no por los pies): si la IA dibujo el cuerpo desplazado de un dibujo a otro, el bicho se balanceaba de lado a lado
        def cuerpo(r):
            yy,xx=np.where(r[:,:,3]>0);y0,y1=yy.min(),yy.max();bnd=(yy>y0+(y1-y0)*.45)&(yy<y0+(y1-y0)*.8);return xx[bnd].mean()
        nk=len(R) if opt['--cuerpo-reposo']=='2' else len(I)   # '2' = TAMBIEN los dibujos de ataque (si no, al volver al reposo el cuerpo da un salto)
        cb=[cuerpo(R[k]) for k in range(nk)];print('centro del cuerpo',[round(c,1) for c in cb])
        for k in range(1,nk):B[k]=int(round(B[0]+cb[k]-cb[0]))   # el cuerpo de cada dibujo cae en el mismo sitio que el del primero
    L=int(max(b for b in B))+1;Rr=int(max(r.shape[1]-b for r,b in zip(R,B)))+1
    Up=max(F)+1;Dn=max(r.shape[0]-f-1 for r,f in zip(R,F))
    LW=L+Rr;LH=Up+Dn
    cv=[]
    for r,b,f in zip(R,B,F):
        c=np.zeros((LH,LW,4),np.uint8);x=int(round(L-b));y=Up-(f+1);c[y:y+r.shape[0],x:x+r.shape[1]]=r;cv.append(c)
    # paleta comun
    big=np.concatenate([c[:,:,:3] for c in cv],axis=0);q=Image.fromarray(big).quantize(nc,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE).convert('RGB')
    q=np.array(q);d=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','assets','img')
    for k,c in enumerate(cv):
        o=np.dstack([q[k*LH:(k+1)*LH],c[:,:,3]]);o[o[:,:,3]==0]=0
        if M is not None:
            mm=np.zeros((LH,LW),bool);x=int(round(L-B[k]));y=Up-(F[k]+1);mm[y:y+M[k].shape[0],x:x+M[k].shape[1]]=M[k];o[mm]=(235,40,40,255)
        Image.fromarray(o,'RGBA').save(os.path.join(d,'%s_%s%d.png'%(nombre,'i' if k<len(I) else 'a',k if k<len(I) else k-len(I))))
    print('lienzo',LW,LH)
main()
