// PODER MÍNIMO POR ETAPA (2026-12-02, para el poder recomendado; definición del usuario: «con el poder recomendado te lo puedes pasar
// jugando bien —habilidades, pociones, magias que ya tengas—; por debajo te dan una paliza»).
// Toma jugadores simulados justo antes de cada etapa y los encoge o agranda (nivel de personajes, nivel de piezas y árbol rehecho con
// sus puntos) con el factor f. Juega BIEN (críticos y esquivas al 75 %, pociones normales, sus magias). Para cada etapa da el poder
// (equipo + 3×árbol + 5×nivel) en el que se gana la MITAD de las veces (= recomendado) y cuánto se gana con un 85 % y un 115 % de ese poder.
// Uso: node recal.js [jugadores] [combates por prueba] [etapa desde] [etapa hasta]
'use strict';
var C=require('./core.js'),R=require('./prog.js'),PY=require('./play.js'),T=require('./tree.js');
var NP=+(process.argv[2]||3),NF=+(process.argv[3]||40),A=+(process.argv[4]||2),B=+(process.argv[5]||51),SKILL=.75,GOAL=.5;
var SN={};PY.PL.onBest=function(G,b){if(b+1>=A&&b+1<=B)(SN[b+1]=SN[b+1]||[]).push(JSON.parse(JSON.stringify(G)))};
for(var p=0;p<NP;p++)PY.run({target:B,days:90});
function reroll(p,l){var k="rc_"+p.ty+"_"+p.r;R.EQ[k]=[p.ty,p.r,l,1];return R.rollPiece(k)}
function shrink(G0,f){var G=JSON.parse(JSON.stringify(G0));
 Object.keys(G.own).forEach(function(i){G.own[i].lv=Math.max(1,Math.min(40,Math.round(G.own[i].lv*f)))});
 [[26,G.eq]].concat([24,25].map(function(i){return[i,G.eqs[i]||{}]})).forEach(function(a){var m=a[1];R.SLOTS.forEach(function(s){if(m[s])m[s]=reroll(m[s],Math.max(1,Math.min(50,Math.round(m[s].l*f))))})});
 G.eqb=R.eqBonusOf(R.SLOTS.map(function(s){return G.eq[s]}));G.eqbs={};[24,25].forEach(function(i){G.eqbs[i]=R.eqBonusOf(R.SLOTS.map(function(s){return(G.eqs[i]||{})[s]}))});
 G.tr={};G.tq={};G.trB={};R.treeAll(G);R.gemEquip(G);return G}
function stock(){return{potion:5,ultra:1,panacea:1,elixir:1,antidote:2,phoenix:1}}
function rate(G,n){var w=0;for(var i=0;i<NF;i++){var r=C.fight(R.gOf(G),n,{pc:SKILL,pd:SKILL,items:stock(),magic:G.mg,spd:1,potAt:.35});if(r.win)w++}return w/NF}
var FS=[];for(var f=1.6;f>=.1;f-=.1)FS.push(+f.toFixed(2));
var out={};
for(var n=A;n<=B;n++){var L=SN[n]||[];if(!L.length)continue;var pts=[];
 L.forEach(function(G0){FS.forEach(function(f){var G=shrink(G0,f);pts.push([R.teamPow(G),rate(G,n)])})});
 pts.sort(function(a,b){return a[0]-b[0]});
 // curva media: agrupar por poder y suavizar; rec = primer poder con victoria media >= GOAL en una ventana
 function winAt(pw){var s=0,c=0;pts.forEach(function(q){var wgt=Math.exp(-Math.pow((q[0]-pw)/(pw*.06+2),2));s+=q[1]*wgt;c+=wgt});return c?s/c:0}
 var lo=pts[0][0],hi=pts[pts.length-1][0],rec=null;for(var pw=Math.max(1,lo);pw<=hi;pw+=Math.max(1,pw*.01)){if(winAt(pw)>=GOAL){rec=pw;break}}
 if(rec===null){console.log(n+(C.bossAt(n)?'J':' ')+' no llega al 50 % ni agrandando');continue}
 out[n]={rec:Math.round(rec),w85:+winAt(rec*.85).toFixed(2),w70:+winAt(rec*.7).toFixed(2),w115:+winAt(rec*1.15).toFixed(2),w130:+winAt(rec*1.3).toFixed(2)};
 console.log(n+(C.bossAt(n)?'J':' ')+' recomendado '+out[n].rec+' | gana: con 70 % '+Math.round(out[n].w70*100)+'% · 85 % '+Math.round(out[n].w85*100)+'% · 100 % 50% · 115 % '+Math.round(out[n].w115*100)+'% · 130 % '+Math.round(out[n].w130*100)+'%')}
require('fs').writeFileSync(require('path').join(__dirname,'recal_out.json'),JSON.stringify(out));
