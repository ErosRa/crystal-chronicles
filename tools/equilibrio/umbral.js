// UMBRALES DE EQUIPO (2026-12-02): mide etapas sueltas con un equipo FIJO por personaje (rareza y nivel de pieza), niveles fijos, árbol gastado,
// mascotas al día, 2 gemas por personaje y pociones normales. Sirve para comprobar «con el equipo recomendado se pasa; con uno peor no».
// Uso: node umbral.js '{"p":{parámetros core}}'   (sin argumentos: tabla de referencia del usuario)
'use strict';
var C=require('./core.js'),R=require('./prog.js'),PY=require('./play.js');
var A=JSON.parse(process.argv[2]||'{}');if(A.p)C.setP(A.p);var N=A.n||120;
var TY=["arma","casco","peto","piernas","botas","guantes","anillo","colgante","pendientes"];
function piece(ty,rar,l){var k="u_"+ty+"_"+rar;R.EQ[k]=[ty,rar,l,1];var p=R.rollPiece(k);var kf=R.lvF(l)/R.lvF(R.EQ[k][2]);return p}
function setFor(id,rar,l){var m={};R.SLOTS.forEach(function(s){var ty=s.indexOf("anillo")===0?"anillo":s;m[s]=piece(ty==="arma"&&id===25?"baston":ty,rar,l)});return m}
// ESTADO REAL: se juegan partidas simuladas y se guarda al jugador justo antes de cada etapa (niveles, mascotas, árbol, gemas); luego se le cambia SOLO el equipo
var SN={},NP=A.players||4;PY.PL.onBest=function(G,b){var c=JSON.parse(JSON.stringify(G));(SN[b+1]=SN[b+1]||[]).push(c)};for(var pp=0;pp<NP;pp++)PY.run({target:51,days:90});
function mk(n,g,ix){var L=SN[n],G=JSON.parse(JSON.stringify(L[ix%L.length]));
 G.eq=setFor(26,g[26][0],g[26][1]);G.eqs={24:setFor(24,g[24][0],g[24][1]),25:setFor(25,g[25][0],g[25][1])};G.eqb=R.eqBonusOf(R.SLOTS.map(function(s){return G.eq[s]}));G.eqbs={};[24,25].forEach(function(i){G.eqbs[i]=R.eqBonusOf(R.SLOTS.map(function(s){return G.eqs[i][s]}))});
 R.gemEquip(G);return G}
function stock(){return{potion:5,ultra:1,panacea:1,elixir:1,antidote:2,phoenix:1}}
function rate(n,lv,g){var w=0;for(var i=0;i<N;i++){var G=mk(n,g,i),r=C.fight(R.gOf(G),n,{pc:.6,pd:.6,items:stock(),magic:G.mg,spd:1,potAt:.3});if(r.win)w++}var G0=mk(n,g,0);return{w:w/N,pow:R.teamPow(G0),lv:SN[n].map(function(x){return x.own[26].lv}).join('/'),gems:SN[n].map(function(x){return x.gems.length}).join('/')}}
var NM=['blanco','verde','azul','morado','legend.'];
function d(r,l){return{26:[r,l],24:[r,l],25:[r,l]}}
var CASES=A.cases||[
 [31,30,'verde Nv18 (recomendado)',d(1,18)],[31,30,'blanco Nv10 / Orin',d(0,10)],
 [35,32,'azul Nv25 (recomendado)',d(2,25)],[35,32,'verde Nv20',d(1,20)],
 [39,34,'azul Nv28 + prota morado Nv33',{26:[3,33],24:[2,28],25:[2,28]}],[39,34,'azul Nv28',d(2,28)],
 [40,35,'prota morado Nv34, resto azul Nv28 (recom.)',{26:[3,34],24:[2,28],25:[2,28]}],[40,35,'azul Nv28',d(2,28)],
 [45,37,'prota morado Nv38, resto morado Nv34',{26:[3,38],24:[3,34],25:[3,34]}],[45,37,'azul Nv30',d(2,30)],
 [49,39,'prota morado Nv40, resto morado Nv36',{26:[3,40],24:[3,36],25:[3,36]}],
 [50,40,'prota LEGENDARIO Nv42, resto morado Nv38 (recom.)',{26:[4,42],24:[3,38],25:[3,38]}],[50,40,'todos morado Nv40',d(3,40)],[50,40,'azul Nv30',d(2,30)]];
CASES.forEach(function(c){var r=rate(c[0],c[1],c[3]);console.log(('etapa '+c[0]+(C.bossAt(c[0])?'J':'')+' Nv'+r.lv).padEnd(22)+(c[2]).padEnd(48)+' poder '+String(r.pow).padStart(5)+' (rec '+R.recPow(c[0])+')  gana '+Math.round(r.w*100)+'%  gemas '+r.gems)});
