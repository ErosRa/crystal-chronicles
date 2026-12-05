// Copia fiel de las fórmulas de src/game.js (2026-11-29, ya con el equilibrio nuevo) para simular sin navegador.
'use strict';
var P = {}; // parámetros modificables (para probar propuestas)
function defaults(){return {
 LVMAX:40,HIT_REF:142,EHIT:40,LYK:.55,ULTM:15,SHDM:1.8,XRM:1.5,BRT:3,BRKD:.75,PRT:2,PRRED:.7,FLVMAX:50,AFK_SLOW:.5,
 ehpHits:function(L){return 5+Math.min(L,30)/4},
 eAtkF:function(lv,b){return P.EHIT*lvM(lv)*((P.early&&P.early[lv])||1)*Math.min(1,(lv+P.eRampBase)/P.eRamp)*(b?1.1:1)*(1+.5*Math.min(1,Math.max(0,(lv-10)/20)))/3},
 bossHp:2.2,bossLv:2,SLAMK:.6,STUN:3,eRamp:19,eRampBase:4,hHp:1.1,midA:1.5,midH:1.3,lateA:1.5,lateH:1.25,lateRamp:3,valA:1,valH:1,early:{2:1.25,3:1.5,4:1.6,5:1.55,6:1.25,7:1.1,8:1.1},bossLvZ:[2,4],bossHpN:{10:.9,20:2,30:1.5,35:1.1,40:1.2,50:1.3},bossAtkN:{20:1.3,30:1.1},nHp:1.35,nAtk:1.6,itemBar:.5,dropMul:1,afkReal:true,afkPet:1,pity:true,prisaT:30,reflN:3,shT:20,SHM:.7,RLM:6,curaK:.45,iceT:12,ICEM:.5,focN:3,focP:80,focCD:100, CMDT:{24:28,25:24,26:20}, HASTE:2,HASTE_T:30,MGRARE:.15,treePlan:null,
 XLC:11.6,UPG:50,UPGB:1.127,CLK:{30:1,31:1.05,35:1.25,39:1.46,40:1.6,45:2.25,49:2.94,50:3.1},CLKB:{35:1.2,40:1.15,50:1.3},kLv:function(l){return 4.8+.4*l+(l>=30?P.XLC*(l-29)*(l-29):0)}, xpWin:function(L){return 10*L},
 petS:{lobo:[30,400,800,1400,2200,3200],jabali:[30,400,800,1400,2200,3200],alfa:[30,400,800,1400,2200,3200]},
 petU:{n:[3,10],b:[6,20]}, PBASE:10,PB:{lobo:6,jabali:6,alfa:10},PSTEP:2,
 FRP:.1,FRLV:8,GEMN:25,FCAP:100,
 DROPS:[["potion",.1],["antidote",.05],["panacea",.025],["ultra",.025],["elixir",.014],["phoenix",.01]],
 rew:function(n,b){return Math.ceil(10*Math.pow(1.08,n-1)*(b?8:1))},
 bossCry:function(n){return 2+Math.floor(n/10)},
}}
P=defaults();
var RB=[[4,30],[7,50],[12,80],[20,130],[35,220]],RF={B:[1,1],T:[.7,1.5],D:[1.35,.75],H:[.6,1.1]};
var CH={24:["Valerius",4,"D"],25:["Lyra",4,"H"],26:["Héroe",4,"D"]};
var CD0=150,PC0=20,VMIN=40,VMAX=200,RDEF={B:6,T:10,D:3,H:4},RVEL={B:100,T:83,D:115,H:94};
var FDEF_N=[.4,.3,.5,.3,.6,.5,1.2,.6,.8,1.5],FDEF_B=[1.3,2,1,1,1.3,1.3,1],FVEL_N=[.9,1.15,1.12,.9,1.1,1.12,.88,1.05,1,.85],FVEL_B=[1,.85,1,1.15,1,.92,1.15];
var SELVA=[5,6,1,7,8,9],FN_N=["Limo","Murciélago","Lobo","Bomba","Fantasma","Lobo","Jabalí","Serpiente","Araña","Oso"],FN_B=["Dragón","Gólem","Kraken","Lobo alfa","Bestia invocada","Jabalí alfa","Murciélago alfa"];
function lvM(L){return Math.pow(1.1,L-1)}
function lvOfStage(n){return Math.min(P.FLVMAX,n<=30?n:n<=50?30+Math.ceil((n-30)/2):40+(n-50))}
function zoneIx(n){return n<=30?0:1}
function bossAt(n){return n%10===0||n===35} // jefe cada 10 etapas y el Murciélago alfa en la 35 (game.js `bossAt`)
function cpAt(n){return n===5||n===35||n%10===0} // etapas que dan punto de control
function foeOf(n){var b=bossAt(n),z=zoneIx(n),k;
 if(z===0)k=b?(n>=30?4:n>=20?5:3):SELVA[Math.floor((n-1)/5)%SELVA.length];
 else{var m=n-31;k=b?(n===35?6:(n/10-1)%3):Math.floor(m/5)%5}
 var lv=Math.min(P.FLVMAX,lvOfStage(n)+(b?(P.bossLvZ?P.bossLvZ[Math.min(z,P.bossLvZ.length-1)]:P.bossLv):0));
 return{b:b,k:k,lv:lv,n:n,name:b?FN_B[k]:FN_N[k]}}
