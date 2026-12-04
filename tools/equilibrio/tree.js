// Redes de habilidades (copia FIEL de game.js, «ÁRBOL DE HABILIDADES»: TRSTAT, TRCFG, trBuild, trAvail, trPath, trBonus, ybMax).
// 2026-12-02: antes el simulador NO tenía el árbol. Si cambias la red en game.js (nodos, costes, brazos, habilidades), cámbiala aquí igual.
'use strict';
var TRDF=4,TRDV=45,TRSTAT={a:15,h:90,d:4,pc:.5,c:3,v:.5},TREQ=4,TRPL=2,TRCS=6,TRCB=10,
 REAL={26:["bleed","venom","shadow"],24:["ult","cross"],25:["bless","prov","rev"]}, // habilidades REALES de cada red (el resto son «Próximamente», grises y no se pueden desbloquear)
 TRCFG={
  26:{mode:"web",na:12,nr:7,cx:640,r0:120,rs:75,del:["2_7","7_7","11_7"],
   sk:{"1_3":"bleed","5_5":"shadow","8_4":"venom","3_7":"soon1","6_7":"soon2","10_6":"soon3","0_7":"soon4"},bar:{"4_7":"bar1","9_7":"bar2"},
   wall:["0_3","2_2","3_5","4_3","6_4","7_2","9_4","10_3","11_5","1_5","5_2","8_6"]},
  24:{mode:"maze",na:8,nr:10,cx:720,r0:110,rs:62,ex:["1_11"],
   sk:{"3_1":"ult","6_4":"cross","1_5":"soon1","4_6":"soon2","7_8":"soon3","2_9":"soon4","5_10":"soon5"},bar:{"0_10":"bar1","4_10":"bar2"},cost:{ult:2}},
  25:{mode:"spiral",na:10,nr:8,cx:780,r0:100,rs:8,ex:["1_9"],entry:[0,3,6,8],brk:[8,17,26,33,41,49,58,66,74],
   sk:{"3_1":"bless","7_5":"prov","8_2":"soon1","3_4":"soon2","1_5":"soon3","6_7":"rev","4_8":"soon5"},bar:{"9_8":"bar1","0_8":"bar2"},cost:{bless:2}}},
 TRG={};
