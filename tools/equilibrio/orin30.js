// JEFE 30 (Bestia invocada) FRENTE AL EQUIPO DE ORIN (2026-12-04, pedido del usuario).
// Reparte las piezas que da Orin (6 misiones: 2+2+2+2+2+3 = 13; Nv 5/10/15/20/25/30, blancas/verdes/azules) entre los 3 personajes y mide cada etapa 21-30.
// Uso: node orin30.js '{"lv":30,"q":6,"up":"max","n":200}'
//  lv = nivel de los personajes · q = nº de misiones de Orin cumplidas (0-6) · up = "max" (cada pieza al tope de su rareza: 10/20/30) | "no" (como las da Orin) | número (nivel medio: se acota al tope de la rareza)
//  from/to = tramo de etapas · pet/gems como escenario.js · p = parámetros de core (p. ej. {"bossHp":1.2})
'use strict';
var C=require('./core.js'),R=require('./prog.js'),P=C.P;
var A=JSON.parse(process.argv[2]||'{}'),LV=A.lv||30,N=A.n||200,Q=A.q===undefined?6:A.q,UP=A.up===undefined?'max':A.up,FROM=A.from||21,TO=A.to||30,PC=A.pc===undefined?.85:A.pc,PD=A.pd===undefined?.6:A.pd,PET=A.pet!==false,GEMS=A.gems||[];
if(A.p)C.setP(A.p);
var QTS=[[5,0,2],[10,0,2],[15,1,2],[20,1,2],[25,2,2],[30,2,3]],TY=["arma","casco","peto","piernas","botas","guantes","anillo","colgante","pendientes"],MAXL=[10,20,30,40,50];
function lvOf(t){var m=MAXL[t[1]];if(UP==='max')return m;if(UP==='no')return t[0];return Math.min(m,Math.max(t[0],UP))}
function pieces(){var out=[],g=[];for(var i=0;i<Q;i++){var t=QTS[i];for(var k=0;k<t[2];k++){var free=TY.slice();g.forEach(function(h){var ix=free.indexOf(h);if(ix>-1)free.splice(ix,1)});if(!free.length)free=TY.slice();var ty=free[Math.floor(Math.random()*free.length)];g.push(ty);
 var l=lvOf(t),id="o_"+ty+"_"+t[1]+"_"+l;R.EQ[id]=[ty,t[1],l,1];out.push(R.rollPiece(id))}}return out}
// reparto: cada pieza al personaje que menos lleva (la katana solo a Kuro o Valerius; los anillos caben dos por personaje)
function deal(){var ps=pieces(),ids=[26,24,25],m={26:{},24:{},25:{}},cnt={26:0,24:0,25:0};ps.sort(function(a,b){return b.r*100+b.l-(a.r*100+a.l)});
 ps.forEach(function(p){var c=ids.filter(function(i){var s=p.ty==="anillo"?(m[i].anillo1?(m[i].anillo2?null:"anillo2"):"anillo1"):p.ty;if(!s||m[i][s])return false;if(p.ty==="arma"&&i===25)return false;return true}).sort(function(a,b){return cnt[a]-cnt[b]})[0];if(c===undefined)return;
  var s=p.ty==="anillo"?(m[c].anillo1?"anillo2":"anillo1"):p.ty;m[c][s]=p;cnt[c]++});return m}
function mk(){var G=R.newGame({}),m=deal();G.own={26:{lv:LV,xp:0},24:{lv:LV,xp:0},25:{lv:LV,xp:0}};G.team=[26,24,25];G.best=FROM-1;G.npc=true;
 G.eq=m[26];G.eqs={24:m[24],25:m[25]};G.eqb=R.eqBonusOf(R.SLOTS.map(function(s){return G.eq[s]}));G.eqbs={};[24,25].forEach(function(i){G.eqbs[i]=R.eqBonusOf(R.SLOTS.map(function(s){return G.eqs[i][s]}))});
 R.treeAll(G);
 if(PET){['lobo','jabali','alfa','murcielago','serpiente','arana','oso','jabali_alfa'].forEach(function(k){G.pets[k]={n:1400,lv:Math.min(LV,40),xp:0}});R.petRecalc(G)}
 G.gems=GEMS.slice();R.gemEquip(G);return G}
function stock(){return{potion:8,ultra:2,panacea:1,elixir:1,antidote:3,phoenix:2}}
function opt(G){return{pc:PC,pd:PD,items:stock(),magic:G.gems.length?G.mg:null,hp:null,yb:null,spd:1,potAt:.3}}
var res={},pw=0;
for(var i=0;i<N;i++){var G=mk(),g=R.gOf(G);if(!i)pw=R.teamPow?R.teamPow(G):0;for(var n=FROM;n<=TO;n++){var r=C.fight(g,n,opt(G));res[n]=(res[n]||0)+(r.win?1:0)}}
var G0=mk();
console.log('Nv',LV,'| misiones de Orin',Q,'| piezas al',UP,'| jugadores',N,'| mascotas',PET,'| gemas',GEMS.join(',')||'ninguna');
try{console.log('Poder (equipo+árbol+nivel) de cada uno:',[26,24,25].map(function(i){return R.chPow(G0,i)}).join(' / '),'· recomendado etapa 30:',R.recPow(30),'· media del equipo:',Math.round([26,24,25].reduce(function(a,i){return a+R.chPow(G0,i)},0)/3))}catch(e){}
console.log([26,24,25].map(function(id){var s=C.st(R.gOf(G0),id);return C.CH[id][0]+': atq '+Math.round(s.atk)+' vida '+Math.round(s.hp)+' def '+Math.round(s.def)}).join(' | '));
var line=[];for(var n=FROM;n<=TO;n++){var f=C.foeStats(n);line.push(n+(f.b?'J':'')+'(Nv'+f.lv+') '+Math.round(res[n]/N*100)+'%')}console.log('Etapa suelta, vida llena, gana a la 1ª:\n  '+line.join('  '));