function clanK(n){var T=P.CLK;if(!T||n<=30)return 1;var ks=Object.keys(T).map(Number).sort(function(a,b){return a-b}),i,k=T[ks[ks.length-1]];for(i=1;i<ks.length;i++)if(n<=ks[i]){var a=ks[i-1],b=ks[i];k=T[a]+(T[b]-T[a])*(n-a)/(b-a);break}return k*(bossAt(n)&&P.CLKB?(P.CLKB[n]||1):1)} // FUERZA DEL CLAN (game.js `clanK`)
function foeStats(n){var f=foeOf(n);
 f.max=P.HIT_REF*P.ehpHits(f.lv)*lvM(f.lv)*(f.b?P.bossHp*((P.bossHpN&&P.bossHpN[n])||1):P.nHp);
 f.hit=P.eAtkF(f.lv,f.b)*3*(f.b?1:P.nAtk);
 if(n>10&&!f.b){var w=Math.min(1,(n-10)/3),late=n>30;if(late&&P.lateRamp){var u=Math.min(1,(n-30)/P.lateRamp);f.hit*=P.midA+(P.lateA-P.midA)*u;f.max*=P.midH+(P.lateH-P.midH)*u}else{f.hit*=1+((late?P.lateA:P.midA)-1)*w;f.max*=1+((late?P.lateH:P.midH)-1)*w}} // dificultad extra a partir de la etapa 11 (ya hay 3 personajes); entra poco a poco
 var ck=clanK(n);f.max*=ck;f.hit*=ck;if(f.b&&P.bossAtkN&&P.bossAtkN[n])f.hit*=P.bossAtkN[n];
 f.def=(f.b?FDEF_B[f.k]:FDEF_N[f.k])*(6+f.lv);
 f.vel=Math.max(VMIN,Math.min(VMAX,94*(f.b?(FVEL_B[f.k]||1)*1.14:FVEL_N[f.k]||1)));
 f.poison=(!f.b&&(f.k===1||f.k===4||f.k===7||f.k===8))||(f.b&&(f.k===2||f.k===4));
 return f}