function skInfo(id,k){return REAL[id].indexOf(k)>-1}
function trBuild(id){
 var c=TRCFG[id],na=c.na,nr=c.nr,N={},E=[],A={},d,r;
 function kid(d,r){d=(d%na+na)%na;var k=d+"_"+r;return c.sk[k]||c.bar[k]||"n"+k}
 N.c={id:"c",kind:"c",cost:0};
 var CELLS=[],STT={},sm=[];for(d=0;d<na;d++)for(r=1;r<=nr;r++)if(!(c.del&&c.del.indexOf(d+"_"+r)>-1))CELLS.push([d,r]);(c.ex||[]).forEach(function(k){var p=k.split("_");CELLS.push([+p[0],+p[1]])});CELLS.forEach(function(cl){var k=cl[0]+"_"+cl[1];if(!c.sk[k]&&!c.bar[k])sm.push(k)});
 var sd=id*9301+49297,SQ=["a","h","d","v","c","pc"];sm.sort();for(var i=sm.length-1;i>0;i--){sd=(sd*9301+49297)%233280;var j=Math.floor(sd/233280*(i+1)),tt=sm[i];sm[i]=sm[j];sm[j]=tt}sm.forEach(function(k,i){STT[k]=SQ[i%6]}); /* MISMO NÚMERO DE NODOS DE CADA TIPO EN LAS TRES REDES (2026-12-02): 72 pequeños = 12 de cada estadística, repartidos al azar (siempre igual, por personaje) */
 var FD={},ks=Object.keys(STT).sort(),isF=function(k){return +k.split("_")[1]>=nr-1},fd=ks.filter(function(k){return STT[k]==="d"&&isF(k)}),nd=ks.filter(function(k){return STT[k]==="d"&&!isF(k)}),fo=ks.filter(function(k){return STT[k]!=="d"&&isF(k)}),nn=ks.filter(function(k){return STT[k]!=="d"&&!isF(k)}),a1,b1;
 while(fd.length<TRDF&&nd.length&&fo.length){a1=nd.pop();b1=fo.pop();STT[a1]=STT[b1];STT[b1]="d";fd.push(b1)}
 while(fd.length>TRDF&&nn.length){b1=fd.pop();a1=nn.pop();STT[b1]=STT[a1];STT[a1]="d"}
 fd.forEach(function(k){FD[k]=1}); /* DEFENSA FUERTE (2026-12-04, pedido del usuario): TRDF=4 de los 12 nodos de defensa se colocan en los 2 anillos de fuera (end game) y dan TRDV=45 en vez de 4 (180 + 8x4 = 212 de defensa con toda la red, una pieza legendaria); solo se intercambian tipos, siguen siendo 12 de cada */
 CELLS.forEach(function(cl){var d=cl[0],r=cl[1];
  var key=d+"_"+r,sk=c.sk[key],br=c.bar[key],st=STT[key],i2=kid(d,r);
  if(sk&&skInfo(id,sk))N[i2]={id:i2,kind:"k",sk:sk,cost:(c.cost&&c.cost[sk])||TRCS};
  else if(sk)N[i2]={id:i2,kind:"z",cost:TRCS};
  else if(br)N[i2]={id:i2,kind:"b",cost:TRCB};
  else N[i2]={id:i2,kind:"s",st:st,val:FD[key]?TRDV:TRSTAT[st],cost:1};
  N[i2].key=key;N[i2].dir=d;N[i2].ring=r});
 Object.keys(N).forEach(function(k){A[k]=[]});
 function add(a,b){if(!A[a]||!A[b])return;E.push([a,b]);A[a].push(b);A[b].push(a)}
 for(d=0;d<na;d++){if(!c.entry||c.entry.indexOf(d)>-1)add("c",kid(d,1));for(r=1;r<=nr;r++){
  if(c.mode==="spiral"){var ix=(r-1)*na+d;if(c.brk.indexOf(ix)<0){if(d<na-1)add(kid(d,r),kid(d+1,r));else if(r<nr)add(kid(d,r),kid(0,r+1))}if(r<nr&&[1,6].indexOf((d*7+r*3)%10)>-1)add(kid(d,r),kid(d,r+1))}
  else if(c.mode==="web"){if(r<nr&&c.wall.indexOf(d+"_"+r)<0)add(kid(d,r),kid(d,r+1));if((d*5+r*3)%7<3)add(kid(d,r),kid(d+1,r))}
  else{if(!((d+r*3)%na===0||(d+r*5)%na===na/2))add(kid(d,r),kid(d+1,r));
   var m=(d*3+r*2+r*r)%na;if(r<nr&&(m===3||m===4||m===7))add(kid(d,r),kid(d,r+1))}}}
 (c.ex||[]).forEach(function(k){var p=k.split("_");add(kid(+p[0],+p[1]),kid(+p[0],+p[1]-1))});
 function reach(){var D={c:0},q=["c"],x;while(q.length){x=q.shift();if(N[x].kind==="z")continue;A[x].forEach(function(y){if(!(y in D)){D[y]=1;q.push(y)}})}return D}
 var D=reach(),un;while((un=Object.keys(N).filter(function(k){return !(k in D)}).sort())[0]){
  var n0=N[un[0]],cand=[kid(n0.dir,n0.ring-1),kid(n0.dir,n0.ring+1),kid(n0.dir-1,n0.ring),kid(n0.dir+1,n0.ring)].filter(function(k){return N[k]&&N[k].kind!=="z"&&(k in D)&&!(c.mode==="spiral"&&Math.abs(N[k].dir-n0.dir)>1)});
  if(!cand.length)break;add(un[0],cand[0]);D=reach()}
 TRG[id]={N:N,E:E,A:A}}
