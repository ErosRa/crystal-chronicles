// Compara combate REAL (game.js) contra el simulador (core.js) con el MISMO estado (jugadores simulados en la etapa n).
// Uso: node cmpreal.js [etapa] [peleas] [visible 0/1]
'use strict';
var C=require('./core.js'),R=require('./prog.js'),PY=require('./play.js'),RF=require('./real.js')();
var n=+(process.argv[2]||41),N=+(process.argv[3]||40),VIS=process.argv[4]!=='0';
var snaps=[];PY.PL.onBest=function(G,b){if(b===n-1&&snaps.length<4)snaps.push(JSON.parse(JSON.stringify(R.gOf(G))))};
while(snaps.length<4){PY.run({target:n-1,days:60})}
snaps.forEach(function(g,ix){var rw=0,sw=0,rt=0,st=0;
 for(var i=0;i<N;i++){var r=RF.fight(g,n,{visible:VIS});if(r.win)rw++;rt+=r.t;var s=C.fight(JSON.parse(JSON.stringify(g)),n,{pc:0,pd:0,items:{},magic:null,spd:1});if(s.win)sw++;st+=s.t}
 console.log('jugador',ix,'Nv',g.own[26].lv,'| JUEGO real gana',Math.round(rw/N*100)+'%','t med',(rt/N).toFixed(0)+'s','| SIMULADOR gana',Math.round(sw/N*100)+'%','t med',(st/N).toFixed(0)+'s')});