function dred(def,L){return Math.min(.75,Math.max(0,def)/(Math.max(0,def)+100+8*L))}
// G = estado de progreso: own{id:{lv}}, eq bonus, pets
var TR0={a:0,h:0,d:0,v:0,c:0,pc:0,seg:0}; // bonificación del árbol de habilidades (tree.js); G.trB[id]
function eqZero(){return{a:0,h:0,fa:0,fh:0,d:0,v:0,c:0,pc:0,sa:0}}
function st(G,id){var o=G.own[id],c=CH[id],m=lvM(o.lv),f=RF[c[2]],b=RB[c[1]];
 var q=id===26?G.eqb:(G.eqbs&&G.eqbs[id])||eqZero(),fh=c[2]==="H"?P.hHp:f[1],pb=Object.assign({a:0,h:0,d:0,v:0,c:0,t:0},G.petB||{}),ps=G.petSub||{a:0,h:0},tr=(G.trB&&G.trB[id])||TR0;
 return{atk:(b[0]*f[0]*(id===24?P.valA:1)*m*(1+q.a)+ps.a+q.fa+tr.a)*(1+pb.a),hp:(b[1]*fh*(id===24?P.valH:1)*m*(1+q.h)+ps.h+q.fh+tr.h)*(1+pb.h),
  def:(RDEF[c[2]]+c[1]*1.5+(o.lv-1)*.1+q.d+tr.d)*(1+pb.d),vel:Math.max(VMIN,Math.min(VMAX,(RVEL[c[2]]+q.v+tr.v)*(1+pb.v))),cd:CD0+q.c+tr.c,cr:Math.min(100,PC0+q.pc+pb.c*100+tr.pc),sa:q.sa||0}}

/* ---------- COMBATE ----------
 opt: {skill:'bleed'|'venom'|null, pc: acierto de críticos (0-1), pd: acierto de esquivas, items:{...} (se gastan), magic:{id:[...]},
  hp:{id:fracción inicial}, yb:{id}, spd:1|2, potAt: umbral para usar poción}
 Devuelve {win, t (s reales), hp:{id:frac}, yb, used:{}} */