Object.keys(TRCFG).forEach(function(k){trBuild(+k)});
/* Estado en G: G.tr[id] = nodos desbloqueados, G.tq[id] = habilidades equipadas */
function init(G){G.tr=G.tr||{};G.tq=G.tq||{};[26,24,25].forEach(function(i){G.tr[i]=G.tr[i]||[];G.tq[i]=G.tq[i]||[]});return G}
function has(G,id,n){return (G.tr[id]||[]).indexOf(n)>-1}
function spent(G,id){var N=TRG[id].N;return (G.tr[id]||[]).reduce(function(s,n){return s+(N[n]?N[n].cost:0)},0)}
function pts(G,id){return ((G.own[id]&&G.own[id].lv)||1)*TRPL-spent(G,id)}
function avail(G,id,n){var g=TRG[id];return !!g.N[n]&&n!=="c"&&!has(G,id,n)&&g.A[n].some(function(m){return m==="c"||has(G,id,m)})}
function can(G,id,n){return avail(G,id,n)&&TRG[id].N[n].kind!=="z"&&pts(G,id)>=TRG[id].N[n].cost}
function eqSk(G,id){return (G.tq[id]||[]).filter(function(k){return has(G,id,k)}).slice(0,TREQ)}
function unlock(G,id,n){var N=TRG[id].N[n];(G.tr[id]=G.tr[id]||[]).push(n);if(N.kind==="k"&&eqSk(G,id).length<TREQ)G.tq[id]=eqSk(G,id).concat([N.sk])}
function path(G,id,k){ // camino más corto del centro a k pasando solo por nodos pequeños (como trPath del juego)
 var g=TRG[id],prev={c:null},q=["c"],p=[],m,x;
 while(q.length){x=q.shift();if(x===k)break;g.A[x].forEach(function(y){if(!(y in prev)&&(g.N[y].kind==="s"||y===k||has(G,id,y))){prev[y]=x;q.push(y)}})}
 if(!(k in prev))return null;for(m=k;m&&m!=="c";m=prev[m])if(!has(G,id,m))p.unshift(m);return p}
function cost(id,p){return p.reduce(function(s,n){return s+TRG[id].N[n].cost},0)}
function bonus(G,id){var v={a:0,h:0,d:0,v:0,c:0,pc:0,seg:0},N=TRG[id].N;(G.tr[id]||[]).forEach(function(n){var x=N[n];if(!x)return;if(x.kind==="s")v[x.st]+=x.val;else if(x.kind==="b")v.seg++});return v}
function ybMax(G,id){return 1+.5*bonus(G,id).seg}
/* ---------- JUGADOR ---------- (decisión del jugador, NO del juego)
 Metas por orden (P.treePlan[id]): habilidades o barras («bar1», «bar2»); se ahorra hasta poder pagar la primera que falte (camino + habilidad). Cuando no quedan metas, todo a nodos de estadísticas (los pegados al árbol con más peso `W`). */
var PLAN={26:["bleed","venom","shadow"],24:["ult","cross"],25:["bless","prov"]},
 W={26:{a:1,h:.8,d:.8,pc:1,c:.9,v:1.5},24:{a:1,h:.9,d:.9,pc:.8,c:.7,v:1.4},25:{a:.3,h:1,d:.9,pc:0,c:0,v:1.5}};
function barKey(id,b){var c=TRCFG[id],k;for(k in c.bar)if(c.bar[k]===b)return kid2(id,k);return null}
function kid2(id,key){var c=TRCFG[id],p=key.split("_"),d=+p[0],r=+p[1];return c.sk[key]||c.bar[key]||"n"+key}
function goalNode(id,g){return /^bar/.test(g)?barKey(id,g):g}
function spend(G,id,plan){
 if(!G.own[id])return;init(G);var pl=(plan&&plan[id])||PLAN[id],guard=0;
 if(id===26&&(G.own[26].lv||1)<5)return; // Kuro elige su primera habilidad al llegar al nivel 5
 while(guard++<400){
  var goal=null;for(var i=0;i<pl.length;i++){var node=goalNode(id,pl[i]);if(node&&!has(G,id,node)){goal=node;break}}
  if(goal){var p=path(G,id,goal);if(!p){pl=pl.filter(function(x){return goalNode(id,x)!==goal});continue}
   if(cost(id,p)<=pts(G,id)){p.forEach(function(n){unlock(G,id,n)});continue}
   break} // ahorrar
  var best=null,bw=-1;Object.keys(TRG[id].N).forEach(function(n){if(!can(G,id,n))return;var x=TRG[id].N[n];if(x.kind!=="s")return;var w=W[id][x.st]*(.9+Math.random()*.2);if(w>bw){bw=w;best=n}});
  if(!best)break;unlock(G,id,best)}}
module.exports={TRG:TRG,TRCFG:TRCFG,TRSTAT:TRSTAT,TREQ:TREQ,init:init,has:has,pts:pts,spent:spent,bonus:bonus,ybMax:ybMax,eqSk:eqSk,unlock:unlock,path:path,spend:spend,PLAN:PLAN,avail:avail};
