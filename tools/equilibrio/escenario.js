// ESCENARIO FIJO (2026-12-02): equipo completo de una rareza y nivel para los TRES personajes, niveles fijos, árbol de habilidades gastado como el jugador simulado,
// y mide (a) cada etapa suelta con vida llena y (b) tramos seguidos desde el punto de control con la vida que queda.
// Uso: node escenario.js '{"lv":34,"rar":2,"n":150,"pc":.85,"gems":["reflejos","prisa"],"pet":true,"from":30,"to":50}'
//  lv = nivel de los personajes · rar = rareza de TODAS las piezas (0 blanca … 4 legendaria; nivel máximo de esa rareza) · pc = acierto de críticos · gems = gemas (2 huecos por personaje)
'use strict';
var C=require('./core.js'),R=require('./prog.js'),P=C.P;
var A=JSON.parse(process.argv[2]||'{}'),LV=A.lv||34,N=A.n||150,PC=A.pc===undefined?.85:A.pc,PD=A.pd===undefined?.6:A.pd,RAR=A.rar===undefined?2:A.rar,FROM=A.from||30,TO=A.to||50,H=A.heal===undefined?.25:A.heal,GEMS=A.gems||[],PET=A.pet!==false;
if(A.p)C.setP(A.p);
var TY=["arma","casco","peto","piernas","botas","guantes","anillo","colgante","pendientes"],LVR=[10,20,30,40,50][RAR];
TY.forEach(function(y){R.EQ["z_"+y]=[y,RAR,LVR,1]});R.EQ.z_baston=["baston",RAR,LVR,1];
function setFor(id){var m={};R.SLOTS.forEach(function(s){var ty=s.indexOf("anillo")===0?"anillo":s;m[s]=R.rollPiece(ty==="arma"&&id===25?"z_baston":"z_"+ty)});return m}
function mk(){var G=R.newGame({});G.own={26:{lv:LV,xp:0},24:{lv:LV,xp:0},25:{lv:LV,xp:0}};G.team=[26,24,25];G.best=FROM-1;G.npc=true;
 G.eq=setFor(26);G.eqs={24:setFor(24),25:setFor(25)};G.eqb=R.eqBonusOf(R.SLOTS.map(function(s){return G.eq[s]}));G.eqbs={};[24,25].forEach(function(i){G.eqbs[i]=R.eqBonusOf(R.SLOTS.map(function(s){return G.eqs[i][s]}))});
 R.treeAll(G); // árbol: el jugador gasta sus puntos (2 por nivel)
 if(PET){['lobo','jabali','alfa','murcielago','serpiente','arana','oso','jabali_alfa','bestia'].forEach(function(k){G.pets[k]={n:1400,lv:LV,xp:0}});R.petRecalc(G)}
 G.gems=GEMS.slice();R.gemEquip(G);return G}
function stock(){return{potion:8,ultra:2,panacea:1,elixir:1,antidote:3,phoenix:2}}
function opt(G,it,hp,yb){return{vCross:A.vCross,pc:PC,pd:PD,items:it,magic:G.gems.length?G.mg:null,hp:hp,yb:yb,spd:1,potAt:.3}}
var res={},seq={};
for(var i=0;i<N;i++){var G=mk(),g=R.gOf(G);for(var n=FROM;n<=TO;n++){var r=C.fight(g,n,opt(G,stock(),null,null));res[n]=(res[n]||0)+(r.win?1:0)}}
var cps=[];for(var c=Math.ceil(FROM/10)*10;c<TO;c+=10)cps.push(c);
cps.forEach(function(c){var rec={reach:[],full:0};for(var i=0;i<N;i++){var G=mk(),g=R.gOf(G),it=stock(),hp=null,yb=null,reached=c,ok=true;
 for(var n=c;n<=Math.min(TO,c+10);n++){var r=C.fight(g,n,opt(G,it,hp,yb));if(!r.win){ok=false;break}reached=n;yb=r.yb;hp={};G.team.forEach(function(id){var x=r.hp[id];hp[id]=x<=0?.3:Math.min(1,x+H)})}
 rec.reach.push(reached);if(ok)rec.full++}seq[c]=rec});
var G0=mk();
console.log('Nv',LV,'| rareza',RAR,'(nivel',LVR+') | jugadores',N,'| crítico acertado',PC,'| mascotas',PET,'| gemas',GEMS.join(',')||'ninguna');
console.log('árbol (puntos gastados):',[26,24,25].map(function(i){return i+': '+(require('./tree.js').spent(G0,i))+'/'+LV*2+' equipadas '+G0.tq[i].join('+')}).join(' | '));
console.log([26,24,25].map(function(id){var s=C.st(R.gOf(G0),id);return C.CH[id][0]+': atq '+Math.round(s.atk)+' vida '+Math.round(s.hp)+' def '+Math.round(s.def)+' vel '+Math.round(s.vel)+' crít '+Math.round(s.cr)+'%/'+Math.round(s.cd)}).join(' | '));
var line=[];for(var n=FROM;n<=TO;n++){var f=C.foeStats(n);line.push(n+(f.b?'J':'')+'(Nv'+f.lv+') '+Math.round(res[n]/N*100)+'%')}console.log('Etapa suelta, vida llena, gana a la 1ª:\n  '+line.join('  '));
cps.forEach(function(c){var a=seq[c].reach,h={};a.forEach(function(x){h[x]=(h[x]||0)+1});console.log('Tramo '+c+'→'+Math.min(TO,c+10)+' seguido: completo '+Math.round(seq[c].full/N*100)+'% | hasta dónde llega:',Object.keys(h).sort(function(x,y){return x-y}).map(function(k){return k+':'+Math.round(h[k]/N*100)+'%'}).join(' '))});