function fight(G,n,opt){
 var f=foeStats(n),team=G.team.slice(),A={},t=0,TGE=0,ICE=0,FB=[],FP=0,eHP=f.max,used={},busy=0,ACT=null,PV=0,BRK=0,eSlam=0,spd=opt.spd||1,ev=0,limit=900;
 team.forEach(function(id){var s=st(G,id);A[id]={id:id,s:s,hp:s.hp*((opt.hp&&opt.hp[id]!==undefined)?opt.hp[id]:1),TGA:Math.random()*.35,YB:(opt.yb&&opt.yb[id]!==undefined)?opt.yb[id]:.35,BF:0,HT:0,PSN:false,RFL:0,red:dred(s.def,f.lv),ym:1+.5*((G.trB&&G.trB[id])||TR0).seg}});
 var items=opt.items||{};
 function alive(a){return a.hp>0}
 function al(){return team.map(function(i){return A[i]}).filter(alive)}
 function bm(a){return a.BF>0?1.3:1}
 function hurtFrac(){var m=1,w=null;al().forEach(function(a){var r=a.hp/a.s.hp;if(r<m){m=r;w=a}});return{m:m,w:w}}
 function done(){return eHP<=0||!al().length}
 function fr(a){return dred(f.def*(BRK>0?1-P.BRKD:1),G.own[a.id].lv)} // defensa del enemigo (rota por el Golpe quebrantador: baja un 75 %)
 function eq(id){if(G.tq&&G.tq[id])return G.tq[id];return id===26?(opt.skill?[opt.skill]:[]):id===24?['ult']:id===25?(G.own[25].lv>=10?['bless','prov']:['bless']):[]} // habilidades EQUIPADAS (máx. 4); sin G.tq (scripts sueltos como magias.js) = lo que traía el juego antes del árbol
 function skCost(id,s){return(s==='cross'||s==='prov')?P.itemBar:1} // Golpe quebrantador y Provocar: 1 segmento; el resto, la barra entera
 function lyraSolo(){return !al().some(function(x){return x.id!==25})}
 function autoSkill(a){ // lo que lanzaría el combate AUTOMÁTICO «Inteligente» del juego (auPick/auCan/kKey/vKey/lKey)
  var l=eq(a.id),i;
  if(a.id===26){var o=f.b?['venom','shadow','bleed']:['bleed','shadow','venom'];o=o.filter(function(k){return l.indexOf(k)>-1});
   for(i=0;i<o.length;i++)if(!(o[i]==='venom'&&FP>1))return o[i];return null}
  if(a.id===24){if(opt.vCross&&l.indexOf('cross')>-1&&BRK<=0&&a.YB<1)return 'cross'; // opción: jugador que usa el Golpe quebrantador a mano
   var vk=l.indexOf('ult')>-1?'ult':l[0]||null;return vk&&!(vk==='cross'&&BRK>0)?vk:null}
  if(a.id===25){if(l.indexOf('prov')>-1&&PV<=0&&!lyraSolo()&&a.hp/a.s.hp>.5&&al().some(function(x){return x.id!==25&&x.hp/x.s.hp<.5}))return 'prov';
   return l.indexOf('bless')>-1&&!lyraSolo()&&!al().every(function(x){return x.BF>1})?'bless':null}
  return null}
 function magicPick(a,rare){ // magia equipada que se puede lanzar ahora (comunes: media barra; raras: barra entera)
  var ms=(opt.magic&&opt.magic[a.id])||[],i,m;
  for(i=0;i<ms.length;i++){m=ms[i];var r=(m==='prisa'||m==='reflejos');if(r!==rare)continue;
   if(m==='relampago'||(m==='escudo'&&!al().some(function(x){return x.SH>0}))||(m==='hielo'&&ICE<=0)||(m==='foco'&&!al().some(function(x){return x.FT>0})&&!(opt.focOnce&&opt._fo))||(m==='prisa'&&!opt._mused)||(m==='reflejos'&&!al().some(function(x){return x.RFL>0})))return m}
  return null}
 var dt=.1;
 while(!done()&&t<limit){
  // carga barra amarilla siempre (también durante animaciones)
  al().forEach(function(a){a.YB=Math.min(a.ym,a.YB+dt/(P.CMDT[a.id]||24)*(a.HT>0?P.HASTE:1));if(a.HT>0)a.HT=Math.max(0,a.HT-dt);if(a.SH>0)a.SH=Math.max(0,a.SH-dt)});if(ICE>0)ICE=Math.max(0,ICE-dt);
  t+=dt/spd;
  if(busy>0){busy-=dt; // 2026-12-01: las barras siguen llenándose mientras otro actúa (como en el juego); no sube la de quien actúa (ACT)
   al().forEach(function(a){if(ACT!==a.id)a.TGA+=dt/(300/a.s.vel)});if(ACT!=='e')TGE+=dt/(300/f.vel)*(ICE>0?P.ICEM:1);continue}
  var bi=null,bv=.9999;
  al().forEach(function(a){a.TGA+=dt/(300/a.s.vel);if(a.TGA>bv){bv=a.TGA;bi=a}});
  TGE+=dt/(300/f.vel)*(ICE>0?P.ICEM:1);
  if(TGE>bv){ // turno enemigo
   TGE=0;ACT='e';
   var tot=0,ptx=1+((G.petB&&G.petB.t)||0);FB.forEach(function(b){tot+=b.d;b.t--});FB=FB.filter(function(b){return b.t>0});tot*=ptx; // pasiva de la Araña: más daño de sangrado y veneno
   if(FP>0){tot+=f.max*.03*(f.b?.5:1)*ptx;FP--}
   eHP-=tot;if(eHP<=0)break;
   if(BRK>0)BRK--;var pva=PV>0&&A[25]&&alive(A[25]);if(pva)PV--; // Provocar (Lyra, si la lleva equipada): el enemigo va a por ella y recibe un 30 % menos (PRRED)
   if(f.b&&f.k===4){var rr=eHP/f.max,nd=eSlam<1&&rr<=.5?1:eSlam<2&&rr<=.25?(eSlam?2:1):0;if(nd){eSlam=nd;al().forEach(function(x){x.hp=Math.max(0,x.hp-f.hit*(FP>0?.9:1)*(1-x.red)*(x.SH>0?P.SHM:1)*(pva&&x.id===25?P.PRRED:1)*P.SLAMK)});var vv=al();if(vv.length)vv[Math.floor(Math.random()*vv.length)].STN=P.STUN;busy=3;continue}} // Caída del cielo + aturdido
   var L=al();var v=pva?A[25]:L[Math.floor(Math.random()*L.length)];
   var d=f.hit*(FP>0?.9:1)*(1-v.red)*(v.SH>0?P.SHM:1)*(pva&&v.id===25?P.PRRED:1),dg=v.RFL>0;
   if(dg&&Math.random()<(opt.pd||0)){}else{v.hp=Math.max(0,v.hp-d);if(v.hp>0&&f.poison&&!v.PSN&&Math.random()<.4)v.PSN=true;if(v.hp<=0){v.PSN=false;if(v.id===25)PV=0}}
   team.forEach(function(i){if(A[i].RFL>0)A[i].RFL--});
   busy=.56+(dg?.7:0);continue}
  if(!bi)continue;
  var a=bi;a.TGA=0;ACT=a.id;
  var stunned=a.STN>0;
  if(a.PSN){a.hp=Math.max(1,a.hp-Math.floor(a.s.hp*.07))}
  if(stunned){a.STN--;if(a.STN>0&&items.panacea>0&&a.YB>=P.itemBar){items.panacea--;used.panacea=(used.panacea||0)+1;a.YB-=P.itemBar;a.STN=0}busy=.42;continue}
  var act='atk',pk=null,ib=a.YB>=P.itemBar,h=hurtFrac(),dead=team.map(function(i){return A[i]}).filter(function(x){return x.hp<=0});
  // decisión del jugador (primero objetos y magias comunes, luego la barra entera: magia rara o habilidad automática)
  if(ib&&dead.length&&items.phoenix>0)act='phoenix';
  else if(ib&&h.m<(opt.curaAt||.55)&&((opt.magic&&opt.magic[a.id])||[]).indexOf('cura')>-1&&!(h.m<.15&&items.ultra>0)){act='magic';pk='cura'} // CURA (2026-12-04): magia común que no gasta objetos; el jugador la lanza en cuanto alguien baja del 55 % de vida (antes que la poción, que sale por debajo del 30 %); si alguien está casi muerto (<15 %) y hay poción ultra, se prefiere esa
  else if(ib&&h.m<(opt.potAt||.3)&&(items.ultra>0||items.potion>0||items.elixir>0))act='heal';
  else if(ib&&a.PSN&&a.hp/a.s.hp<.6&&(items.antidote>0||items.panacea>0))act='cure';
  else if(ib&&(pk=magicPick(a,false)))act='magic'; // magia COMÚN (media barra): se vuelve a lanzar cuando se acaba su efecto (Relámpago, en cuanto hay media barra)
  else if(ib&&!opt.idle){ // opt.idle = no se toca nada: sin habilidades (en el juego no salen solas con el combate automático apagado)
   if(a.YB>=1&&(pk=magicPick(a,true)))act='magic'; // las RARAS gastan la barra entera
   else if((pk=autoSkill(a))&&a.YB>=skCost(a.id,pk))act='skill'; else pk=null;
  }
  var dur=0;
  if(act==='phoenix'){items.phoenix--;used.phoenix=(used.phoenix||0)+1;a.YB=Math.max(0,a.YB-P.itemBar);var dd=dead[0];dd.hp=Math.ceil(dd.s.hp*.3);dd.TGA=0;dur=1}
  else if(act==='heal'){var k=h.m<.15&&items.ultra>0?'ultra':items.potion>0?'potion':items.ultra>0?'ultra':'elixir';items[k]--;used[k]=(used[k]||0)+1;a.YB=Math.max(0,a.YB-P.itemBar);var w=h.w;
   if(k==='potion')w.hp=Math.min(w.s.hp,w.hp+w.s.hp*.35);else if(k==='ultra')w.hp=Math.min(w.s.hp,w.hp+w.s.hp*.8);else{w.hp=w.s.hp;w.YB=w.ym}dur=1}
  else if(act==='cure'){var k2=items.antidote>0?'antidote':'panacea';items[k2]--;used[k2]=(used[k2]||0)+1;a.YB=Math.max(0,a.YB-P.itemBar);a.PSN=false;dur=1}
  else if(act==='magic'){var m=pk;a.YB=Math.max(0,a.YB-((m==='prisa'||m==='reflejos')?1:P.itemBar)); // comunes = media barra, raras = entera (resta, no pone a 0: con segmentos extra sobra barra)
   if(m==='cura'){var w2=h.w;if(w2)w2.hp=Math.min(w2.s.hp,w2.hp+w2.s.hp*P.curaK)}
   if(m==='escudo')al().forEach(function(x){x.SH=P.shT});
   if(m==='relampago')eHP-=a.s.atk*bm(a)*P.RLM; // ignora la defensa del enemigo
   if(m==='hielo')ICE=P.iceT;
   if(m==='foco')opt._fo=1;
   if(m==='foco')al().forEach(function(x){x.FT=P.focN+(x===a?1:0)}); // 3 turnos de cada personaje (el que lanza gasta este turno)
   if(m==='prisa')al().forEach(function(x){x.HT=P.prisaT});
   if(m==='reflejos')al().forEach(function(x){x.RFL=P.reflN});
   if(m==='prisa')opt._mused=1; // Prisa: una vez por combate (luego las barras van a habilidades)
   dur=1}
  else if(act==='skill'){a.YB=Math.max(0,a.YB-skCost(a.id,pk));
   var raw=a.s.atk*3*bm(a);
   if(pk==='bleed'){eHP-=raw*(1-fr(a));if(FB.length>=4)FB.shift();FB.push({t:3,d:raw*.5});dur=1.95}
   else if(pk==='venom'){eHP-=raw*(1-fr(a));FP=5;dur=1.95}
   else if(pk==='shadow'){eHP-=raw*P.SHDM;dur=1.25} // Sombras: ×1,8 que IGNORA la defensa
   else if(pk==='ult'){eHP-=a.s.atk*P.ULTM*bm(a)*(1-fr(a));dur=4.45}
   else if(pk==='cross'){eHP-=raw*P.XRM*(1-fr(a));if(eHP>0)BRK=P.BRT;dur=1.61} // Golpe quebrantador: la defensa del enemigo baja un 75 % (BRK = turnos enemigos que quedan)
   else if(pk==='bless'){al().forEach(function(x){x.BF=3+(x.id===25?1:0)});dur=2.25}
   else if(pk==='prov'){PV=P.PRT;dur=1.15}}
  else { // ataque normal
   var solo=a.id===25&&al().length===1;if(a.id===25){if(solo){dur=0}else if(h.m<.97){al().forEach(function(x){x.hp=Math.min(x.s.hp,x.hp+a.s.atk*P.LYK*(1+(a.s.sa||0)/100))});dur=2.35}else{a.TGA=.55;dur=0}}
   else{var raw2=a.s.atk*3*bm(a),b2=raw2*(1-fr(a)),pre=0;
    var fo=a.FT>0;if(Math.random()*100<(fo?Math.max(P.focP,a.s.cr):a.s.cr)){pre=.43;if(Math.random()<(opt.pc||0))b2+=b2*.55*((a.s.cd+(fo?P.focCD:0))/100)}
    eHP-=b2;dur=(a.id===26?1.33:.76)+pre}
  }
  if(a.BF>0)a.BF--;if(a.FT>0)a.FT--;
  busy=dur;
 }
 var win=eHP<=0,hp={},yb={};
 team.forEach(function(i){hp[i]=A[i].hp/A[i].s.hp;yb[i]=A[i].YB});
 if(win)t+=(f.b&&opt.newcp?4.2:1.8)/spd + (team.indexOf(24)>-1?0:0);
 return{win:win,t:t,hp:hp,yb:yb,used:used,poisoned:team.filter(function(i){return A[i].PSN})}
}
module.exports={P:P,defaults:defaults,setP:function(o){Object.assign(P,o)},resetP:function(){var d=defaults();Object.keys(P).forEach(function(k){delete P[k]});Object.assign(P,d)},
 lvM:lvM,clanK:clanK,bossAt:bossAt,cpAt:cpAt,lvOfStage:lvOfStage,foeOf:foeOf,foeStats:foeStats,st:st,fight:fight,dred:dred,eqZero:eqZero,zoneIx:zoneIx,CH:CH};
