// Compara cada magia común/rara contra «sin magia» (2026-11-30), equipada SOLO en el protagonista. Uso: node magias.js [partidas]
var C=require('./core.js');
function G(lv,team){var own={};team.forEach(function(i){own[i]={lv:lv,rad:false}});return{own:own,team:team,eqb:C.eqZero(),petB:{a:.16,h:0},petSub:{a:20,h:40}}}
function wr(n,L,magic,N){var g=G(L,[26,24,25]),w=0;for(var i=0;i<N;i++){if(C.fight(g,n,{skill:'bleed',pc:.6,pd:.6,items:{},magic:magic}).win)w++}return (w/N*100).toFixed(0)+'%'}
var N=+process.argv[2]||2000;
[[20,19],[30,29]].forEach(function(x){
 var o=['jefe '+x[0]+' equipo Nv '+x[1]+' | sin magia '+wr(x[0],x[1],{},N)];
 ['cura','escudo','relampago','hielo','foco','prisa','reflejos'].forEach(function(m){var mg={};mg[26]=[m];o.push(m+' '+wr(x[0],x[1],mg,N))});
 console.log(o.join(' | '))});
