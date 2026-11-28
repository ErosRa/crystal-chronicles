"""Recorte de personajes con fondo blanco (pixel art generado por IA, en JPG).
Usado para Valerius. Ver CLAUDE.md, apartado "Recortar personajes".
Pasos: background() -> comps() (quedarse con lo grande) -> clean() (pelo, borde, motas)."""
import numpy as np
from collections import deque
N8=[(dy,dx) for dy in(-1,0,1) for dx in(-1,0,1) if dy or dx]
def er(m):
    p=np.pad(m,1);return m&p[:-2,1:-1]&p[2:,1:-1]&p[1:-1,:-2]&p[1:-1,2:]
def dil(m):
    p=np.pad(m,1);return m|p[:-2,1:-1]|p[2:,1:-1]|p[1:-1,:-2]|p[1:-1,2:]
def comps(m,conn8=True):
    H,W=m.shape;lab=np.zeros((H,W),int);out=[]
    nb=N8 if conn8 else [(1,0),(-1,0),(0,1),(0,-1)]
    for sy in range(H):
        for sx in range(W):
            if m[sy,sx] and lab[sy,sx]==0:
                n=len(out)+1;lab[sy,sx]=n;q=deque([(sy,sx)]);pts=[]
                while q:
                    y,x=q.popleft();pts.append((y,x))
                    for dy,dx in nb:
                        ny,nx=y+dy,x+dx
                        if 0<=ny<H and 0<=nx<W and m[ny,nx] and lab[ny,nx]==0:lab[ny,nx]=n;q.append((ny,nx))
                out.append(pts)
    return lab,out
def background(rgb,thr=225):
    a=rgb.astype(int);H,W,_=a.shape;cand=a.min(axis=2)>=thr
    bg=np.zeros((H,W),bool);dq=deque()
    for x in range(W):
        for y in(0,H-1):
            if cand[y,x] and not bg[y,x]:bg[y,x]=True;dq.append((y,x))
    for y in range(H):
        for x in(0,W-1):
            if cand[y,x] and not bg[y,x]:bg[y,x]=True;dq.append((y,x))
    while dq:
        y,x=dq.popleft()
        for dy,dx in((1,0),(-1,0),(0,1),(0,-1)):
            ny,nx=y+dy,x+dx
            if 0<=ny<H and 0<=nx<W and cand[ny,nx] and not bg[ny,nx]:bg[ny,nx]=True;dq.append((ny,nx))
    return ~bg
def clean(rgba):
    """rgba: recorte de un personaje (alpha 0/255). Devuelve rgba limpio."""
    a=rgba.copy();rgb=a[:,:,:3].astype(int);al=a[:,:,3]>0;H,W=al.shape
    lum=rgb.mean(axis=2);mn=rgb.min(axis=2)
    # 1) puntos blancos del pelo/cabeza (zona alta, sin la hombrera izquierda) -> color del pelo vecino
    zone=np.zeros((H,W),bool);zone[:int(H*.42)]=True
    zone[int(H*.14):,:int(W*.30)]=False
    flag=al&zone&(mn>=238);flag=dil(flag)&al&zone&(mn>=215)
    # motitas claras aisladas: mucho mas claras que el pelo de alrededor
    br=al&zone&(mn>=222);lb,cb=comps(br)
    for pts in cb:
        if len(pts)<=14:
            ys_=[q[0] for q in pts];xs_=[q[1] for q in pts]
            ys=slice(max(0,min(ys_)-4),max(ys_)+5);xs=slice(max(0,min(xs_)-4),max(xs_)+5)
            ring_=al[ys,xs]&~br[ys,xs]
            if ring_.sum()>=6 and np.median(lum[ys,xs][ring_])<np.mean([lum[q] for q in pts])-30:
                for q in pts:flag[q]=True
    flag=dil(flag)&al&zone&(mn>=200)
    todo=flag.copy();guard=0
    while todo.any() and guard<8:
        guard+=1;new=a.copy();done=np.zeros_like(todo)
        for y,x in zip(*np.where(todo)):
            ys=slice(max(0,y-2),y+3);xs=slice(max(0,x-2),x+3)
            ok=al[ys,xs]&~todo[ys,xs]
            if ok.sum()>=3:
                new[y,x,:3]=np.median(a[ys,xs,:3][ok],axis=0);done[y,x]=True
        a=new;todo&=~done
    # 2) borde claro: pintarlo con el color de la zona de dentro
    d=np.zeros((H,W),int);cur=al.copy()
    for k in(1,2,3):
        nxt=er(cur);d[cur&~nxt]=k;cur=nxt
    d[cur]=9
    rgb=a[:,:,:3].astype(int);lum=rgb.mean(axis=2);mn=rgb.min(axis=2)
    interior=al&(d>=3)
    ring=al&(d<=2)
    sat=rgb.max(axis=2)-mn
    for y,x in zip(*np.where(ring&((mn>=130)|((sat<45)&(lum>45))))):
        ys=slice(max(0,y-4),y+5);xs=slice(max(0,x-4),x+5)
        ok=interior[ys,xs]
        if ok.sum()>=4:
            med=np.median(rgb[ys,xs][ok],axis=0)
            if lum[y,x]>med.mean()+(12 if mn[y,x]>=130 else 35):a[y,x,:3]=med.astype(np.uint8)
        else:
            if mn[y,x]>=190:a[y,x,3]=0          # fino y blanco: se quita
    # 3) motas blancas sueltas en la mitad baja (huecos entre capa y espada)
    al=a[:,:,3]>0;m=al&(a[:,:,:3].min(axis=2)>=215);m[:int(H*.55)]=False
    lab,cs=comps(m);rm=np.zeros((H,W),bool)
    for pts in cs:
        if len(pts)<800:
            for y,x in pts:rm[y,x]=True
    rm=dil(rm);a[rm,3]=0
    return a
