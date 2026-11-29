var C=require('./core.js');
function G(lv){var own={};[26,24,25].forEach(function(i){own[i]={lv:lv,rad:false}});return{own:own,team:[26,24,25],eqb:C.eqZero(),petB:{a:.16,h:0},petSub:{a:20,h:40}}}
function wr(n,L,items,N){N=N||3000;var g=G(L),w=0;for(var i=0;i<N;i++){if(C.fight(g,n,{skill:'bleed',pc:.6,items:JSON.parse(JSON.stringify(items))}).win)w++}return (w/N*100).toFixed(0)+'%'}
var it={potion:5,ultra:1,phoenix:1,antidote:2};
[[20,19],[30,29]].forEach(function(x){console.log('jefe',x[0],'| sin objetos',wr(x[0],x[1],{}),'| con 5 pociones (gastan la barra entera)',wr(x[0],x[1],it),'| con 5 pociones (media barra)',(C.setP({itemBar:.5}),wr(x[0],x[1],it)),(C.setP({itemBar:1}),''))});
